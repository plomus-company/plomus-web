import { createHash } from "node:crypto";
import { isIP } from "node:net";

type ContactFingerprintInput = {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
  ref?: string;
};

export function contactFingerprint(input: ContactFingerprintInput) {
  return createHash("sha256")
    .update(JSON.stringify([input.name, input.email, input.company ?? "", input.topic, input.message, input.ref ?? ""]))
    .digest("hex");
}

export function contactClientKey(headers: Headers, env: NodeJS.ProcessEnv) {
  const forwarded = env.VERCEL === "1"
    ? headers.get("x-vercel-forwarded-for") ?? headers.get("x-forwarded-for")
    : env.CONTACT_TRUST_PROXY === "true" ? headers.get("x-forwarded-for") : null;
  const ip = forwarded?.split(",", 1)[0]?.trim() ?? "";
  const version = isIP(ip);
  if (version === 4) return ip;
  if (version !== 6 || ip.includes("%")) return "unknown";

  // Canonicalize equivalent IPv6 spellings and IPv4-mapped IPv6 addresses.
  const normalized = new URL(`http://[${ip}]/`).hostname.slice(1, -1);
  if (!normalized.startsWith("::ffff:")) return normalized;
  const [high, low] = normalized.slice(7).split(":").map((part) => parseInt(part, 16));
  return [high >> 8, high & 255, low >> 8, low & 255].join(".");
}

function positiveInteger(input: string | undefined, fallback: number) {
  const parsed = Number(input);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function retryAfter(expiresAt: number, now: number) {
  return Math.max(1, Math.ceil((expiresAt - now) / 1000));
}

type Attempt<Outcome> = {
  fingerprint: string;
  result: { outcome: Outcome } | null;
};

const RATE_BUCKET_CAPACITY = 4096;
const ATTEMPT_CAPACITY = 4096;
const ATTEMPT_TTL_MS = 24 * 60 * 60 * 1000;

export function createContactRequestGuard<Outcome>(
  env: NodeJS.ProcessEnv,
  clock: () => number = () => performance.now(),
  { bucketCapacity = RATE_BUCKET_CAPACITY, attemptCapacity = ATTEMPT_CAPACITY, attemptTtlMs = ATTEMPT_TTL_MS } = {},
) {
  const rateLimit = positiveInteger(env.CONTACT_RATE_LIMIT_MAX, 5);
  const rateWindowMs = positiveInteger(env.CONTACT_RATE_LIMIT_WINDOW_MS, 60_000);
  const buckets = new Map<string, { count: number; expiresAt: number }>();
  const attempts = new Map<string, Attempt<Outcome>>();
  const completed = new Map<string, number>();

  return {
    takeRateToken(key: string): number | null {
      const now = clock();
      for (const [bucketKey, bucket] of buckets) {
        if (bucket.expiresAt > now) break;
        buckets.delete(bucketKey);
      }

      const current = buckets.get(key);
      if (current) {
        if (current.count >= rateLimit) return retryAfter(current.expiresAt, now);
        current.count++;
        return null;
      }
      if (buckets.size >= bucketCapacity) {
        const oldest = buckets.values().next().value;
        return oldest ? retryAfter(oldest.expiresAt, now) : 1;
      }
      buckets.set(key, { count: 1, expiresAt: now + rateWindowMs });
      return null;
    },

    begin(key: string, fingerprint: string, action: "submit" | "check") {
      const now = clock();
      for (const [completedKey, expiresAt] of completed) {
        if (expiresAt > now) break;
        completed.delete(completedKey);
        attempts.delete(completedKey);
      }

      const existing = attempts.get(key);
      if (existing) {
        if (existing.fingerprint !== fingerprint) return { kind: "conflict" } as const;
        if (!existing.result) return { kind: "in_progress" } as const;
        return { kind: "replay", outcome: existing.result.outcome } as const;
      }
      if (action === "check") return { kind: "missing" } as const;
      if (attempts.size >= attemptCapacity) return { kind: "busy" } as const;

      const attempt: Attempt<Outcome> = { fingerprint, result: null };
      attempts.set(key, attempt);
      return {
        kind: "new",
        finish(outcome: Outcome | null) {
          if (outcome === null) {
            attempts.delete(key);
            return;
          }
          attempt.result = { outcome };
          completed.set(key, clock() + attemptTtlMs);
        },
      } as const;
    },
  };
}

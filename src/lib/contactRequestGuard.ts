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

const LOCAL_HOST_SUFFIXES = ["localhost", "local", "localdomain", "internal", "home.arpa", "lan", "corp", "home"];
const DNS_LABEL = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

export function contactWebhookUrl(value: string): string | null {
  const authority = /^https:\/\/([^/?#]+)/i.exec(value)?.[1];
  if (!authority || authority.includes("@") || /[\p{Cc}\s\\]/u.test(value)) return null;

  try {
    const hostname = new URL(value).hostname.replace(/\.$/, "");
    const labels = hostname.split(".");
    if (isIP(hostname) || hostname.length > 253 || labels.length < 2 ||
        labels.some((label) => !DNS_LABEL.test(label)) ||
        LOCAL_HOST_SUFFIXES.some((suffix) => hostname === suffix || hostname.endsWith(`.${suffix}`))) {
      return null;
    }
    return value;
  } catch {
    return null;
  }
}

function positiveInteger(input: string | undefined, fallback: number) {
  const parsed = Number(input);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function retryAfter(expiresAt: number, now: number) {
  return Math.max(1, Math.ceil((expiresAt - now) / 1000));
}

type PendingAttempt = {
  fingerprint: string;
  expiresAt: number;
};

const RATE_BUCKET_CAPACITY = 4096;
const ATTEMPT_CAPACITY = 4096;
const ATTEMPT_TTL_MS = 24 * 60 * 60 * 1000;

function removeExpired<Entry extends { expiresAt: number }>(entries: Map<string, Entry>, now: number) {
  // Each map receives entries with a fixed TTL from a monotonic clock.
  for (const [key, entry] of entries) {
    if (entry.expiresAt > now) break;
    entries.delete(key);
  }
}

// Rate limits and reservations are local to this process and disappear on restart.
export function createContactRequestGuard<Outcome>(
  env: NodeJS.ProcessEnv,
  clock: () => number = () => performance.now(),
  { bucketCapacity = RATE_BUCKET_CAPACITY, attemptCapacity = ATTEMPT_CAPACITY, attemptTtlMs = ATTEMPT_TTL_MS } = {},
) {
  const rateLimit = positiveInteger(env.CONTACT_RATE_LIMIT_MAX, 5);
  const rateWindowMs = positiveInteger(env.CONTACT_RATE_LIMIT_WINDOW_MS, 60_000);
  const buckets = new Map<string, { count: number; expiresAt: number }>();
  const pending = new Map<string, PendingAttempt>();
  const completed = new Map<string, PendingAttempt & { outcome: Outcome }>();

  return {
    takeRateToken(key: string): number | null {
      const now = clock();
      removeExpired(buckets, now);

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
      removeExpired(pending, now);
      removeExpired(completed, now);

      const finished = completed.get(key);
      const existing = finished ?? pending.get(key);
      if (existing) {
        if (existing.fingerprint !== fingerprint) return { kind: "conflict" } as const;
        if (finished) return { kind: "replay", outcome: finished.outcome } as const;
        return { kind: "in_progress" } as const;
      }
      if (action === "check") return { kind: "missing" } as const;
      if (pending.size + completed.size >= attemptCapacity) return { kind: "busy" } as const;

      const attempt = { fingerprint, expiresAt: now + ATTEMPT_TTL_MS };
      pending.set(key, attempt);
      return {
        kind: "new",
        finish(outcome: Outcome | null) {
          if (pending.get(key) !== attempt) return;
          pending.delete(key);
          if (outcome !== null) {
            completed.set(key, { fingerprint, outcome, expiresAt: clock() + attemptTtlMs });
          }
        },
      } as const;
    },
  };
}

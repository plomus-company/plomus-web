import { NextResponse } from "next/server";
import { contactFieldLimits } from "@/lib/contactValidation";
import { siteConfig } from "@/data/site";
import {
  buildAdminEmail,
  buildAutoreplyEmail,
  type ContactInput,
} from "@/lib/contactEmail";
import { appendContactToGoogleSheet, isGoogleSheetsConfigured } from "@/lib/googleSheets";

export const runtime = "nodejs";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  topic?: string;
  message?: string;
  ref?: string;
};

const ALLOWED_TOPICS = new Set([
  "legal-quote",
  "decisioning-beta",
  "commerce-beta",
  "partnership",
  "other",
]);

const TOPIC_LABEL: Record<string, string> = {
  "legal-quote": "등기견적 안내",
  "decisioning-beta": "AI 발주·제안 베타",
  "commerce-beta": "모바일 커머스 베타",
  partnership: "협력·제휴",
  other: "기타 문의",
};

const RATE_LIMIT_MAX = Number(process.env.CONTACT_RATE_LIMIT_MAX ?? "5");
const RATE_LIMIT_WINDOW_MS = Number(
  process.env.CONTACT_RATE_LIMIT_WINDOW_MS ?? "60000",
);

type Bucket = { count: number; resetAt: number };
const buckets = new Map<string, Bucket>();

function clientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

function takeToken(key: string, now: number): Bucket {
  const existing = buckets.get(key);
  if (!existing || existing.resetAt <= now) {
    const bucket = { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS };
    buckets.set(key, bucket);
    return bucket;
  }
  existing.count += 1;
  return existing;
}

type ResendSendArgs = {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
  timeoutMs?: number;
  idempotencyKey: string;
};

async function sendResend({
  apiKey,
  from,
  to,
  replyTo,
  subject,
  html,
  text,
  timeoutMs = 8000,
  idempotencyKey,
}: ResendSendArgs): Promise<{ ok: boolean; reason?: "abort" | "status" }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const body: Record<string, unknown> = { from, to, subject, html, text };
    if (replyTo) body.reply_to = replyTo;
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Idempotency-Key": idempotencyKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    return response.ok ? { ok: true } : { ok: false, reason: "status" };
  } catch {
    return { ok: false, reason: "abort" };
  } finally {
    clearTimeout(timer);
  }
}

export async function POST(request: Request) {
  const now = Date.now();
  const key = clientKey(request);
  const bucket = takeToken(key, now);
  if (bucket.count > RATE_LIMIT_MAX) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((bucket.resetAt - now) / 1000),
    );
    return NextResponse.json(
      {
        ok: false, accepted: false, delivery: "not_started",
        message: "요청이 너무 잦습니다. 잠시 후 다시 시도해 주세요.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSeconds),
        },
      },
    );
  }

  let rawPayload: unknown;
  try {
    rawPayload = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, accepted: false, delivery: "not_started", message: "잘못된 요청 형식입니다." },
      { status: 400 },
    );
  }

  if (!rawPayload || typeof rawPayload !== "object" || Array.isArray(rawPayload)) {
    return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "잘못된 요청 형식입니다." }, { status: 400 });
  }
  const raw = rawPayload as Record<string, unknown>;
  const limits = contactFieldLimits;
  const payload: ContactPayload = {};
  for (const field of Object.keys(limits) as (keyof typeof limits)[]) {
    const value = raw[field];
    if (value === undefined && (field === "company" || field === "ref")) continue;
    if (typeof value !== "string" || value.trim().length > limits[field]) {
      return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "입력 항목을 확인해 주세요." }, { status: 400 });
    }
    payload[field] = value.trim();
  }
  const { name, email, topic, message } = payload;
  if (!name || !email || !topic || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "필수 항목과 이메일을 확인해 주세요." }, { status: 400 });
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    return NextResponse.json(
      { ok: false, accepted: false, delivery: "not_started", message: "지원하지 않는 문의 유형입니다." },
      { status: 400 },
    );
  }

  const attemptKey = request.headers.get("Idempotency-Key") ?? "";
  const action = request.headers.get("X-Contact-Action") ?? "submit";
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/i.test(attemptKey) ||
      (action !== "submit" && action !== "check")) {
    return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "문의 요청 식별자를 확인해 주세요." }, { status: 400 });
  }
  // This direct-Sheets variant has no durable request ledger. A check NEVER appends,
  // retries a notification, or pretends to know whether a prior request committed.
  if (action === "check") {
    return NextResponse.json({ ok: false, delivery: "needs_review", code: "manual_review",
      message: "자동 재전송하지 않았습니다. 이전 문의가 접수되었을 수 있어 담당자의 확인이 필요합니다." },
      { status: 202, headers: { "Cache-Control": "no-store" } });
  }
  const sheetsRequired = process.env.CONTACT_GOOGLE_SHEETS_REQUIRED === "true";
  const resendRequired = process.env.CONTACT_RESEND_REQUIRED === "true";
  const webhookRequired = process.env.CONTACT_WEBHOOK_REQUIRED === "true";
  const sheetsConfigured = isGoogleSheetsConfigured();
  const resendKey = process.env.CONTACT_RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if ((sheetsRequired && !sheetsConfigured) || (resendRequired && !resendKey) || (webhookRequired && !webhookUrl)) {
    return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "문의 전달 설정이 누락되었습니다." }, { status: 500 });
  }
  if (!sheetsConfigured && !resendKey && !webhookUrl) {
    return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "현재 문의를 접수할 수 없습니다. 잠시 후 다시 시도해 주세요." }, { status: 503 });
  }
  // Sheets is the requested primary destination. Email alone cannot establish intake.
  if (!sheetsConfigured) {
    return NextResponse.json({ ok: false, accepted: false, delivery: "not_started", message: "문의 기록 저장 설정이 필요합니다." }, { status: 503 });
  }
  const channels: Record<string, "confirmed" | "unknown" | "not_started"> = {};
  let requiredFailed = false;
  const input: ContactInput = {
    name,
    email,
    company: payload.company,
    topic,
    message,
    ref: payload.ref,
  };
  const topicLabel = TOPIC_LABEL[topic] ?? topic;
  const receivedAt = new Date();
  const sheetsResult = await appendContactToGoogleSheet(
    input,
    topicLabel,
    receivedAt,
  );
  if (!sheetsResult.configured || !sheetsResult.ok) {
    const notStarted = !sheetsResult.configured || (!sheetsResult.ok && (sheetsResult.reason === "config" || sheetsResult.reason === "token"));
    return NextResponse.json({ ok: false, ...(notStarted ? { accepted: false } : {}),
      delivery: notStarted ? "not_started" : "needs_review",
      channels: { sheets: notStarted ? "not_started" : "unknown" },
      code: notStarted ? "sheets_unavailable" : "sheets_status_unknown",
      message: notStarted ? "문의 기록을 저장하지 못했습니다. 설정을 확인해 주세요." :
        "Google Sheets 저장 결과를 확인하지 못했습니다. 중복 접수를 막기 위해 자동 재전송하지 않습니다." },
      { status: notStarted ? 503 : 202, headers: { "Cache-Control": "no-store" } });
  }
  channels.sheets = "confirmed";

  if (resendKey) {
    const from =
      process.env.CONTACT_RESEND_FROM?.trim() ||
      "Plomus Contact <onboarding@resend.dev>";
    const adminTo = (
      process.env.CONTACT_RESEND_TO?.trim() || siteConfig.email
    )
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const adminMail = buildAdminEmail(input, topicLabel, receivedAt);
    const adminResult = await sendResend({
      apiKey: resendKey,
      from,
      to: adminTo,
      replyTo: email,
      subject: adminMail.subject,
      html: adminMail.html,
      text: adminMail.text,
      idempotencyKey: `contact/admin/${attemptKey.toLowerCase()}`,
    });

    channels.adminEmail = adminResult.ok ? "confirmed" : "unknown";
    if (!adminResult.ok && resendRequired) requiredFailed = true;

    if (
      adminResult.ok &&
      process.env.CONTACT_RESEND_AUTOREPLY_DISABLED !== "true"
    ) {
      const autoreply = buildAutoreplyEmail(input, topicLabel);
      const autoreplyResult = await sendResend({
        apiKey: resendKey,
        from,
        to: [email],
        replyTo: siteConfig.email,
        subject: autoreply.subject,
        html: autoreply.html,
        text: autoreply.text,
        idempotencyKey: `contact/autoreply/${attemptKey.toLowerCase()}`,
      });
      channels.autoreply = autoreplyResult.ok ? "confirmed" : "unknown";
    }
  }

  if (webhookUrl) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    const token = process.env.CONTACT_WEBHOOK_BEARER_TOKEN?.trim();
    if (token) headers["Authorization"] = `Bearer ${token}`;

    const timeoutMs = Number(process.env.CONTACT_WEBHOOK_TIMEOUT_MS ?? "8000");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const webhookResponse = await fetch(webhookUrl, {
        method: "POST",
        headers,
        body: JSON.stringify({
          ...payload,
          receivedAt: receivedAt.toISOString(),
        }),
        signal: controller.signal,
      });
      channels.webhook = webhookResponse.ok ? "confirmed" : "unknown";
      if (!webhookResponse.ok && webhookRequired) requiredFailed = true;
    } catch {
      channels.webhook = "unknown";
      if (webhookRequired) requiredFailed = true;
    } finally {
      clearTimeout(timer);
    }
  }

  if (requiredFailed) {
    return NextResponse.json({ ok: false, accepted: true, receivedAt: receivedAt.toISOString(), delivery: "needs_review", channels,
      message: "Google Sheets에 문의가 저장되었습니다. 필수 알림 전달은 확인이 필요하며 같은 문의를 다시 저장하지 않습니다." },
      { status: 202, headers: { "Cache-Control": "no-store" } });
  }
  return NextResponse.json({ ok: true, accepted: true, receivedAt: receivedAt.toISOString(), delivery: "complete", channels },
    { headers: { "Cache-Control": "no-store" } });
}

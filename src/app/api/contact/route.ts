import { NextResponse } from "next/server";
import { siteConfig } from "@/data/site";
import {
  buildAdminEmail,
  buildAutoreplyEmail,
  type ContactInput,
} from "@/lib/contactEmail";
import { appendContactToGoogleSheet } from "@/lib/googleSheets";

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
        ok: false,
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

  let payload: ContactPayload;
  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "잘못된 요청 형식입니다." },
      { status: 400 },
    );
  }

  const { name, email, topic, message } = payload;
  if (!name || !email || !topic || !message) {
    return NextResponse.json(
      { ok: false, message: "필수 항목이 누락되었습니다." },
      { status: 400 },
    );
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    return NextResponse.json(
      { ok: false, message: "지원하지 않는 문의 유형입니다." },
      { status: 400 },
    );
  }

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
  const sheetsRequired =
    process.env.CONTACT_GOOGLE_SHEETS_REQUIRED === "true";

  if (!sheetsResult.ok && sheetsRequired) {
    const message =
      sheetsResult.reason === "config"
        ? "문의 기록 저장 설정이 누락되었습니다."
        : sheetsResult.reason === "abort"
          ? "문의 기록 저장이 시간 내 완료되지 않았습니다."
          : "문의 기록 저장에 실패했습니다.";
    const status = sheetsResult.reason === "config" ? 500 : 502;
    return NextResponse.json({ ok: false, message }, { status });
  }

  const resendKey = process.env.CONTACT_RESEND_API_KEY?.trim();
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
    });

    if (!adminResult.ok && process.env.CONTACT_RESEND_REQUIRED === "true") {
      const status = adminResult.reason === "abort" ? 504 : 502;
      const message =
        adminResult.reason === "abort"
          ? "이메일 전송이 시간 내 완료되지 않았습니다."
          : "이메일 전송에 실패했습니다.";
      return NextResponse.json({ ok: false, message }, { status });
    }

    if (
      adminResult.ok &&
      process.env.CONTACT_RESEND_AUTOREPLY_DISABLED !== "true"
    ) {
      const autoreply = buildAutoreplyEmail(input, topicLabel);
      await sendResend({
        apiKey: resendKey,
        from,
        to: [email],
        replyTo: siteConfig.email,
        subject: autoreply.subject,
        html: autoreply.html,
        text: autoreply.text,
      });
    }
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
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
      if (!webhookResponse.ok && process.env.CONTACT_WEBHOOK_REQUIRED === "true") {
        return NextResponse.json(
          { ok: false, message: "웹훅 전달에 실패했습니다." },
          { status: 502 },
        );
      }
    } catch {
      if (process.env.CONTACT_WEBHOOK_REQUIRED === "true") {
        return NextResponse.json(
          { ok: false, message: "웹훅 전달이 시간 내 완료되지 않았습니다." },
          { status: 504 },
        );
      }
    } finally {
      clearTimeout(timer);
    }
  }

  return NextResponse.json({ ok: true });
}

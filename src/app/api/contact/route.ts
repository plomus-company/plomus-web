import { NextResponse } from "next/server";
import { contactFieldLimits } from "@/lib/contactValidation";
import {
  contactClientKey,
  contactFingerprint,
  createContactRequestGuard,
} from "@/lib/contactRequestGuard";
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

type DeliveryChannel = "confirmed" | "unknown" | "not_started";
type ContactOutcome = {
  status: number;
  body: {
    ok: boolean;
    accepted?: boolean;
    delivery: "complete" | "not_started" | "needs_review";
    code?: string;
    message?: string;
    channels?: Record<string, DeliveryChannel>;
    receivedAt?: string;
  };
};

const requestGuard = createContactRequestGuard<ContactOutcome>(process.env);

function contactResponse({ status, body }: ContactOutcome, retryAfter?: number) {
  const headers = new Headers({ "Cache-Control": "no-store" });
  if (retryAfter !== undefined) headers.set("Retry-After", String(retryAfter));
  return NextResponse.json(body, { status, headers });
}

function notStarted(status: number, message: string, code?: string): ContactOutcome {
  return { status, body: { ok: false, accepted: false, delivery: "not_started", message, code } };
}

function needsReview(message: string, code: string): ContactOutcome {
  return { status: 202, body: { ok: false, delivery: "needs_review", code, message } };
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
  const retryAfter = requestGuard.takeRateToken(contactClientKey(request.headers, process.env));
  if (retryAfter !== null) {
    return contactResponse(
      notStarted(429, "요청이 너무 잦습니다. 잠시 후 다시 시도해 주세요."),
      retryAfter,
    );
  }

  let rawPayload: unknown;
  try {
    rawPayload = await request.json();
  } catch {
    return contactResponse(notStarted(400, "잘못된 요청 형식입니다."));
  }

  if (!rawPayload || typeof rawPayload !== "object" || Array.isArray(rawPayload)) {
    return contactResponse(notStarted(400, "잘못된 요청 형식입니다."));
  }
  const raw = rawPayload as Record<string, unknown>;
  const limits = contactFieldLimits;
  const payload: ContactPayload = {};
  for (const field of Object.keys(limits) as (keyof typeof limits)[]) {
    const value = raw[field];
    if (value === undefined && (field === "company" || field === "ref")) continue;
    const normalized = typeof value === "string" ? value.trim().replace(/\r\n/g, "\n") : undefined;
    if (normalized === undefined || normalized.length > limits[field]) {
      return contactResponse(notStarted(400, "입력 항목을 확인해 주세요."));
    }
    payload[field] = normalized;
  }
  const { name, email, topic, message } = payload;
  if (!name || !email || !topic || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return contactResponse(notStarted(400, "필수 항목과 이메일을 확인해 주세요."));
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    return contactResponse(notStarted(400, "지원하지 않는 문의 유형입니다."));
  }

  const attemptKey = request.headers.get("Idempotency-Key")?.toLowerCase() ?? "";
  const action = request.headers.get("X-Contact-Action") ?? "submit";
  if (!/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(attemptKey) ||
      (action !== "submit" && action !== "check")) {
    return contactResponse(notStarted(400, "문의 요청 식별자를 확인해 주세요."));
  }

  const input: ContactInput = { ...payload, name, email, topic, message };
  const attempt = requestGuard.begin(attemptKey, contactFingerprint(input), action);
  switch (attempt.kind) {
    case "conflict":
      return contactResponse(notStarted(409, "동일한 요청 식별자로 다른 문의 내용을 보낼 수 없습니다.", "idempotency_conflict"));
    case "in_progress":
      return contactResponse(needsReview("문의 접수 결과를 확인 중입니다.", "contact_in_progress"), 1);
    case "replay":
      return contactResponse(attempt.outcome);
    case "missing":
      return contactResponse(needsReview(
        "자동 재전송하지 않았습니다. 이전 문의가 접수되었을 수 있어 담당자의 확인이 필요합니다.",
        "manual_review",
      ));
    case "busy":
      return contactResponse(notStarted(503, "현재 문의를 접수할 수 없습니다. 잠시 후 다시 시도해 주세요.", "contact_busy"));
  }

  let outcome: ContactOutcome;
  try {
    outcome = await deliverContact(input, attemptKey);
  } catch {
    // The request may already have caused an external effect. Keep the key reserved.
    console.error("Unexpected contact submission failure; delivery needs review");
    outcome = needsReview("문의 접수 결과는 담당자의 확인이 필요합니다.", "contact_status_unknown");
  }
  attempt.finish(outcome.body.delivery === "not_started" ? null : outcome);
  return contactResponse(outcome);
}

async function deliverContact(input: ContactInput, attemptKey: string): Promise<ContactOutcome> {
  const sheetsRequired = process.env.CONTACT_GOOGLE_SHEETS_REQUIRED === "true";
  const resendRequired = process.env.CONTACT_RESEND_REQUIRED === "true";
  const webhookRequired = process.env.CONTACT_WEBHOOK_REQUIRED === "true";
  const sheetsConfigured = isGoogleSheetsConfigured();
  const resendKey = process.env.CONTACT_RESEND_API_KEY?.trim();
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
  if ((sheetsRequired && !sheetsConfigured) || (resendRequired && !resendKey) || (webhookRequired && !webhookUrl)) {
    return notStarted(500, "문의 전달 설정이 누락되었습니다.");
  }
  if (!sheetsConfigured && !resendKey && !webhookUrl) {
    return notStarted(503, "현재 문의를 접수할 수 없습니다. 잠시 후 다시 시도해 주세요.");
  }
  // Sheets is the requested primary destination. Email alone cannot establish intake.
  if (!sheetsConfigured) {
    return notStarted(503, "문의 기록 저장 설정이 필요합니다.");
  }
  const channels: Record<string, DeliveryChannel> = {};
  let requiredFailed = false;
  const { email, topic } = input;
  const topicLabel = TOPIC_LABEL[topic] ?? topic;
  const receivedAt = new Date();
  const sheetsResult = await appendContactToGoogleSheet(
    input,
    topicLabel,
    receivedAt,
  );
  if (!sheetsResult.configured || !sheetsResult.ok) {
    const failedBeforeAppend = !sheetsResult.configured || (!sheetsResult.ok && (sheetsResult.reason === "config" || sheetsResult.reason === "token"));
    return {
      status: failedBeforeAppend ? 503 : 202,
      body: {
        ok: false,
        ...(failedBeforeAppend ? { accepted: false } : {}),
        delivery: failedBeforeAppend ? "not_started" : "needs_review",
        channels: { sheets: failedBeforeAppend ? "not_started" : "unknown" },
        code: failedBeforeAppend ? "sheets_unavailable" : "sheets_status_unknown",
        message: failedBeforeAppend ? "문의 기록을 저장하지 못했습니다. 설정을 확인해 주세요." :
          "Google Sheets 저장 결과를 확인하지 못했습니다. 중복 접수를 막기 위해 자동 재전송하지 않습니다.",
      },
    };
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
      idempotencyKey: `contact/admin/${attemptKey}`,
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
        idempotencyKey: `contact/autoreply/${attemptKey}`,
      });
      channels.autoreply = autoreplyResult.ok ? "confirmed" : "unknown";
    }
  }

  if (webhookUrl) {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      "Idempotency-Key": `contact/webhook/${attemptKey}`,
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
          ...input,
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
    return {
      status: 202,
      body: {
        ok: false, accepted: true, receivedAt: receivedAt.toISOString(), delivery: "needs_review", channels,
        message: "Google Sheets에 문의가 저장되었습니다. 필수 알림 전달은 확인이 필요하며 자동 재전송하지 않습니다.",
      },
    };
  }
  return {
    status: 200,
    body: { ok: true, accepted: true, receivedAt: receivedAt.toISOString(), delivery: "complete", channels },
  };
}

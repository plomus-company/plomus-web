import { NextResponse } from "next/server";
import { contactFieldLimits } from "@/lib/contactValidation";
import {
  contactClientKey,
  contactFingerprint,
  contactWebhookUrl,
  createContactRequestGuard,
} from "@/lib/contactRequestGuard";
import { siteConfig } from "@/data/site";
import {
  buildAdminEmail,
  buildAutoreplyEmail,
  type ContactInput,
} from "@/lib/contactEmail";
import {
  appendContactToGoogleSheet,
  isGoogleSheetsConfigured,
  type ContactSheetAttempt,
  type StoredContactAttempt,
} from "@/lib/googleSheets";

export const runtime = "nodejs";
export const maxDuration = 30;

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

type DeliveryChannel = "confirmed" | "rejected" | "unknown" | "not_started";
type DeliveryProgress = {
  receivedAt?: string;
  channels: Record<string, DeliveryChannel>;
};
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

function storedNeedsReview({ receivedAt, channels }: DeliveryProgress): ContactOutcome {
  return {
    status: 202,
    body: {
      ok: false, accepted: true, receivedAt, delivery: "needs_review", channels,
      message: "Google Sheets에 문의가 저장되었습니다. 필수 알림 전달은 확인이 필요하며 자동 재전송하지 않습니다.",
    },
  };
}

function idempotencyConflict(): ContactOutcome {
  return notStarted(409, "동일한 요청 식별자로 다른 문의 내용을 보낼 수 없습니다.", "idempotency_conflict");
}

function previousContactOutcome(previous: StoredContactAttempt): ContactOutcome {
  if ("conflict" in previous) return idempotencyConflict();
  return {
    status: 202,
    body: {
      ok: false, accepted: true, receivedAt: previous.receivedAt, delivery: "needs_review",
      code: "manual_review", channels: { sheets: "confirmed" },
      message: "Google Sheets에 이전 문의가 저장되었습니다. 알림 전달은 담당자의 확인이 필요하며 자동 재전송하지 않았습니다.",
    },
  };
}

function notificationStatus(response: Response): DeliveryChannel {
  if (response.ok) return "confirmed";
  if (response.status >= 400 && response.status < 500 && response.status !== 408 && response.status !== 499) return "rejected";
  return "unknown";
}

const NOTIFICATION_TIMEOUT_MS = 8000;

type ResendSendArgs = {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  render: () => { subject: string; html: string; text: string };
  idempotencyKey: string;
};

async function sendResend({
  apiKey,
  from,
  to,
  replyTo,
  render,
  idempotencyKey,
}: ResendSendArgs): Promise<DeliveryChannel> {
  let body: string;
  try {
    body = JSON.stringify({ from, to, ...render(), ...(replyTo ? { reply_to: replyTo } : {}) });
  } catch {
    return "not_started";
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), NOTIFICATION_TIMEOUT_MS);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      redirect: "error",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Idempotency-Key": idempotencyKey,
        "Content-Type": "application/json",
      },
      body,
      signal: controller.signal,
    });
    return notificationStatus(response);
  } catch {
    return "unknown";
  } finally {
    clearTimeout(timer);
  }
}

async function sendWebhook(
  url: string,
  input: ContactInput,
  receivedAt: string,
  attemptKey: string,
): Promise<DeliveryChannel> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "Idempotency-Key": `contact/webhook/${attemptKey}`,
  };
  const token = process.env.CONTACT_WEBHOOK_BEARER_TOKEN?.trim();
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const configuredTimeout = Number(process.env.CONTACT_WEBHOOK_TIMEOUT_MS);
  const timeoutMs = Number.isSafeInteger(configuredTimeout) && configuredTimeout > 0
    ? Math.min(configuredTimeout, NOTIFICATION_TIMEOUT_MS)
    : NOTIFICATION_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: "POST",
      redirect: "manual",
      headers,
      body: JSON.stringify({ ...input, receivedAt }),
      signal: controller.signal,
    });
    return notificationStatus(response);
  } catch {
    return "unknown";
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
  const sheetAttempt = { key: attemptKey, fingerprint: contactFingerprint(input) };
  const attempt = requestGuard.begin(attemptKey, sheetAttempt.fingerprint, action);
  switch (attempt.kind) {
    case "conflict":
      return contactResponse(idempotencyConflict());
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

  const progress: DeliveryProgress = { channels: {} };
  let outcome = needsReview("문의 접수 결과는 담당자의 확인이 필요합니다.", "contact_status_unknown");
  try {
    outcome = await deliverContact(input, sheetAttempt, progress);
  } catch {
    console.error("Unexpected contact submission failure; delivery needs review");
    if (progress.receivedAt) outcome = storedNeedsReview(progress);
  } finally {
    attempt.finish(outcome.body.delivery === "not_started" || outcome.body.code === "sheets_lookup_unavailable" ? null : outcome);
  }
  return contactResponse(outcome);
}

async function deliverContact(
  input: ContactInput,
  sheetAttempt: ContactSheetAttempt,
  progress: DeliveryProgress,
): Promise<ContactOutcome> {
  const sheetsRequired = process.env.CONTACT_GOOGLE_SHEETS_REQUIRED === "true";
  const resendRequired = process.env.CONTACT_RESEND_REQUIRED === "true";
  const webhookRequired = process.env.CONTACT_WEBHOOK_REQUIRED === "true";
  const sheetsConfigured = isGoogleSheetsConfigured();
  const resendKey = process.env.CONTACT_RESEND_API_KEY?.trim();
  const configuredWebhook = process.env.CONTACT_WEBHOOK_URL?.trim();
  const webhookUrl = configuredWebhook ? contactWebhookUrl(configuredWebhook) : null;
  if ((sheetsRequired && !sheetsConfigured) || (resendRequired && !resendKey) || (webhookRequired && !configuredWebhook)) {
    return notStarted(500, "문의 전달 설정이 누락되었습니다.");
  }
  if (webhookRequired && !webhookUrl) {
    return notStarted(500, "웹훅 주소 설정을 확인해 주세요.", "webhook_unavailable");
  }
  if (!sheetsConfigured && !resendKey && !configuredWebhook) {
    return notStarted(503, "현재 문의를 접수할 수 없습니다. 잠시 후 다시 시도해 주세요.");
  }
  // Sheets is the requested primary destination. Email alone cannot establish intake.
  if (!sheetsConfigured) {
    return notStarted(503, "문의 기록 저장 설정이 필요합니다.");
  }
  const { channels } = progress;
  const { email, topic } = input;
  const { key: attemptKey } = sheetAttempt;
  const topicLabel = TOPIC_LABEL[topic] ?? topic;
  const receivedAt = new Date();
  const sheetsResult = await appendContactToGoogleSheet(
    input,
    topicLabel,
    receivedAt,
    sheetAttempt,
  );
  if ("previous" in sheetsResult) return previousContactOutcome(sheetsResult.previous);
  if (!sheetsResult.configured || !sheetsResult.ok) {
    if (!sheetsResult.ok && sheetsResult.reason === "lookup") {
      return needsReview(
        "이전 문의의 저장 여부를 확인하지 못했습니다. 중복 접수를 막기 위해 저장을 시도하지 않았습니다.",
        "sheets_lookup_unavailable",
      );
    }
    const definitelyNotStored = !sheetsResult.configured || sheetsResult.reason === "config" ||
      sheetsResult.reason === "token" || sheetsResult.reason === "header" || sheetsResult.reason === "deadline" ||
      sheetsResult.reason === "rejected";
    return {
      status: definitelyNotStored ? 503 : 202,
      body: {
        ok: false,
        ...(definitelyNotStored ? { accepted: false } : {}),
        delivery: definitelyNotStored ? "not_started" : "needs_review",
        channels: { sheets: sheetsResult.configured && sheetsResult.reason === "rejected" ? "rejected" :
          definitelyNotStored ? "not_started" : "unknown" },
        code: definitelyNotStored ? "sheets_unavailable" : "sheets_status_unknown",
        message: definitelyNotStored ? "문의 기록을 저장하지 못했습니다. 잠시 후 다시 시도해 주세요." :
          "Google Sheets 저장 결과를 확인하지 못했습니다. 중복 접수를 막기 위해 자동 재전송하지 않습니다.",
      },
    };
  }
  channels.sheets = "confirmed";
  const receivedAtIso = receivedAt.toISOString();
  progress.receivedAt = receivedAtIso;

  let autoreply: Promise<void> | undefined;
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

    channels.adminEmail = await sendResend({
      apiKey: resendKey,
      from,
      to: adminTo,
      replyTo: email,
      render: () => buildAdminEmail(input, topicLabel, receivedAt),
      idempotencyKey: `contact/admin/${attemptKey}`,
    });

    if (
      channels.adminEmail === "confirmed" &&
      process.env.CONTACT_RESEND_AUTOREPLY_DISABLED !== "true"
    ) {
      autoreply = sendResend({
        apiKey: resendKey,
        from,
        to: [email],
        replyTo: siteConfig.email,
        render: () => buildAutoreplyEmail(input, topicLabel),
        idempotencyKey: `contact/autoreply/${attemptKey}`,
      }).then((result) => {
        channels.autoreply = result;
      });
    }
  }

  const webhook = webhookUrl
    ? sendWebhook(webhookUrl, input, receivedAtIso, attemptKey).then((result) => { channels.webhook = result; })
    : undefined;
  if (configuredWebhook && !webhook) channels.webhook = "not_started";
  await Promise.all([autoreply, webhook]);

  if ((resendRequired && channels.adminEmail !== "confirmed") || (webhookRequired && channels.webhook !== "confirmed")) {
    return storedNeedsReview(progress);
  }
  return {
    status: 200,
    body: { ok: true, accepted: true, receivedAt: receivedAtIso, delivery: "complete", channels },
  };
}

import { NextResponse } from "next/server";

type ContactPayload = {
  name?: string;
  email?: string;
  company?: string;
  topic?: string;
  message?: string;
};

const ALLOWED_TOPICS = new Set([
  "legal-quote",
  "decisioning-beta",
  "commerce-beta",
  "partnership",
  "other",
]);

export async function POST(request: Request) {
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
          receivedAt: new Date().toISOString(),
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

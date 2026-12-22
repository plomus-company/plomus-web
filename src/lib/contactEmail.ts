import { siteConfig } from "@/data/site";

export type ContactInput = {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
  ref?: string;
};

export type RenderedEmail = {
  subject: string;
  html: string;
  text: string;
};

const ENTITY_MAP: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ENTITY_MAP[char] ?? char);
}

function nl2br(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

function formatReceivedAt(date: Date): string {
  return new Intl.DateTimeFormat("ko-KR", {
    timeZone: "Asia/Seoul",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

function shell(bodyHtml: string): string {
  return [
    "<!doctype html>",
    '<html lang="ko"><head><meta charset="utf-8" />',
    '<meta name="viewport" content="width=device-width,initial-scale=1" />',
    "</head>",
    '<body style="margin:0;padding:24px;background:#f5f6f8;font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',Pretendard,sans-serif;color:#1a1f2c;">',
    '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e4e7ec;border-radius:12px;overflow:hidden;">',
    bodyHtml,
    "</div>",
    `<p style="max-width:560px;margin:16px auto 0;font-size:12px;color:#6b7280;text-align:center;">${escapeHtml(siteConfig.name)} · ${escapeHtml(siteConfig.url.replace(/^https?:\/\//, ""))}</p>`,
    "</body></html>",
  ].join("");
}

function field(label: string, value: string): string {
  return [
    '<tr>',
    `<td style="padding:8px 0;font-size:13px;color:#6b7280;width:120px;vertical-align:top;">${escapeHtml(label)}</td>`,
    `<td style="padding:8px 0;font-size:14px;color:#1a1f2c;">${escapeHtml(value)}</td>`,
    "</tr>",
  ].join("");
}

export function buildAdminEmail(
  payload: ContactInput,
  topicLabel: string,
  receivedAt: Date,
): RenderedEmail {
  const company = payload.company?.trim() || "-";
  const ref = payload.ref?.trim() || "-";
  const received = formatReceivedAt(receivedAt);
  const subject = `[플로머스 문의 · ${topicLabel}] ${payload.name}`;
  const bodyHtml = [
    '<div style="padding:24px 28px;border-bottom:1px solid #f1f2f5;">',
    `<p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.06em;">신규 문의</p>`,
    `<h1 style="margin:0;font-size:18px;color:#0f172a;">${escapeHtml(topicLabel)}</h1>`,
    "</div>",
    '<div style="padding:20px 28px;">',
    '<table role="presentation" style="width:100%;border-collapse:collapse;">',
    field("이름", payload.name),
    field("회사·소속", company),
    field("이메일", payload.email),
    field("문의 유형", topicLabel),
    field("유입 경로", ref),
    field("수신 시각", received),
    "</table>",
    "</div>",
    '<div style="padding:0 28px 24px;">',
    '<p style="margin:0 0 8px;font-size:13px;color:#6b7280;">메시지</p>',
    `<div style="padding:16px;background:#f8fafc;border:1px solid #eef0f3;border-radius:8px;font-size:14px;line-height:1.6;color:#1a1f2c;white-space:pre-wrap;">${nl2br(payload.message)}</div>`,
    "</div>",
  ].join("");
  const text = [
    `문의 유형: ${topicLabel}`,
    `이름: ${payload.name}`,
    `회사·소속: ${company}`,
    `이메일: ${payload.email}`,
    `유입 경로: ${ref}`,
    "",
    "메시지:",
    payload.message,
    "",
    `수신 시각: ${received}`,
  ].join("\n");
  return { subject, html: shell(bodyHtml), text };
}

export function buildAutoreplyEmail(
  payload: ContactInput,
  topicLabel: string,
): RenderedEmail {
  const subject = `[${siteConfig.name}] 문의가 접수되었습니다 · ${topicLabel}`;
  const greeting = `${payload.name} 님, 안녕하세요.`;
  const intro = `${siteConfig.name}에 문의해 주셔서 감사합니다. 아래 내용으로 문의가 정상 접수되었습니다.`;
  const sla = `${siteConfig.responseWindow}을 목표로 회신드립니다. 본 메일은 자동 발송된 접수 확인이며, 회신은 ${siteConfig.email}에서 드립니다.`;
  const bodyHtml = [
    '<div style="padding:28px 28px 8px;">',
    `<p style="margin:0 0 12px;font-size:15px;color:#0f172a;">${escapeHtml(greeting)}</p>`,
    `<p style="margin:0 0 16px;font-size:14px;line-height:1.7;color:#1a1f2c;">${escapeHtml(intro)}</p>`,
    "</div>",
    '<div style="padding:0 28px 8px;">',
    '<table role="presentation" style="width:100%;border-collapse:collapse;">',
    field("문의 유형", topicLabel),
    field("접수자", payload.name),
    field("이메일", payload.email),
    "</table>",
    "</div>",
    '<div style="padding:8px 28px 8px;">',
    '<p style="margin:0 0 6px;font-size:13px;color:#6b7280;">보내주신 메시지</p>',
    `<div style="padding:14px 16px;background:#f8fafc;border:1px solid #eef0f3;border-radius:8px;font-size:14px;line-height:1.6;color:#1a1f2c;white-space:pre-wrap;">${nl2br(payload.message)}</div>`,
    "</div>",
    '<div style="padding:16px 28px 28px;">',
    `<p style="margin:0;font-size:13px;line-height:1.7;color:#6b7280;">${escapeHtml(sla)}</p>`,
    "</div>",
  ].join("");
  const text = [
    greeting,
    "",
    intro,
    "",
    `문의 유형: ${topicLabel}`,
    `접수자: ${payload.name}`,
    `이메일: ${payload.email}`,
    "",
    "보내주신 메시지:",
    payload.message,
    "",
    sla,
  ].join("\n");
  return { subject, html: shell(bodyHtml), text };
}

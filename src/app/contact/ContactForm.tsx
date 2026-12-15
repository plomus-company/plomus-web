"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";
import {
  contactFieldLimits,
  focusFirstContactError,
  getContactFieldErrors,
  type ContactFieldErrors,
  type ContactTextField,
} from "@/lib/contactValidation";

const inquiryTypes = [
  { value: "legal-quote", label: "등기견적 안내" },
  { value: "decisioning-beta", label: "AI 발주·제안 베타" },
  { value: "commerce-beta", label: "모바일 커머스 베타" },
  { value: "partnership", label: "협력·제휴" },
  { value: "other", label: "기타 문의" },
];

const messagePlaceholder =
  "예) 현재 운영 중인 서비스/매장/상품, 만들고 싶은 화면이나 기능, 원하는 일정, 참고 URL, 예산 범위를 알려주세요.";

const validTopics = new Set(inquiryTypes.map((t) => t.value));

const fieldClass =
  "w-full rounded-md border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring";

type Status =
  | { kind: "idle" }
  | { kind: "submitting"; action: "submit" | "check" }
  | { kind: "success" }
  | { kind: "pending"; message: string }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const focusErrorsRef = useRef(false);
  const inFlight = useRef(false);
  const attempt = useRef<{ key: string; payload: string; sent: boolean; stored?: boolean; receivedAt?: string } | null>(null);
  const params = useSearchParams();
  const requested = params?.get("topic") ?? "";
  const initialTopic = validTopics.has(requested) ? requested : "";
  const ref = params?.get("ref")?.slice(0, 120) ?? "";

  useEffect(() => {
    // Focus only after submit errors and their descriptions have been committed.
    if (focusErrorsRef.current && formRef.current) {
      focusErrorsRef.current = false;
      focusFirstContactError(formRef.current, fieldErrors);
    }
  }, [fieldErrors]);

  function clearEditedError(event: React.FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name as ContactTextField;
    if (fieldErrors[field]) {
      setFieldErrors((errors) => ({ ...errors, [field]: undefined }));
    }
  }

  function fieldFeedback(field: ContactTextField) {
    return (
      <>
        <span id={`contact-${field}-hint`} className="mt-1 block text-xs text-muted-foreground">
          최대 {contactFieldLimits[field]}자 (앞뒤 공백 제외)
        </span>
        {fieldErrors[field] ? (
          <span id={`contact-${field}-error`} className="mt-1 block text-sm text-destructive">
            {fieldErrors[field]}
          </span>
        ) : null}
      </>
    );
  }

  function startNewInquiry() {
    if (inFlight.current) return;
    if (!window.confirm("이전 문의가 이미 접수되었을 수 있습니다. 새 문의로 보내면 별도로 접수되며 이전 문의는 취소되지 않습니다. 새 문의를 시작할까요?")) return;
    attempt.current = null;
    setStatus({ kind: "idle" });
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current) return;
    inFlight.current = true;
    const form = event.currentTarget;
    try {
      const formData = new FormData(form);
      const raw = Object.fromEntries(formData.entries());
      const payload = Object.fromEntries(["name", "email", "company", "topic", "message", "ref"].map(field => {
        const value = raw[field] ?? "";
        if (typeof value !== "string") throw new Error("입력 항목을 확인해 주세요.");
        return [field, value.trim().replace(/\r\n/g, "\n")];
      }));
      const serialized = JSON.stringify(payload);
      if (attempt.current && attempt.current.payload !== serialized) {
        throw new Error("이전 문의의 접수 상태가 아직 확정되지 않았습니다. 이전 내용으로 되돌려 다시 확인하거나, 별도 문의라면 ‘새 문의로 시작’을 선택해 주세요.");
      }
      const errors = getContactFieldErrors(payload);
      setFieldErrors(errors);
      if (Object.keys(errors).length) {
        focusErrorsRef.current = true;
        return;
      }
      if (!attempt.current) {
        attempt.current = { key: crypto.randomUUID(), payload: serialized, sent: false };
      }
      // Without a durable server ledger, an uncertain prior submit must never become
      // another append. Subsequent checks stay local and cannot call providers.
      const action = attempt.current.sent ? "check" : "submit";
      if (action === "check") {
        // Keep manual review local: an older API ignores the check header and
        // would treat another POST as a new inquiry during a rollback.
        const storedMessage = attempt.current.stored ? "Google Sheets 저장은 확인되었습니다. " : "";
        const receivedAt = attempt.current.receivedAt;
        setStatus({ kind: "pending", message: storedMessage +
          "자동 재전송하지 않았습니다. 이전 문의가 접수되었을 수 있어 담당자의 확인이 필요합니다." +
          (receivedAt ? ` 접수 시각: ${receivedAt}` : "") });
        return;
      }
      attempt.current.sent = true;
      setStatus({ kind: "submitting", action });
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.key, "X-Contact-Action": action },
        body: serialized,
      });
      const body: unknown = await response.json().catch(() => null);
      if (action === "submit" && body && typeof body === "object" && "accepted" in body && body.accepted === false &&
          "delivery" in body && body.delivery === "not_started") {
        // An authoritative response before any Sheets/provider effect permits a fresh retry/edit.
        attempt.current = null;
        throw new Error("message" in body && typeof body.message === "string" ? body.message : "접수를 시작하지 못했습니다. 입력 내용을 확인해 주세요.");
      }
      if (body && typeof body === "object" && "channels" in body && body.channels && typeof body.channels === "object" &&
          "sheets" in body.channels && body.channels.sheets === "confirmed" && "accepted" in body && body.accepted === true) {
        attempt.current.stored = true;
        if ("receivedAt" in body && typeof body.receivedAt === "string" && Number.isFinite(Date.parse(body.receivedAt))) attempt.current.receivedAt = body.receivedAt;
      }
      if (response.status === 202 && body && typeof body === "object") {
        const pendingMessage = "message" in body && typeof body.message === "string" ? body.message : "접수 결과는 담당자의 확인이 필요합니다. 자동 재전송하지 않습니다.";
        const storedMessage = attempt.current.stored ? "Google Sheets 저장은 확인되었습니다. " : "";
        const receivedAt = attempt.current.receivedAt;
        setStatus({ kind: "pending", message: storedMessage + pendingMessage + (receivedAt ? ` 접수 시각: ${receivedAt}` : "") });
        return;
      }
      if (!response.ok || !body || typeof body !== "object" || !("ok" in body) || body.ok !== true ||
          !("accepted" in body) || body.accepted !== true || !("delivery" in body) || body.delivery !== "complete" ||
          !("channels" in body) || !body.channels || typeof body.channels !== "object" ||
          !("sheets" in body.channels) || body.channels.sheets !== "confirmed") {
        const message = body && typeof body === "object" && "message" in body && typeof body.message === "string" ? body.message : "접수 결과를 확인하지 못했습니다. 담당자의 확인이 필요합니다.";
        throw new Error(message);
      }
      setStatus({ kind: "success" });
      form.reset();
      attempt.current = null;
    } catch (error) {
      const message = error instanceof Error ? error.message : "일시적인 오류가 발생했습니다.";
      const storedMessage = attempt.current?.stored ? "Google Sheets 저장은 확인되었습니다. " : "";
      setStatus({ kind: attempt.current?.sent ? "pending" : "error",
        message: storedMessage + message + (attempt.current?.sent ? " 자동 재전송하지 않습니다. 담당자의 확인이 필요합니다." : "") });
    } finally {
      inFlight.current = false;
    }
  }

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={clearEditedError}
      className="rounded-xl border border-border bg-card p-6 lg:p-8"
      aria-describedby="contact-help"
    >
      <p id="contact-help" className="text-xs text-muted-foreground">
        상황과 목표가 구체적일수록 첫 회신에서 적용 가능한 경로를 더 좁혀드릴 수 있습니다.
        글자 수에는 줄바꿈이 포함되며, 이모지는 2자 이상으로 계산될 수 있습니다.
      </p>
      {ref ? <input type="hidden" name="ref" value={ref} /> : null}
      <fieldset disabled={status.kind === "submitting"} aria-label="문의 내용" className="mt-6 grid gap-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            이름 <span aria-hidden className="text-accent">*</span>
          </span>
          <input
            required
            name="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={`contact-name-hint${fieldErrors.name ? " contact-name-error" : ""}`}
            autoComplete="name"
            placeholder="성함"
            className={fieldClass}
          />
          {fieldFeedback("name")}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            회사·소속 (선택)
          </span>
          <input
            name="company"
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={`contact-company-hint${fieldErrors.company ? " contact-company-error" : ""}`}
            autoComplete="organization"
            placeholder="회사명 또는 브랜드명"
            className={fieldClass}
          />
          {fieldFeedback("company")}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            이메일 <span aria-hidden className="text-accent">*</span>
          </span>
          <input
            required
            type="email"
            name="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={`contact-email-hint${fieldErrors.email ? " contact-email-error" : ""}`}
            autoComplete="email"
            placeholder="회신받을 이메일"
            className={fieldClass}
          />
          {fieldFeedback("email")}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            문의 유형 <span aria-hidden className="text-accent">*</span>
          </span>
          <select
            required
            name="topic"
            defaultValue={initialTopic}
            className={fieldClass}
          >
            <option value="" disabled>
              유형을 선택해 주세요
            </option>
            {inquiryTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            메시지 <span aria-hidden className="text-accent">*</span>
          </span>
          <textarea
            required
            name="message"
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={`contact-message-hint${fieldErrors.message ? " contact-message-error" : ""}`}
            rows={5}
            placeholder={messagePlaceholder}
            className={`${fieldClass} resize-y`}
          />
          {fieldFeedback("message")}
        </label>
      </fieldset>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
          {status.kind === "success"
            ? "문의가 정상적으로 접수되었습니다. 영업일 24시간 이내 회신드립니다."
            : status.kind === "pending"
              ? status.message
              : status.kind === "error"
              ? `접수를 확인하지 못했습니다. ${status.message}`
              : null}
        </p>
        <Button type="submit" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" ? (status.action === "check" ? "재전송 없이 안내 확인 중…" : "전송 중…") : status.kind === "pending" ? "재전송 중단 · 확인 필요" : "문의 보내기"}
        </Button>
      </div>
      {status.kind === "pending" || status.kind === "error" ? (
        <button type="button" onClick={startNewInquiry} className="mt-3 text-sm underline">
          새 문의로 시작
        </button>
      ) : null}
    </form>
  );
}

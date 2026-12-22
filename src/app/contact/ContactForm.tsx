"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";
import {
  contactFieldLimits,
  focusFirstContactError,
  getContactFieldErrors,
  type ContactFieldErrors,
  type ContactTextField,
} from "@/lib/contactValidation";

const inquiryTypes = [
  { value: "decisioning-beta", label: "AI 발주·제안 베타" },
  { value: "commerce-beta", label: "모바일 커머스 베타" },
  { value: "partnership", label: "협력·제휴" },
  { value: "other", label: "기타 문의" },
];

const messagePlaceholder =
  "예) 지금 운영 중인 서비스나 매장, 만들고 싶은 기능, 원하는 일정, 참고할 주소, 예산 범위";

const validTopics = new Set(inquiryTypes.map((t) => t.value));

const fieldClass =
  "w-full min-h-11 rounded-md border border-input bg-background px-3.5 py-2.5 text-base leading-6 text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring aria-invalid:border-destructive sm:text-[15px]";

const labelClass = "mb-1.5 block type-small font-medium text-foreground";

function RequiredMark() {
  return (
    <span aria-hidden="true" className="text-accent">
      *
    </span>
  );
}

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

  function describedBy(field: ContactTextField) {
    return `contact-${field}-hint${fieldErrors[field] ? ` contact-${field}-error` : ""}`;
  }

  function fieldFeedback(field: ContactTextField) {
    return (
      <>
        <p
          id={`contact-${field}-hint`}
          className={field === "message" ? "mt-1.5 type-caption text-muted-foreground" : "sr-only"}
        >
          최대 {contactFieldLimits[field].toLocaleString("ko-KR")}자
          {field === "message" ? "까지 쓸 수 있습니다. 줄바꿈도 글자 수에 포함됩니다." : ""}
        </p>
        {fieldErrors[field] ? (
          <p id={`contact-${field}-error`} className="mt-1.5 type-small text-destructive">
            {fieldErrors[field]}
          </p>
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
        const storedMessage = attempt.current.stored ? "문의 내용은 저장되었습니다. " : "";
        const receivedAt = attempt.current.receivedAt;
        setStatus({ kind: "pending", message: storedMessage +
          `중복 접수를 막기 위해 다시 보내지 않았습니다. 이전 문의가 이미 접수되었을 수 있으니 ${siteConfig.email}으로 확인해 주세요.` +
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
        const pendingMessage = "message" in body && typeof body.message === "string" ? body.message : `접수 결과를 확인하지 못했습니다. 접수 여부는 ${siteConfig.email}으로 확인해 주세요.`;
        const storedMessage = attempt.current.stored ? "문의 내용은 저장되었습니다. " : "";
        const receivedAt = attempt.current.receivedAt;
        setStatus({ kind: "pending", message: storedMessage + pendingMessage + (receivedAt ? ` 접수 시각: ${receivedAt}` : "") });
        return;
      }
      if (!response.ok || !body || typeof body !== "object" || !("ok" in body) || body.ok !== true ||
          !("accepted" in body) || body.accepted !== true || !("delivery" in body) || body.delivery !== "complete" ||
          !("channels" in body) || !body.channels || typeof body.channels !== "object" ||
          !("sheets" in body.channels) || body.channels.sheets !== "confirmed") {
        const message = body && typeof body === "object" && "message" in body && typeof body.message === "string" ? body.message : "접수 결과를 확인하지 못했습니다.";
        throw new Error(message);
      }
      setStatus({ kind: "success" });
      form.reset();
      attempt.current = null;
    } catch (error) {
      // fetch reports a dropped connection as an English TypeError.
      const message = error instanceof TypeError
        ? "인터넷 연결이 끊겨 접수 결과를 확인하지 못했습니다."
        : error instanceof Error ? error.message : "일시적인 오류가 발생했습니다.";
      const storedMessage = attempt.current?.stored ? "문의 내용은 저장되었습니다. " : "";
      setStatus({ kind: attempt.current?.sent ? "pending" : "error",
        message: storedMessage + message + (attempt.current?.sent ? ` 중복 접수를 막기 위해 다시 보내지 않습니다. 접수 여부는 ${siteConfig.email}으로 확인해 주세요.` : "") });
    } finally {
      inFlight.current = false;
    }
  }

  const statusMessage =
    status.kind === "success"
      ? "문의가 정상적으로 접수되었습니다. 영업일 기준 24시간 이내 1차 회신을 드립니다."
      : status.kind === "pending"
        ? status.message
        : status.kind === "error"
          ? `접수를 확인하지 못했습니다. ${status.message}`
          : null;

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={clearEditedError}
      className="rounded-xl border border-border bg-card p-6 lg:p-8"
      aria-describedby="contact-help"
    >
      <p id="contact-help" className="type-small text-muted-foreground">
        <span aria-hidden="true" className="text-accent">*</span> 표시는 꼭 필요한
        항목입니다. 상황을 구체적으로 적어 주실수록 첫 답장이 정확해집니다.
      </p>
      {ref ? <input type="hidden" name="ref" value={ref} /> : null}
      <div className="mt-6 grid gap-5">
        <div>
          <label htmlFor="contact-name" className={labelClass}>
            이름 <RequiredMark />
          </label>
          <input
            id="contact-name"
            required
            name="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={describedBy("name")}
            autoComplete="name"
            placeholder="성함"
            className={fieldClass}
          />
          {fieldFeedback("name")}
        </div>
        <div>
          <label htmlFor="contact-company" className={labelClass}>
            회사·소속 (선택)
          </label>
          <input
            id="contact-company"
            name="company"
            aria-invalid={Boolean(fieldErrors.company)}
            aria-describedby={describedBy("company")}
            autoComplete="organization"
            placeholder="회사명 또는 브랜드명"
            className={fieldClass}
          />
          {fieldFeedback("company")}
        </div>
        <div>
          <label htmlFor="contact-email" className={labelClass}>
            이메일 <RequiredMark />
          </label>
          <input
            id="contact-email"
            required
            type="email"
            name="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={describedBy("email")}
            autoComplete="email"
            placeholder="회신받을 이메일"
            className={fieldClass}
          />
          {fieldFeedback("email")}
        </div>
        <div>
          <label htmlFor="contact-topic" className={labelClass}>
            문의 유형 <RequiredMark />
          </label>
          <select
            id="contact-topic"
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
        </div>
        <div>
          <label htmlFor="contact-message" className={labelClass}>
            메시지 <RequiredMark />
          </label>
          <textarea
            id="contact-message"
            required
            name="message"
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={describedBy("message")}
            rows={6}
            placeholder={messagePlaceholder}
            className={`${fieldClass} resize-y`}
          />
          {fieldFeedback("message")}
        </div>
      </div>

      <div className="mt-6 rounded-md border border-border bg-background p-4">
        <p id="contact-privacy-notice" className="type-small text-muted-foreground">
          <span className="font-medium text-foreground">개인정보 수집·이용 안내</span>
          <br />
          이름·이메일·문의 유형·메시지(선택: 회사·소속)와 접수 시각·들어온 경로를 문의 답변,
          베타 신청 처리, 협력·제휴 검토 연락에 쓰고, 응대를 마친 뒤 1년 동안 보관하고 지웁니다. 접수 기록과 메일 발송에 Google, Resend, Cloudflare를
          쓰며 정보가 미국 등 해외에서 처리될 수 있습니다. 동의하지 않아도 되지만, 그 경우
          이 양식으로 접수할 수 없어 이메일로 문의해 주셔야 합니다.{" "}
          <Link
            href="/privacy"
            target="_blank"
            className="text-foreground underline underline-offset-4 hover:text-accent"
          >
            개인정보처리방침 보기<span className="sr-only"> (새 창)</span>
          </Link>
        </p>
        <label className="mt-2 flex min-h-11 cursor-pointer items-center gap-3 type-small font-medium text-foreground">
          <input
            type="checkbox"
            required
            aria-describedby="contact-privacy-notice"
            className="size-5 shrink-0 accent-[hsl(var(--accent))]"
          />
          <span>
            개인정보 수집·이용에 동의합니다 <RequiredMark />
          </span>
        </label>
      </div>

      <p
        role="status"
        aria-live="polite"
        className={cn(
          "type-small text-foreground",
          statusMessage && "mt-6 rounded-md border bg-background p-4",
          status.kind === "success" && "border-success",
          status.kind === "pending" && "border-warning",
          status.kind === "error" && "border-destructive",
        )}
      >
        {statusMessage}
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button
          type="submit"
          size="lg"
          className="h-auto min-h-12 py-2"
          disabled={status.kind === "submitting"}
        >
          {status.kind === "submitting"
            ? status.action === "check"
              ? "접수 상태 확인 중…"
              : "보내는 중…"
            : status.kind === "pending"
              ? "접수 안내 다시 보기"
              : "문의 보내기"}
        </Button>
        {status.kind === "pending" || status.kind === "error" ? (
          <button
            type="button"
            onClick={startNewInquiry}
            className="inline-flex min-h-11 items-center px-2 type-small text-foreground underline underline-offset-4 hover:text-accent"
          >
            새 문의로 시작
          </button>
        ) : null}
      </div>
    </form>
  );
}

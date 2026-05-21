"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/Button";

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
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const params = useSearchParams();
  const requested = params?.get("topic") ?? "";
  const initialTopic = validTopics.has(requested) ? requested : "";
  const ref = params?.get("ref")?.slice(0, 120) ?? "";

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus({ kind: "submitting" });
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body.message ?? "전송에 실패했습니다.");
      }
      setStatus({ kind: "success" });
      form.reset();
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "일시적인 오류가 발생했습니다.",
      });
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-xl border border-border bg-card p-6 lg:p-8"
      aria-describedby="contact-help"
    >
      <p id="contact-help" className="text-xs text-muted-foreground">
        상황과 목표가 구체적일수록 첫 회신에서 적용 가능한 경로를 더 좁혀드릴 수 있습니다.
      </p>
      {ref ? <input type="hidden" name="ref" value={ref} /> : null}
      <div className="mt-6 grid gap-5">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            이름 <span aria-hidden className="text-accent">*</span>
          </span>
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="성함"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            회사·소속 (선택)
          </span>
          <input
            name="company"
            autoComplete="organization"
            placeholder="회사명 또는 브랜드명"
            className={fieldClass}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-foreground">
            이메일 <span aria-hidden className="text-accent">*</span>
          </span>
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            placeholder="회신받을 이메일"
            className={fieldClass}
          />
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
            rows={5}
            placeholder={messagePlaceholder}
            className={`${fieldClass} resize-y`}
          />
        </label>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
          {status.kind === "success"
            ? "문의가 정상적으로 접수되었습니다. 영업일 24시간 이내 회신드립니다."
            : status.kind === "error"
              ? `전송에 실패했습니다. ${status.message}`
              : null}
        </p>
        <Button type="submit" disabled={status.kind === "submitting"}>
          {status.kind === "submitting" ? "전송 중…" : "문의 보내기"}
        </Button>
      </div>
    </form>
  );
}

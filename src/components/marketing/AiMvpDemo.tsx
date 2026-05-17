"use client";

import { type ReactNode, useState } from "react";
import { aiMvpCases, aiMvpPipeline } from "@/data/ai-mvp-demo";

const cardBase = "rounded-xl border border-border bg-card";
const cardPad = `${cardBase} p-6`;
const sublabel =
  "text-xs font-semibold uppercase tracking-[0.12em] text-accent";

function SectionCard({
  title,
  children,
  testId,
}: {
  title: string;
  children: ReactNode;
  testId?: string;
}) {
  return (
    <div className={cardPad} data-testid={testId}>
      <h3 className="text-lg font-semibold text-foreground">{title}</h3>
      <div className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  if (items.length === 0) return <p>해당 없음</p>;
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function AiMvpDemo() {
  const [selectedCaseId, setSelectedCaseId] = useState(
    aiMvpCases[0]?.id ?? "",
  );
  const currentCase =
    aiMvpCases.find((item) => item.id === selectedCaseId) ?? aiMvpCases[0];
  if (!currentCase) return null;

  return (
    <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
      <aside className="space-y-4">
        <div className={cardPad}>
          <p className={sublabel}>Sample Set</p>
          <h2 className="mt-2 text-xl font-semibold text-foreground">
            운영 이벤트 10건
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            문의·정산·상품 이슈·일일 요약을 같은 6단계 구조로 반복 검증합니다.
          </p>
        </div>
        <div className="space-y-3" role="listbox" aria-label="샘플 케이스 선택">
          {aiMvpCases.map((item, index) => {
            const isSelected = item.id === currentCase.id;
            return (
              <button
                key={item.id}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => setSelectedCaseId(item.id)}
                className={`w-full rounded-lg border px-4 py-4 text-left transition-colors ${
                  isSelected
                    ? "border-accent bg-accent/10 text-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-accent hover:text-foreground"
                }`}
              >
                <p className={sublabel}>Case {index + 1}</p>
                <p className="mt-2 text-sm font-semibold">{item.label}</p>
                <p className="mt-1 text-xs leading-6">
                  {item.channel} · {item.eventType}
                </p>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="space-y-8">
        <div
          className={`${cardBase} overflow-hidden`}
          data-testid="ai-mvp-capture-1-input"
        >
          <div className="border-b border-border px-6 py-5">
            <p className={sublabel}>Current Demo</p>
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              {currentCase.label}
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              {currentCase.rawRequest}
            </p>
          </div>
          <dl className="grid gap-px bg-border md:grid-cols-4">
            {[
              ["업종", currentCase.industry],
              ["채널", currentCase.channel],
              ["판매자 단계", currentCase.merchantTier],
              ["이벤트 유형", currentCase.eventType],
            ].map(([label, value]) => (
              <div key={label} className="bg-card px-6 py-5">
                <dt className={sublabel}>{label}</dt>
                <dd className="mt-2 text-sm font-medium text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          {aiMvpPipeline.map((step) => (
            <div key={step.title} className={cardPad}>
              <p className="text-sm font-semibold text-accent">{step.title}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {step.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard
            title="채널·유형 분류"
            testId="ai-mvp-capture-2-classification"
          >
            <p>{currentCase.rationale}</p>
            <p className="rounded border border-border bg-background px-4 py-3 text-foreground">
              {currentCase.cautionNote}
            </p>
          </SectionCard>

          <SectionCard
            title="정산 검증"
            testId="ai-mvp-capture-4-settlement-check"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className={sublabel}>상태</p>
                <p className="mt-2 text-foreground">
                  {currentCase.settlementStatus}
                </p>
              </div>
              <div>
                <p className={sublabel}>확인 액션</p>
                <p className="mt-2 text-foreground">{currentCase.nextAction}</p>
              </div>
            </div>
            <p>{currentCase.settlementSummary}</p>
            <BulletList items={currentCase.settlementAssumptions} />
          </SectionCard>
        </div>

        <SectionCard
          title="문의 자동 응답"
          testId="ai-mvp-capture-3-inquiry-response"
        >
          <div className="grid gap-3 md:grid-cols-[180px_1fr]">
            <div className="rounded border border-border bg-background px-4 py-3">
              <p className={sublabel}>카테고리</p>
              <p className="mt-2 text-foreground">
                {currentCase.responseCategory}
              </p>
            </div>
            <div className="rounded border border-border bg-background px-4 py-3">
              <p className={sublabel}>답변 초안</p>
              <p className="mt-2 text-foreground">
                {currentCase.responseTemplate}
              </p>
            </div>
          </div>
        </SectionCard>

        <div
          className="grid gap-6 xl:grid-cols-3"
          data-testid="ai-mvp-capture-5-product-summary-risks"
        >
          <SectionCard title="상품 이슈">
            <p>
              {currentCase.productIssueType} · {currentCase.productPriority}
            </p>
            <BulletList items={currentCase.productActions} />
          </SectionCard>

          <SectionCard title="일일 요약">
            <div className="grid gap-px overflow-hidden rounded border border-border bg-border sm:grid-cols-3">
              {[
                ["처리", `${currentCase.dailySummary.processedCount}건`],
                ["미처리", `${currentCase.dailySummary.unresolvedCount}건`],
                ["절감", `${currentCase.dailySummary.timeSavedMinutes}분`],
              ].map(([label, value]) => (
                <div key={label} className="bg-card px-4 py-3">
                  <p className={sublabel}>{label}</p>
                  <p className="mt-2 text-foreground">{value}</p>
                </div>
              ))}
            </div>
            <p>{currentCase.dailySummary.summaryText}</p>
          </SectionCard>

          <SectionCard title="리스크 가드">
            <BulletList items={currentCase.risks} />
          </SectionCard>
        </div>

        <EvaluationBoard />
        <Disclaimer />
      </div>
    </div>
  );
}

function EvaluationBoard() {
  const totalCases = aiMvpCases.length;
  const eventTypeBreakdown = aiMvpCases.reduce<Record<string, number>>(
    (acc, item) => {
      const key = item.eventType || "unknown";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    {},
  );
  const channelBreakdown = aiMvpCases.reduce<Record<string, number>>(
    (acc, item) => {
      const key = item.channel || "unknown";
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    },
    {},
  );
  const totalRisks = aiMvpCases.reduce(
    (acc, item) => acc + item.risks.length,
    0,
  );
  const totalUnresolved = aiMvpCases.reduce(
    (acc, item) => acc + item.dailySummary.unresolvedCount,
    0,
  );
  const totalTimeSaved = aiMvpCases.reduce(
    (acc, item) => acc + item.dailySummary.timeSavedMinutes,
    0,
  );
  const highPriorityCases = aiMvpCases.filter(
    (item) => item.productPriority === "high",
  ).length;
  const eventTypeEntries = Object.entries(eventTypeBreakdown).sort(
    (a, b) => b[1] - a[1],
  );
  const channelEntries = Object.entries(channelBreakdown).sort(
    (a, b) => b[1] - a[1],
  );

  return (
    <div className={cardPad} data-testid="ai-mvp-capture-6-evaluation-board">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        Evaluation Board
      </p>
      <h2 className="mt-2 text-2xl font-bold text-foreground">
        운영 이벤트 평가 보드
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        샘플 10건의 분류·문의·정산·상품·요약·리스크 출력이 같은 구조로 유지되는지
        한 화면에서 비교합니다. 같은 입력에 대한 결과 흔들림 ≤ 10% 를 합격선으로
        사용합니다.
      </p>
      <div className="mt-6 grid gap-px bg-border md:grid-cols-4">
        {[
          ["케이스 수", `${totalCases}건`],
          [
            "리스크 항목",
            `누적 ${totalRisks}건 / 평균 ${(totalRisks / totalCases).toFixed(1)}건`,
          ],
          ["미처리 항목", `누적 ${totalUnresolved}건`],
          ["시간 절감", `샘플 누적 ${totalTimeSaved}분`],
          ["high 상품 이슈", `${highPriorityCases}건`],
          ["이벤트 유형 다양성", `${eventTypeEntries.length}종`],
          ["채널 다양성", `${channelEntries.length}종`],
          ["검수 기준", "6개 결과 그룹 모두 포함"],
        ].map(([label, value]) => (
          <div key={label} className="bg-card px-5 py-4">
            <p className={sublabel}>{label}</p>
            <p className="mt-2 text-sm font-medium text-foreground">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <p className={sublabel}>이벤트 유형 분포</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground">
            {eventTypeEntries.map(([type, count]) => (
              <li
                key={type}
                className="flex items-center justify-between rounded border border-border bg-card px-3 py-2"
              >
                <span>{type}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {count}건
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className={sublabel}>채널 분포</p>
          <ul className="mt-3 space-y-2 text-sm text-foreground">
            {channelEntries.map(([channel, count]) => (
              <li
                key={channel}
                className="flex items-center justify-between rounded border border-border bg-card px-3 py-2"
              >
                <span>{channel}</span>
                <span className="font-mono text-xs text-muted-foreground">
                  {count}건
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function Disclaimer() {
  return (
    <p
      data-testid="ai-mvp-disclaimer"
      className="rounded border border-border bg-card px-5 py-3 text-xs leading-6 text-muted-foreground"
    >
      본 결과는 AI 기반 운영 자동화 엔진이 생성한{" "}
      <strong className="text-foreground">검토용 초안</strong>입니다. 실제 고객
      응대·환불·정산·상품 조치는 사용자 확인 후 실행해야 합니다.
    </p>
  );
}

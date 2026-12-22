"use client";

import { type ReactNode, useState } from "react";
import { modooMerchantCases, modooWorkflow } from "@/data/modoo-mvp-demo";

const cardBase = "rounded-lg border border-border bg-card";
const cardPad = `${cardBase} p-6`;
const sublabel =
  "type-caption text-muted-foreground";

function SectionCard({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className={cardPad}>
      <h3 className="type-h4 text-foreground">{title}</h3>
      <div className="mt-4 space-y-3 type-small text-muted-foreground">
        {children}
      </div>
    </div>
  );
}

export function ModooMvpDemo() {
  const [selectedCaseId, setSelectedCaseId] = useState(
    modooMerchantCases[0]?.id ?? "",
  );
  const currentCase =
    modooMerchantCases.find((item) => item.id === selectedCaseId) ??
    modooMerchantCases[0];
  if (!currentCase) return null;

  return (
    <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
      <aside className="space-y-4">
        <div className={cardPad}>
          <p className={sublabel}>운영 보드</p>
          <h2 className="mt-2 type-h4 text-foreground">
            주문부터 마감까지 한 화면
          </h2>
          <p className="mt-3 type-small text-muted-foreground">
            아래에서 사례를 고르면 주문·문의·정산·상품 이슈가 어떻게 정리되는지
            볼 수 있습니다.
          </p>
        </div>
        <div className="space-y-3" role="listbox" aria-label="파일럿 선택">
          {modooMerchantCases.map((item, index) => {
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
                <p className={sublabel}>사례 {index + 1}</p>
                <p className="mt-2 type-small font-semibold">{item.label}</p>
                <p className="mt-1 type-caption">{item.category}</p>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="space-y-8">
        <div
          className={`${cardBase} overflow-hidden`}
          data-testid="ops-board-capture-1-snapshot"
        >
          <div className="border-b border-border px-6 py-5">
            <p className={sublabel}>오늘 상황</p>
            <h2 className="mt-2 type-h3 text-foreground">
              {currentCase.label}
            </h2>
            <p className="mt-3 type-small text-muted-foreground">
              {currentCase.repeatChecks}
            </p>
          </div>
          <dl className="grid gap-px bg-border md:grid-cols-4">
            {[
              ["채널 수", `${currentCase.channels.length}개 채널`],
              ["주문", `${currentCase.todaySummary.orders}건`],
              ["문의", `${currentCase.todaySummary.inquiries}건`],
              ["미완료", `${currentCase.todaySummary.pending}건`],
            ].map(([label, value]) => (
              <div key={label} className="bg-card px-6 py-5">
                <dt className={sublabel}>{label}</dt>
                <dd className="mt-2 type-small font-medium text-foreground">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="grid gap-4 md:grid-cols-5">
          {modooWorkflow.map((step) => (
            <div key={step.title} className={cardPad}>
              <p className="type-small font-medium text-foreground">{step.title}</p>
              <p className="mt-3 type-small text-muted-foreground">
                {step.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <SectionCard title="운영 전">
            <p>{currentCase.beforeAfter.before}</p>
          </SectionCard>
          <SectionCard title="운영 후">
            <p>{currentCase.beforeAfter.after}</p>
          </SectionCard>
          <SectionCard title="기대 효과">
            <p>{currentCase.beforeAfter.effect}</p>
          </SectionCard>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <SectionCard title="주문 확인 보드">
            <ul className="space-y-3">
              {currentCase.orderTasks.map((item) => (
                <li
                  key={`${item.channel}-${item.orderRef}`}
                  className="rounded-lg border border-border bg-background px-4 py-3"
                >
                  <p className="font-semibold text-foreground">
                    {item.orderRef}
                  </p>
                  <p>{item.channel}</p>
                  <p>상태: {item.status}</p>
                  <p>{item.note}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="고객 문의">
            <ul className="space-y-3">
              {currentCase.inquiryTasks.map((item) => (
                <li
                  key={`${item.channel}-${item.type}-${item.note}`}
                  className="rounded-lg border border-border bg-background px-4 py-3"
                >
                  <p className="font-semibold text-foreground">{item.type}</p>
                  <p>{item.channel}</p>
                  <p>상태: {item.status}</p>
                  <p>{item.note}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="정산 체크리스트">
            <ul className="space-y-3">
              {currentCase.settlementTasks.map((item) => (
                <li
                  key={`${item.channel}-${item.status}-${item.note}`}
                  className="rounded-lg border border-border bg-background px-4 py-3"
                >
                  <p className="font-semibold text-foreground">
                    {item.channel}
                  </p>
                  <p>상태: {item.status}</p>
                  <p>{item.note}</p>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title="상품 이슈·재고 메모">
            <ul className="space-y-2">
              {currentCase.productIssues.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2.5 size-1 shrink-0 rounded-full bg-muted-foreground"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="일일 마감 요약">
            <p>{currentCase.closeout}</p>
            <p>{currentCase.pilotNote}</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

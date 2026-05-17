"use client";

import { type ReactNode, useState } from "react";
import { commerceBrandCases, commerceFlow } from "@/data/commerce-mvp-demo";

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

function Bullets({
  items,
  tone = "accent",
}: {
  items: string[];
  tone?: "accent" | "muted";
}) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span
            className={`mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full ${
              tone === "accent" ? "bg-accent" : "bg-muted-foreground"
            }`}
            aria-hidden
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CommerceMvpDemo() {
  const [selectedCaseId, setSelectedCaseId] = useState(
    commerceBrandCases[0]?.id ?? "",
  );
  const currentCase =
    commerceBrandCases.find((item) => item.id === selectedCaseId) ??
    commerceBrandCases[0];
  if (!currentCase) return null;

  return (
    <div className="grid gap-8 xl:grid-cols-[280px_1fr]">
      <aside className="space-y-4">
        <div className={cardPad}>
          <p className={sublabel}>Commerce Admin</p>
          <h2 className="mt-2 text-xl font-semibold text-foreground">
            단일 상점 관리자 데모
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            S1 상점 세팅 → S2 상품 → S3 주문 → S4 대시보드 → S5 고객/문의 → S6
            공지/프로모션 흐름을 끊김 없이 시연하는 단일 상점 관리자 MVP 내부
            데모입니다.
          </p>
        </div>
        <div className="space-y-3" role="listbox" aria-label="브랜드 선택">
          {commerceBrandCases.map((item, index) => {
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
                <p className={sublabel}>Brand {index + 1}</p>
                <p className="mt-2 text-sm font-semibold">{item.label}</p>
                <p className="mt-1 text-xs leading-6">{item.segment}</p>
              </button>
            );
          })}
        </div>
      </aside>

      <div className="space-y-8">
        <div
          className={`${cardBase} overflow-hidden`}
          data-testid="commerce-admin-capture-1-snapshot"
        >
          <div className="border-b border-border px-6 py-5">
            <p className={sublabel}>Admin Snapshot</p>
            <h2 className="mt-2 text-2xl font-bold text-foreground">
              {currentCase.label}
            </h2>
            <p className="mt-3 leading-7 text-muted-foreground">
              {currentCase.salesModel}
            </p>
          </div>
          <dl className="grid gap-px bg-border md:grid-cols-3">
            {[
              ["주문", currentCase.dashboard.orders],
              ["매출", currentCase.dashboard.sales],
              ["미처리", currentCase.dashboard.pending],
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

        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
          {commerceFlow.map((step) => (
            <div key={step.title} className={cardPad}>
              <p className="text-sm font-semibold text-accent">{step.title}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {step.summary}
              </p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title="상점 세팅 체크">
            <Bullets items={currentCase.setup} />
          </SectionCard>
          <SectionCard title="제외 범위">
            <Bullets items={currentCase.exclusions} tone="muted" />
          </SectionCard>
        </div>

        <div className="grid gap-6 xl:grid-cols-3">
          <SectionCard title="상품 관리">
            <ul className="space-y-3">
              {currentCase.products.map((item) => (
                <li
                  key={item.name}
                  className="rounded-lg border border-border bg-background px-4 py-3"
                >
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p>상태: {item.status}</p>
                  <p>가격: {item.price}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="주문 관리">
            <ul className="space-y-3">
              {currentCase.orders.map((item) => (
                <li
                  key={item.orderNo}
                  className="rounded-lg border border-border bg-background px-4 py-3"
                >
                  <p className="font-semibold text-foreground">
                    {item.orderNo}
                  </p>
                  <p>상태: {item.status}</p>
                  <p>{item.note}</p>
                </li>
              ))}
            </ul>
          </SectionCard>

          <SectionCard title="고객/문의">
            <ul className="space-y-3">
              {currentCase.customers.map((item) => (
                <li
                  key={`${item.name}-${item.issue}`}
                  className="rounded-lg border border-border bg-background px-4 py-3"
                >
                  <p className="font-semibold text-foreground">{item.name}</p>
                  <p>{item.issue}</p>
                  <p>{item.note}</p>
                </li>
              ))}
            </ul>
          </SectionCard>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title="공지/프로모션 이력">
            <Bullets items={currentCase.campaignLogs} />
          </SectionCard>
          <SectionCard title="파일럿 메모">
            <p>{currentCase.pilotNote}</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}

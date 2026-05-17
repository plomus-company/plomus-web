import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { Demo } from "@/data/demos";

export function DemoLanding({ demo }: { demo: Demo }) {
  const contactHref = `/contact?topic=${encodeURIComponent(demo.contactTopic)}&ref=demo-${demo.slug}`;
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/products"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft size={14} strokeWidth={1.5} />
            라인업으로
          </Link>
          <Badge tone="muted">
            <ShieldCheck size={12} strokeWidth={1.5} aria-hidden />
            내부 데모 · 검색 비노출
          </Badge>
        </div>

        <div className="mt-10">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
            {demo.eyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
            {demo.title}
          </h1>
          <p className="mt-5 text-base leading-7 text-muted-foreground">
            {demo.description}
          </p>
          <p className="mt-3 text-xs text-muted-foreground">
            대상: {demo.audience} · 상태: {demo.status}
          </p>
        </div>

        <dl className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
          {demo.stats.map((stat) => (
            <div key={stat.label} className="bg-card px-5 py-4">
              <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                {stat.label}
              </dt>
              <dd className="mt-2 text-sm leading-6 text-foreground">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <section
          aria-label="데모 범위"
          className="mt-10 rounded-xl border border-border bg-card p-6"
        >
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            데모 범위
          </h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-muted-foreground">
            {demo.scope.map((item) => (
              <li key={item} className="flex gap-3">
                <span
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-label="시연 신청"
          className="mt-10 rounded-xl border border-accent/30 bg-accent/5 p-6"
        >
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            라이브 시연을 보고 싶으신가요?
          </h2>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            이 데모는 회사 사이트에서는 요약과 범위만 공개합니다. 실제 동작
            화면은 영업일 1일 이내 1:1로 안내드립니다.
          </p>
          <div className="mt-5">
            <Button href={contactHref} variant="primary" size="md">
              시연 신청하기
            </Button>
          </div>
        </section>

        <p className="mt-10 text-xs text-muted-foreground">
          원본 자산: {demo.source}
        </p>
      </Container>
    </Section>
  );
}

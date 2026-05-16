import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { insights } from "@/data/insights";

export const metadata: Metadata = {
  title: "인사이트",
  description: "플로머스가 현장 운영에서 정리한 플레이북·실험 노트 모음.",
};

export default function InsightsIndexPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container>
        <div className="max-w-3xl">
          <Badge tone="accent">Insights</Badge>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            현장 운영 플레이북
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            워크스페이스에서 누적된 디지털 콘텐츠 운영 ledger와 3D 프린팅·SI 시너지 플레이북을 회사 사이트 톤으로 요약합니다.
          </p>
        </div>
        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {insights.map((insight) => (
            <li
              key={insight.slug}
              className="flex flex-col rounded-xl border border-border bg-card p-6"
            >
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <FileText size={14} strokeWidth={1.5} />
                <span>{insight.category}</span>
                <span aria-hidden>·</span>
                <span>{insight.publishedAt}</span>
              </div>
              <h2 className="mt-3 text-lg font-semibold text-foreground">
                {insight.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">
                {insight.summary}
              </p>
              <Link
                href={insight.href}
                className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
              >
                자세히 보기
                <ArrowRight size={14} strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { insights } from "@/data/insights";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);
  if (!insight) return { title: "인사이트" };
  return { title: insight.title, description: insight.summary };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);
  if (!insight) notFound();

  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <Container size="narrow">
        <Link
          href="/insights"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          인사이트 목록
        </Link>
        <div className="mt-8">
          <Badge tone="muted">{insight.category}</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-foreground">
            {insight.title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            {insight.publishedAt}
          </p>
        </div>
        <p className="mt-10 text-base leading-7 text-muted-foreground">
          {insight.summary}
        </p>
        <div className="mt-12 rounded-xl border border-border bg-card p-6 text-sm leading-6 text-muted-foreground">
          본문은 워크스페이스의{" "}
          <code className="rounded bg-muted/60 px-1 py-0.5 font-mono text-xs">
            digital-content-business-playbook
          </code>
          ·{" "}
          <code className="rounded bg-muted/60 px-1 py-0.5 font-mono text-xs">
            PLOMUS_3D_PRINTING_PLAYBOOK.md
          </code>
          ·{" "}
          <code className="rounded bg-muted/60 px-1 py-0.5 font-mono text-xs">
            docs/24_si_poc_3d_playbook.md
          </code>{" "}
          원본을 회사 사이트 톤으로 압축해 게재할 예정입니다. Phase 2에서 MDX로 정식 본문이 추가됩니다.
        </div>
      </Container>
    </Section>
  );
}

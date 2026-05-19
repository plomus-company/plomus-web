import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { insights, type InsightSection } from "@/data/insights";
import { JsonLd, articleJsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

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
  return createPageMetadata({
    title: insight.title,
    description: insight.summary,
    path: insight.href,
    type: "article",
    publishedTime: insight.publishedAt,
    modifiedTime: insight.reviewedAt ?? insight.publishedAt,
  });
}

function renderSection(section: InsightSection, index: number) {
  switch (section.kind) {
    case "heading":
      return (
        <h2
          key={index}
          className="mt-12 text-xl font-semibold tracking-tight text-foreground"
        >
          {section.text}
        </h2>
      );
    case "paragraph":
      return (
        <p
          key={index}
          className="mt-5 text-base leading-7 text-muted-foreground"
        >
          {section.text}
        </p>
      );
    case "list":
      return (
        <ul
          key={index}
          className="mt-5 list-disc space-y-2 pl-5 text-base leading-7 text-muted-foreground"
        >
          {section.items.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      );
    case "table":
      return (
        <div
          key={index}
          className="mt-5 overflow-x-auto rounded-lg border border-border"
        >
          <table className="w-full text-sm">
            <thead className="bg-muted/40 text-foreground">
              <tr>
                {section.columns.map((col, i) => (
                  <th
                    key={i}
                    className="px-4 py-3 text-left font-medium"
                    scope="col"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, ri) => (
                <tr
                  key={ri}
                  className="border-t border-border text-muted-foreground"
                >
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-4 py-3 align-top">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const insight = insights.find((i) => i.slug === slug);
  if (!insight) notFound();

  const article = articleJsonLd({
    headline: insight.title,
    description: insight.summary,
    url: insight.href,
    datePublished: insight.publishedAt,
    category: insight.category,
  });
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "인사이트", href: "/insights" },
    { name: insight.title, href: insight.href },
  ]);

  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <JsonLd data={article} id="insight-article" />
      <JsonLd data={breadcrumbs} id="insight-breadcrumbs" />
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
            {insight.publishedAt} · 원본: {insight.source}
            {insight.reviewedAt && insight.reviewedAt !== insight.publishedAt
              ? ` · 마지막 검토: ${insight.reviewedAt}`
              : null}
          </p>
        </div>
        <p className="mt-10 text-base leading-7 text-foreground">
          {insight.summary}
        </p>
        <article aria-label="본문">
          {insight.body.map((section, index) => renderSection(section, index))}
        </article>
        {insight.references && insight.references.length > 0 ? (
          <aside
            aria-label="참고 자료"
            className="mt-16 rounded-lg border border-border bg-card/40 p-6"
          >
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              참고 자료
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {insight.references.map((ref) => (
                <li key={ref.href}>
                  <a
                    href={ref.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
                  >
                    {ref.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </Container>
    </Section>
  );
}

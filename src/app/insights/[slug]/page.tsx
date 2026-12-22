import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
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

/** 바로 위 소제목을 표의 이름으로 쓴다 */
function headingBefore(body: InsightSection[], index: number) {
  for (let i = index - 1; i >= 0; i -= 1) {
    const section = body[i];
    if (section.kind === "heading") return section.text;
  }
  return "표";
}

function renderSection(
  section: InsightSection,
  index: number,
  body: InsightSection[],
) {
  switch (section.kind) {
    case "heading":
      return (
        <h2 key={index} className="mt-12 type-h3 text-foreground">
          {section.text}
        </h2>
      );
    case "paragraph":
      return (
        <p key={index} className="mt-4 max-w-[36rem] type-body text-muted-foreground">
          {section.text}
        </p>
      );
    case "list":
      return (
        <ul
          key={index}
          className="mt-4 max-w-[36rem] list-disc space-y-3 pl-5 type-body text-muted-foreground"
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
          role="region"
          aria-label={`${headingBefore(body, index)} 표`}
          tabIndex={0}
          className="mt-5 overflow-x-auto rounded-lg border border-border"
        >
          <table className="w-full min-w-[640px] type-small [overflow-wrap:break-word]">
            <thead className="bg-muted/40 text-foreground">
              <tr>
                {section.columns.map((col, i) => (
                  <th key={i} className="px-4 py-3 text-left font-medium" scope="col">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, ri) => (
                <tr key={ri} className="border-t border-border text-muted-foreground">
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
    <Section className="lg:pt-20">
      <JsonLd data={article} id="insight-article" />
      <JsonLd data={breadcrumbs} id="insight-breadcrumbs" />
      <Container size="narrow">
        <TextLink href="/insights" back>
          인사이트 목록
        </TextLink>
        <p className="mt-6 type-caption text-muted-foreground">
          {insight.category} · {insight.publishedAt}
          {insight.reviewedAt && insight.reviewedAt !== insight.publishedAt
            ? ` · 마지막 검토 ${insight.reviewedAt}`
            : null}
        </p>
        <h1 className="mt-3 type-h1 text-foreground">{insight.title}</h1>
        <p className="mt-5 max-w-[36rem] type-lead text-foreground">
          {insight.summary}
        </p>
        <article aria-label="본문" className="mt-10">
          {insight.body.map((section, index) =>
            renderSection(section, index, insight.body),
          )}
        </article>
        {insight.references && insight.references.length > 0 ? (
          <aside
            aria-label="참고 자료"
            className="mt-12 rounded-lg border border-border bg-card p-6"
          >
            <h2 className="type-h4 text-foreground">참고 자료</h2>
            <ul className="mt-2">
              {insight.references.map((ref) => (
                <li key={ref.href}>
                  <TextLink href={ref.href} external>
                    {ref.label}
                  </TextLink>
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </Container>
    </Section>
  );
}

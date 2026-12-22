import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { insights } from "@/data/insights";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "인사이트",
  description: "플로머스가 직접 운영하며 정리한 실험 기록과 제안 활용법입니다.",
  path: "/insights",
});

const insightsBreadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "인사이트", href: "/insights" },
]);

const insightsItemList = itemListJsonLd({
  name: "플로머스 인사이트",
  url: "/insights",
  items: insights.map((i) => ({
    name: i.title,
    description: i.summary,
    href: i.href,
  })),
});

export default function InsightsIndexPage() {
  return (
    <>
      <JsonLd data={insightsBreadcrumbs} id="insights-breadcrumbs" />
      <JsonLd data={insightsItemList} id="insights-itemlist" />
      <PageHero
        eyebrow="인사이트"
        title="운영하면서 배운 것"
        lead="디지털 콘텐츠를 운영한 기록과 3D 프린팅·SI 제안에 활용한 방법을 정리했습니다."
      />
      <Section>
        <Container>
          <ul className="grid gap-6 lg:grid-cols-3">
            {insights.map((insight) => (
              <Card key={insight.slug} as="li">
                <p className="type-caption text-muted-foreground">
                  {insight.category} · {insight.publishedAt}
                </p>
                <h2 className="mt-2 type-h4 text-foreground">{insight.title}</h2>
                <p className="mt-2 mb-4 type-small text-muted-foreground">
                  {insight.summary}
                </p>
                <TextLink
                  href={insight.href}
                  className="mt-auto"
                  aria-label={`${insight.title} 읽기`}
                >
                  글 읽기
                </TextLink>
              </Card>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}

import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { products } from "@/data/products";

const labsItems = products.filter((p) => p.category === "Labs / Concept");

export const metadata = createPageMetadata({
  title: "실험 프로젝트",
  description:
    "출시를 준비 중인 Modelium Smartstore와 운영을 중지한 GG Copilot, MarketTwin Korea의 기록입니다.",
  path: "/products/labs",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "라인업", href: "/products" },
  { name: "실험 프로젝트", href: "/products/labs" },
]);

const itemList = itemListJsonLd({
  name: "플로머스 실험 프로젝트",
  url: "/products/labs",
  items: labsItems.map((p) => ({
    name: p.name,
    description: p.description,
    href: p.href ?? p.externalHref ?? "/products/labs",
  })),
});

export default function LabsHubPage() {
  return (
    <>
      <JsonLd data={breadcrumbs} id="product-labs-breadcrumbs" />
      <JsonLd data={itemList} id="product-labs-itemlist" />
      <PageHero
        eyebrow="라인업"
        title="실험 프로젝트"
        lead="정식 서비스로 낼지는 내부 검증을 마친 뒤 결정합니다. 그전까지는 도입 상담이 가능한 베타 서비스와 나누어 운영합니다."
      />
      <Section>
        <Container>
          <ul className="grid gap-6 lg:grid-cols-3">
            {labsItems.map((item) => (
              <Card key={item.slug} as="li">
                <Badge tone="muted">{item.statusLabel}</Badge>
                <h2 className="mt-4 type-h4 text-foreground">{item.name}</h2>
                <p className="mt-1 type-caption text-muted-foreground">{item.tagline}</p>
                <p className="mt-3 type-small text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </ul>
          <TextLink href="/products" back className="mt-8">
            라인업으로 돌아가기
          </TextLink>
        </Container>
      </Section>
    </>
  );
}

import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Section, SectionHeader } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { products, productGroups } from "@/data/products";
import {
  JsonLd,
  breadcrumbJsonLd,
  itemListJsonLd,
} from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "라인업",
  description:
    "베타 서비스인 AI 발주·제안 자동화와 모바일 커머스 운영 플랫폼, 그리고 실험 프로젝트를 소개합니다.",
  path: "/products",
});

const toneByStatus = {
  live: "success",
  beta: "warning",
  dev: "info",
  labs: "muted",
  brand: "muted",
} as const;

const groups = productGroups
  .map((group) => ({
    ...group,
    items: products.filter((product) => product.category === group.category),
  }))
  .filter((group) => group.items.length > 0);

export default function ProductsPage() {
  const itemList = itemListJsonLd({
    name: "플로머스 라인업",
    url: "/products",
    items: products.map((p) => ({
      name: p.name,
      description: p.description,
      href: p.externalHref ?? p.href ?? "/products",
    })),
  });
  const breadcrumbs = breadcrumbJsonLd([
    { name: "홈", href: "/" },
    { name: "라인업", href: "/products" },
  ]);

  return (
    <>
      <JsonLd data={itemList} id="products-itemlist" />
      <JsonLd data={breadcrumbs} id="products-breadcrumbs" />
      <PageHero
        beforeBand
        eyebrow="라인업"
        title="베타 서비스와 실험 프로젝트"
        lead="지금 도입을 상담할 수 있는 베타 서비스와, 아직 시험 중이거나 멈춘 프로젝트를 나누어 보여드립니다."
      />

      {groups.map((group, index) => (
        <Section key={group.category} tone={index % 2 === 0 ? "elevated" : "default"}>
          <Container>
            <SectionHeader title={group.title} description={group.description} />
            <ul
              className={
                group.items.length === 2
                  ? "grid gap-6 lg:grid-cols-2"
                  : "grid gap-6 lg:grid-cols-3"
              }
            >
              {group.items.map((product) => (
                <Card key={product.slug} as="li">
                  <Badge tone={toneByStatus[product.status]}>{product.statusLabel}</Badge>
                  <h3 className="mt-4 type-h4 text-foreground">{product.name}</h3>
                  <p className="mt-1 type-caption text-muted-foreground">
                    {product.tagline}
                  </p>
                  <p className="mt-3 type-small text-muted-foreground">
                    {product.description}
                  </p>
                  {product.cta ? (
                    <TextLink
                      href={product.cta.href}
                      external={product.cta.external}
                      className="mt-auto pt-4"
                      aria-label={`${product.name} ${product.cta.label}`}
                    >
                      {product.cta.label}
                    </TextLink>
                  ) : null}
                </Card>
              ))}
            </ul>
            {group.category === "Labs / Concept" ? (
              <TextLink href="/products/labs" className="mt-6">
                실험 프로젝트 자세히 보기
              </TextLink>
            ) : null}
          </Container>
        </Section>
      ))}

      <CtaBand
        flush={groups.length % 2 === 0}
        title="도입을 검토하고 계신가요"
        description="필요한 범위와 일정을 알려 주시면 영업일 기준 24시간 이내 1차 회신을 드립니다."
      />
    </>
  );
}

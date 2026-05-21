import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { products, productGroups } from "@/data/products";
import {
  JsonLd,
  breadcrumbJsonLd,
  itemListJsonLd,
} from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";

const detailHrefBySlug: Record<string, string> = {
  "legal-quote": "/products/legal-quote",
  decisioning: "/products/decisioning",
  commerce: "/products/commerce",
};

export const metadata = createPageMetadata({
  title: "라인업",
  description:
    "운영 중인 등기견적 서비스와 베타 단계의 AI 발주·제안 자동화, 모바일 커머스 운영 라인업을 확인하세요.",
  path: "/products",
});

const toneByStatus = {
  live: "success",
  beta: "warning",
  dev: "info",
  labs: "muted",
  brand: "muted",
} as const;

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
      <Section className="pt-20 pb-12 lg:pt-28">
        <Container>
          <div className="max-w-3xl">
            <Badge tone="accent">Lineup</Badge>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              운영 중인 서비스와 베타 라인업
            </h1>
            <p className="mt-6 text-lg leading-8 text-muted-foreground lg:text-xl lg:leading-9">
              지금 바로 열 수 있는 서비스, 도입 상담이 가능한 베타, 내부 검증 중인
              Labs를 분리해 현재 활용 가능한 선택지를 먼저 보여드립니다.
            </p>
          </div>
        </Container>
      </Section>

      {productGroups.map((group) => {
        const items = products.filter((p) => p.category === group.category);
        if (items.length === 0) return null;
        return (
          <Section key={group.category} className="pt-0 pb-12 lg:pb-20">
            <Container>
              <SectionHeader
                eyebrow={group.category}
                title={
                  group.category === "운영 중"
                    ? "지금 의뢰·신청이 가능합니다"
                    : group.category === "베타 / 개발 중"
                      ? "메인 사업 라인"
                      : "검증 중인 사이드 라인"
                }
                description={group.description}
              />
              <ul className="mt-10 grid gap-6 lg:grid-cols-3">
                {items.map((product) => (
                  <li
                    key={product.slug}
                    className="flex flex-col rounded-xl border border-border bg-card p-6"
                  >
                    <div className="flex items-center justify-between">
                      <Badge tone={toneByStatus[product.status]}>
                        {product.statusLabel}
                      </Badge>
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-foreground">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {product.tagline}
                    </p>
                    <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                      {product.description}
                    </p>
                    {detailHrefBySlug[product.slug] ? (
                      <Link
                        href={detailHrefBySlug[product.slug]}
                        className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        자세히
                        <ArrowRight size={12} strokeWidth={1.5} aria-hidden />
                      </Link>
                    ) : product.category === "Labs / Concept" ? (
                      <Link
                        href="/products/labs"
                        className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline"
                      >
                        Labs 자세히
                        <ArrowRight size={12} strokeWidth={1.5} aria-hidden />
                      </Link>
                    ) : null}
                    {product.cta ? (
                      <div className="mt-6">
                        <Button
                          variant="outline"
                          size="sm"
                          href={product.cta.href}
                          external={product.cta.external}
                        >
                          {product.cta.label}
                          {product.cta.external ? (
                            <ArrowUpRight size={14} strokeWidth={1.5} />
                          ) : null}
                        </Button>
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            </Container>
          </Section>
        );
      })}
    </>
  );
}

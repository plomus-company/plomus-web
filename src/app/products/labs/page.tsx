import Link from "next/link";
import { ArrowLeft, FlaskConical } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { JsonLd, breadcrumbJsonLd, itemListJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { products } from "@/data/products";

const labsItems = products.filter((p) => p.category === "Labs / Concept");

export const metadata = createPageMetadata({
  title: "Labs / Concept",
  description:
    "워크스페이스에서 자체 검증 중인 Modelium Smartstore와 운영을 중지한 GG Copilot, MarketTwin Korea의 기록.",
  path: "/products/labs",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "라인업", href: "/products" },
  { name: "Labs / Concept", href: "/products/labs" },
]);

const itemList = itemListJsonLd({
  name: "플로머스 Labs",
  url: "/products/labs",
  items: labsItems.map((p) => ({
    name: p.name,
    description: p.description,
    href: p.href ?? p.externalHref ?? "/products/labs",
  })),
});

export default function LabsHubPage() {
  return (
    <Section className="pt-20 pb-20 lg:pt-28">
      <JsonLd data={breadcrumbs} id="product-labs-breadcrumbs" />
      <JsonLd data={itemList} id="product-labs-itemlist" />
      <Container size="narrow">
        <Link
          href="/products"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft size={14} strokeWidth={1.5} />
          라인업으로
        </Link>
        <div className="mt-8 flex items-center gap-3">
          <Badge tone="muted">
            <FlaskConical size={12} strokeWidth={1.5} aria-hidden />
            Labs / Concept
          </Badge>
        </div>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground lg:text-4xl">
          Labs 사이드 라인
        </h1>
        <p className="mt-5 text-base leading-7 text-muted-foreground">
          단독 상품화 여부는 게이트 통과 후 결정합니다. 본 라인업으로 승격되기 전까지 별도의 책임·노출 정책으로 분리하여 운영합니다.
        </p>

        <ul className="mt-10 grid gap-6">
          {labsItems.map((item) => (
            <li
              key={item.slug}
              className="rounded-xl border border-border bg-card p-6"
            >
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-accent">
                {item.statusLabel}
              </p>
              <h2 className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                {item.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-muted-foreground">
                {item.tagline}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}

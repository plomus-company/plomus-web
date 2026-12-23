import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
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

const digitalFiles = [
  {
    title: "무료 레진 사전 점검표",
    detail: "출력 전에 파일·슬라이서·장비·작업 공간을 확인합니다. A4 5쪽 · 무료",
    label: "무료 점검표 받기",
    href: "/go/resin-checklist?utm_source=homepage&utm_medium=web&utm_campaign=hp-1223",
  },
  {
    title: "레진 출력 기록장",
    detail: "노출 시간·지지대·결과를 한 줄씩 적습니다. A4 4쪽, 84회분 · US$2.99",
    label: "출력 기록장 보기",
    href: "/go/resin-logbook?utm_source=homepage&utm_medium=web&utm_campaign=hp-1223",
  },
];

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

      <Section tone={groups.length % 2 === 0 ? "elevated" : "default"}>
        <Container>
          <p className="mb-2 type-caption font-medium text-muted-foreground">디지털 자료</p>
          <SectionHeader
            title="레진 출력에 쓰는 인쇄용 PDF"
            description="출력 전 확인은 무료 점검표로, 설정과 결과 기록은 출력 기록장으로 합니다. 한국어 A4 PDF이며 외부 상점 Payhip에서 받습니다."
          />
          <ul className="grid gap-6 lg:grid-cols-2">
            {digitalFiles.map((file) => (
              <Card key={file.title} as="li">
                <h3 className="type-h4 text-foreground">{file.title}</h3>
                <p className="mt-2 mb-5 type-small text-muted-foreground">{file.detail}</p>
                <Button href={file.href} variant="outline" external className="mt-auto self-start">
                  {file.label}
                </Button>
              </Card>
            ))}
          </ul>
          <p className="mt-4 type-caption text-muted-foreground">
            플로머스가 판매하는 자료입니다. 유료 자료는 PayPal 방식으로 결제합니다.
          </p>
        </Container>
      </Section>

      <CtaBand
        flush={groups.length % 2 === 1}
        title="도입을 검토하고 계신가요"
        description="필요한 범위와 일정을 알려 주시면 영업일 기준 24시간 이내 1차 회신을 드립니다."
      />
    </>
  );
}

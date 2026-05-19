import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/marketing/ProductDetail";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { products } from "@/data/products";

const product = products.find((p) => p.slug === "legal-quote");

export const metadata = createPageMetadata({
  title: product?.name ?? "등기견적",
  description: product?.description ?? "등기견적 비교 베타 서비스 안내.",
  path: "/products/legal-quote",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "라인업", href: "/products" },
  { name: "등기견적", href: "/products/legal-quote" },
]);

export default function LegalQuoteProductPage() {
  if (!product) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs} id="product-legal-quote-breadcrumbs" />
      <ProductDetail
        product={product}
        highlights={[
          { label: "상태", value: "운영 중 (베타)" },
          { label: "도메인", value: "legal-quote.plomus.com" },
          { label: "정책", value: "답변그룹 임의 배정 없음 · 사용자 직접 비교" },
        ]}
        body={[
          {
            heading: "왜 등기견적인가",
            paragraphs: [
              "부동산·법인 등기 시장은 비용 비교가 어렵고, 동일 사안에서도 견적 차이가 큽니다. 사용자가 직접 견적을 요청하고 승인된 답변그룹이 항목별 견적을 제출하는 흐름으로 비교 가능성을 만듭니다.",
              "플로머스는 답변그룹을 임의로 배정하지 않습니다. 모든 비교·선택은 사용자에게 귀속됩니다.",
            ],
          },
          {
            heading: "현재 운영 범위",
            paragraphs: [
              "M1 절반 구현, `legal-quote.plomus.com` 서브도메인에서 베타 운영 중입니다. 견적 의뢰는 외부 도메인에서 직접 처리합니다.",
              "플로머스 본 사이트에서는 카드와 외부 링크만 노출하며, 신뢰 요소(사업자등록·운영 도메인·SLA)와 함께 위치합니다.",
            ],
          },
        ]}
        cta={{
          label: "legal-quote.plomus.com 열기",
          href: "https://legal-quote.plomus.com",
          external: true,
        }}
        secondaryCta={{ label: "문의하기", href: "/contact?topic=legal-quote" }}
      />
    </>
  );
}

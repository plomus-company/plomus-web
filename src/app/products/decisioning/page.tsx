import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/marketing/ProductDetail";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { products } from "@/data/products";

const product = products.find((p) => p.slug === "decisioning");

export const metadata = createPageMetadata({
  title: product?.name ?? "AI 발주·제안 자동화",
  description: product?.description ?? "AI 발주·제안 자동화 베타 안내.",
  path: "/products/decisioning",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "라인업", href: "/products" },
  { name: "AI 발주·제안 자동화", href: "/products/decisioning" },
]);

export default function DecisioningProductPage() {
  if (!product) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs} id="product-decisioning-breadcrumbs" />
      <ProductDetail
        product={product}
        highlights={[
          { label: "공급자측 고객", value: "SI 기업 · 웹앱 개발사 · 디지털 에이전시" },
          { label: "흐름 단계", value: "분류 → 구조화 → 견적 → 제안서 → 리스크" },
          { label: "상태", value: "베타 신청 접수 중" },
        ]}
        body={[
          {
            heading: "트랙 A의 위치",
            paragraphs: [
              "트랙 A는 비정형 디지털 구축 수요를 AI로 구조화해 요구분석·견적·제안 병목을 자동화하는 B2B SaaS입니다. 공급자측(SI·에이전시) 영업·제안 생산성을 위한 라인입니다.",
              "자연어 요구에서 누락 기능·리스크를 자동 탐지하고, 일정·견적 초안과 제안서 초안을 하나의 흐름에서 만들 수 있도록 설계되어 있습니다.",
            ],
          },
          {
            heading: "데모와 다음 단계",
            paragraphs: [
              "내부 데모는 샘플 10건을 기준으로 결과 구조 차이를 비교할 수 있습니다. 실제 모델·연동 없이 검증 가능한 형태로 정리되어 있습니다.",
              "베타 도입을 검토 중인 SI/에이전시는 시연 신청을 통해 1:1로 안내드립니다.",
            ],
          },
        ]}
        cta={{ label: "서비스 상세 보기", href: "/services/decisioning" }}
        secondaryCta={{
          label: "베타 신청하기",
          href: "/contact?topic=decisioning-beta",
        }}
      />
    </>
  );
}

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
          { label: "대상", value: "SI 기업·웹앱 개발사·디지털 에이전시" },
          { label: "진행 순서", value: "분류 → 정리 → 견적 → 제안서 → 위험 확인" },
          { label: "상태", value: "베타 신청 접수 중" },
        ]}
        body={[
          {
            heading: "어떤 서비스인가",
            paragraphs: [
              "정리되지 않은 구축 요구를 AI로 정리해 요구 분석·견적·제안 업무를 줄이는 서비스입니다. SI 기업과 에이전시의 영업·제안 업무를 돕습니다.",
              "빠진 기능과 위험 요소를 찾고, 일정·견적 초안과 제안서 초안을 이어서 만듭니다.",
            ],
          },
          {
            heading: "베타 도입 안내",
            paragraphs: [
              "도입을 검토 중인 SI 기업과 에이전시에는 신청을 받아 1:1로 안내합니다.",
            ],
          },
        ]}
        cta={{
          label: "베타 신청하기",
          href: "/contact?topic=decisioning-beta",
        }}
        secondaryCta={{ label: "서비스 자세히 보기", href: "/services/decisioning" }}
      />
    </>
  );
}

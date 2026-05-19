import { notFound } from "next/navigation";
import { ProductDetail } from "@/components/marketing/ProductDetail";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonLd";
import { createPageMetadata } from "@/lib/metadata";
import { products } from "@/data/products";

const product = products.find((p) => p.slug === "commerce");

export const metadata = createPageMetadata({
  title: product?.name ?? "모바일 커머스 운영 플랫폼",
  description: product?.description ?? "모바일 커머스 운영 플랫폼 베타 안내.",
  path: "/products/commerce",
});

const breadcrumbs = breadcrumbJsonLd([
  { name: "홈", href: "/" },
  { name: "라인업", href: "/products" },
  { name: "모바일 커머스 운영 플랫폼", href: "/products/commerce" },
]);

export default function CommerceProductPage() {
  if (!product) notFound();
  return (
    <>
      <JsonLd data={breadcrumbs} id="product-commerce-breadcrumbs" />
      <ProductDetail
        product={product}
        highlights={[
          { label: "대상", value: "지역 매장 · D2C · 모바일 재구매형 사업자" },
          {
            label: "관리자 메뉴",
            value: "상점 · 상품 · 주문 · 고객 · 공지",
          },
          { label: "상태", value: "베타 신청 접수 중" },
        ]}
        body={[
          {
            heading: "트랙 B의 위치",
            paragraphs: [
              "소상공인·중소브랜드가 자체 모바일 판매앱을 구축·운영할 수 있도록 지원하는 통합 플랫폼입니다. 외부 마켓플레이스 의존을 줄이고 회원·구매·CS 데이터를 자기 자산으로 보유하는 것이 목표입니다.",
              "단일 상점 템플릿형 MVP로 1인 사업자가 곧바로 운영을 시작할 수 있는 구조를 채택했습니다.",
            ],
          },
          {
            heading: "도입 흐름",
            paragraphs: [
              "구축비 + 월 구독 + 운영지원 + 제휴를 묶은 단계형 도입 모델을 제공합니다. 전통 외주 견적 프로세스보다 빠른 비용·기간이 목표입니다.",
              "관리자 화면 흐름은 브랜드 3건 표본으로 미리 확인할 수 있습니다.",
            ],
          },
        ]}
        cta={{ label: "서비스 상세 보기", href: "/services/commerce" }}
        secondaryCta={{
          label: "베타 신청하기",
          href: "/contact?topic=commerce-beta",
        }}
      />
    </>
  );
}

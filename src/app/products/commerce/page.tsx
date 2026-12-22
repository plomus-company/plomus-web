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
          { label: "대상", value: "지역 매장, 자사몰 브랜드, 단골 재구매가 많은 사업자" },
          { label: "관리자 메뉴", value: "상점·상품·주문·고객·공지" },
          { label: "상태", value: "베타 신청 접수 중" },
        ]}
        body={[
          {
            heading: "어떤 서비스인가",
            paragraphs: [
              "소상공인과 중소 브랜드가 자체 모바일 판매 채널을 만들고 운영하도록 돕습니다. 회원, 구매, 상담 기록을 외부 마켓이 아닌 내 상점에 쌓는 것이 목표입니다.",
              "상점 하나에 맞춘 템플릿으로 시작해 혼자 운영하는 사업자도 바로 쓸 수 있게 했습니다.",
            ],
          },
          {
            heading: "도입 방법",
            paragraphs: [
              "구축비, 월 구독, 운영 지원, 제휴를 묶어 단계별로 도입합니다. 기존 외주 견적 방식보다 비용과 기간을 줄이는 것이 목표입니다.",
              "관리자 화면은 예시 브랜드 3곳으로 미리 볼 수 있습니다.",
            ],
          },
        ]}
        cta={{
          label: "베타 신청하기",
          href: "/contact?topic=commerce-beta",
        }}
        secondaryCta={{ label: "서비스 자세히 보기", href: "/services/commerce" }}
      />
    </>
  );
}

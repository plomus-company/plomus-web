export type ProductStatus = "live" | "beta" | "dev" | "labs" | "brand";

export type Product = {
  slug: string;
  name: string;
  status: ProductStatus;
  statusLabel: string;
  category: "운영 중" | "베타 / 개발 중" | "Labs / Concept" | "Brand";
  tagline: string;
  description: string;
  href?: string;
  externalHref?: string;
  cta?: { label: string; href: string; external?: boolean };
};

export const products: Product[] = [
  {
    slug: "decisioning",
    name: "AI 발주·제안 자동화",
    status: "beta",
    statusLabel: "베타",
    category: "베타 / 개발 중",
    tagline: "SI 기업과 에이전시의 견적·제안 업무를 돕는 서비스",
    description:
      "고객의 요구를 정리해 요구 분석, 기능 목록, 견적, 제안서 초안, 위험 요소를 한 번에 만듭니다.",
    href: "/services/decisioning",
    cta: { label: "자세히 보기", href: "/products/decisioning" },
  },
  {
    slug: "commerce",
    name: "모바일 커머스 운영 플랫폼",
    status: "beta",
    statusLabel: "베타",
    category: "베타 / 개발 중",
    tagline: "소상공인과 중소 브랜드를 위한 모바일 판매 채널",
    description:
      "상점 하나에 맞춘 템플릿과 관리자 화면으로 혼자서도 모바일 판매를 운영할 수 있습니다.",
    href: "/services/commerce",
    cta: { label: "자세히 보기", href: "/products/commerce" },
  },
  {
    slug: "gg-copilot",
    name: "GG Copilot",
    status: "labs",
    statusLabel: "운영 중지",
    category: "Labs / Concept",
    tagline: "경기도 공공데이터 기반 창업·사업화 AI 데이터허브",
    description:
      "흩어진 경기도 공공데이터와 지원사업 정보를 모아 신청 가능성, 추천 근거, 실행 보고서를 보여 주던 공개 데모입니다.",
  },
  {
    slug: "markettwin-korea",
    name: "MarketTwin Korea",
    status: "labs",
    statusLabel: "운영 중지",
    category: "Labs / Concept",
    tagline: "가상의 한국 소비자로 보는 시장 반응",
    description:
      "상품과 서비스 구상을 가상의 소비자에게 시험해 구매 의향, 구매를 막는 요인, 상세페이지 개선안을 정리하던 시험 서비스입니다.",
  },
  {
    slug: "modelium",
    name: "Modelium Smartstore",
    status: "brand",
    statusLabel: "브랜드",
    category: "Labs / Concept",
    tagline: "다크판타지 3D 캐릭터 브랜드",
    description:
      "4단계 출시 기준과 제작 현황, 검수 기준을 한곳에서 관리하는 실험 단계의 캐릭터 브랜드입니다.",
  },
];

export const productGroups: {
  category: Product["category"];
  title: string;
  description: string;
}[] = [
  {
    category: "운영 중",
    title: "지금 신청할 수 있는 서비스",
    description: "지금 의뢰하거나 신청할 수 있는 서비스입니다.",
  },
  {
    category: "베타 / 개발 중",
    title: "베타 서비스",
    description:
      "플로머스의 주력 서비스 두 가지입니다. 베타 신청을 받고 있으며 도입 일정과 범위를 함께 정합니다.",
  },
  {
    category: "Labs / Concept",
    title: "실험 프로젝트",
    description:
      "자체 검증 중이거나 운영을 중지한 프로젝트입니다. 정식 서비스로 낼지는 내부 검증을 마친 뒤 결정합니다.",
  },
];

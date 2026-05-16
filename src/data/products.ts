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
    slug: "legal-quote",
    name: "등기견적",
    status: "live",
    statusLabel: "운영 중",
    category: "운영 중",
    tagline: "부동산·법인 등기 견적을 직접 비교하는 베타 플랫폼",
    description:
      "사용자가 견적을 요청하고 승인된 답변그룹이 항목별 견적을 제출합니다. 플로머스는 임의로 답변그룹을 배정하지 않고 사용자가 직접 비교·선택합니다.",
    externalHref: "https://legal-quote.plomus.com",
    cta: {
      label: "legal-quote.plomus.com 열기",
      href: "https://legal-quote.plomus.com",
      external: true,
    },
  },
  {
    slug: "decisioning",
    name: "AI 발주·제안 자동화",
    status: "beta",
    statusLabel: "베타",
    category: "베타 / 개발 중",
    tagline: "공급자측 SI·에이전시를 위한 B2B SaaS",
    description:
      "자연어 요구를 구조화하여 요구분석·기능명세·견적·제안서 초안·리스크를 한 흐름에서 생성합니다.",
    href: "/services/decisioning",
    cta: { label: "서비스 자세히 보기", href: "/services/decisioning" },
  },
  {
    slug: "commerce",
    name: "모바일 커머스 운영 플랫폼",
    status: "beta",
    statusLabel: "베타",
    category: "베타 / 개발 중",
    tagline: "소상공인·중소브랜드의 자체 판매앱 + 운영",
    description:
      "단일 상점 템플릿형 MVP와 관리자 화면 흐름으로 1인 운영이 가능한 모바일 커머스를 제공합니다.",
    href: "/services/commerce",
    cta: { label: "서비스 자세히 보기", href: "/services/commerce" },
  },
  {
    slug: "gg-copilot",
    name: "GG Copilot",
    status: "labs",
    statusLabel: "Labs",
    category: "Labs / Concept",
    tagline: "경기도 공공데이터 기반 창업·사업화 AI 데이터허브",
    description:
      "분산된 경기도 공공데이터와 지원사업 정보를 사업 관점으로 해석해 신청 가능성·추천 근거·실행 리포트를 제공합니다.",
  },
  {
    slug: "markettwin-korea",
    name: "MarketTwin Korea",
    status: "labs",
    statusLabel: "Labs",
    category: "Labs / Concept",
    tagline: "한국 합성 페르소나 기반 시장 반응 시뮬레이션",
    description:
      "상품·앱·서비스 콘셉트를 합성 소비자 패널에 테스트하고 구매의향·구매장벽·상세페이지 개선안을 산출합니다.",
  },
  {
    slug: "modelium",
    name: "Modelium Smartstore",
    status: "brand",
    statusLabel: "Brand",
    category: "Labs / Concept",
    tagline: "다크판타지 3D 캐릭터 브랜드",
    description:
      "출시 게이트 G1~G4와 자산 트래커, 검수 기준을 단일 출처로 관리하는 사이드 IP 라인입니다.",
  },
];

export const productGroups: { category: Product["category"]; description: string }[] = [
  {
    category: "운영 중",
    description: "오늘 의뢰·신청이 가능한 라이브 서비스입니다.",
  },
  {
    category: "베타 / 개발 중",
    description:
      "두 축의 메인 사업 라인. 베타 신청을 받고 있으며 도입 일정과 범위를 조율합니다.",
  },
  {
    category: "Labs / Concept",
    description:
      "워크스페이스에서 자체 검증 중인 사이드 라인입니다. 단독 상품화 여부는 게이트 통과 후 결정합니다.",
  },
];

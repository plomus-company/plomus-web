export type Service = {
  slug: "decisioning" | "commerce";
  trackLabel: string;
  badge: string;
  badgeTone: "warning" | "info" | "success";
  title: string;
  tagline: string;
  oneLiner: string;
  audience: string;
  outcomes: string[];
  flow: { step: string; detail: string }[];
  features: { title: string; detail: string }[];
  demoHref?: string;
};

export const services: Service[] = [
  {
    slug: "decisioning",
    trackLabel: "견적·제안 단계",
    badge: "베타 신청 접수 중",
    badgeTone: "warning",
    title: "AI 발주·제안 자동화",
    tagline:
      "흩어진 요구를 견적 가능한 범위와 제안 초안으로 바꿔 영업·제안 시간을 줄입니다.",
    oneLiner:
      "SI 기업·웹앱 개발사·디지털 에이전시가 견적과 제안서를 더 빨리 준비하도록 돕는 서비스입니다.",
    audience:
      "SI 기업·웹앱 개발사·디지털 에이전시, 그리고 개발을 맡기려는 중소기업·소상공인",
    outcomes: [
      "상담 메모에서 빠진 기능과 위험을 먼저 찾습니다",
      "요구 분석, 기능 목록, 일정, 견적 초안을 한 번에 만듭니다",
      "고객에게 설명할 제안서 초안과 단가 근거를 함께 정리합니다",
    ],
    flow: [
      { step: "01", detail: "자연어 요구 입력" },
      { step: "02", detail: "요청 유형 분류" },
      { step: "03", detail: "기능 구조화" },
      { step: "04", detail: "일정·견적 산출" },
      { step: "05", detail: "제안서 초안" },
      { step: "06", detail: "위험 확인" },
    ],
    features: [
      {
        title: "샘플 10건 비교 데모",
        detail:
          "준비된 요청 10건을 골라 결과가 어떻게 달라지는지 비교해 볼 수 있습니다.",
      },
      {
        title: "견적 담당자의 업무 순서 그대로",
        detail:
          "견적과 제안서를 만드는 순서대로 단계가 나뉘어 있어 익숙하게 쓸 수 있습니다.",
      },
      {
        title: "초안임을 분명히 표시",
        detail:
          "자동으로 만든 결과에는 모두 \"초안\"이라고 표시합니다. 최종 검토는 담당자가 합니다.",
      },
    ],
    demoHref: "/demos/ai-mvp",
  },
  {
    slug: "commerce",
    trackLabel: "판매·운영 단계",
    badge: "베타 신청 접수 중",
    badgeTone: "warning",
    title: "모바일 커머스 운영 플랫폼",
    tagline:
      "상품·주문·고객·재구매 운영을 한곳에 모아 자체 판매 채널을 시작하게 돕습니다.",
    oneLiner:
      "외부 마켓에만 기대지 않고, 고객 정보를 직접 관리하며 혼자서도 운영할 수 있는 모바일 쇼핑몰입니다.",
    audience: "지역 매장, 자사몰 브랜드, 단골 재구매가 많은 사업자",
    outcomes: [
      "구축비, 월 구독, 운영 지원, 제휴를 묶어 단계별로 도입합니다",
      "회원·등급·재구매·쿠폰·알림·고객 응대를 한곳에서 관리합니다",
      "도입 범위와 일정을 일반 외주 견적보다 빠르게 정합니다",
    ],
    flow: [
      { step: "01", detail: "상점 세팅" },
      { step: "02", detail: "상품 등록" },
      { step: "03", detail: "주문·결제" },
      { step: "04", detail: "고객·등급" },
      { step: "05", detail: "공지·프로모션" },
      { step: "06", detail: "고객 응대·재구매" },
    ],
    features: [
      {
        title: "상점 하나에 맞춘 템플릿",
        detail:
          "혼자 운영하는 사업자도 바로 시작할 수 있도록 기본 화면을 미리 갖췄습니다.",
      },
      {
        title: "관리자 화면 데모",
        detail:
          "예시 브랜드 3곳으로 상점·상품·주문·고객·공지 관리 화면을 미리 볼 수 있습니다.",
      },
      {
        title: "고객 정보를 직접 관리",
        detail:
          "회원, 구매, 상담 기록을 외부 마켓이 아닌 내 상점에 쌓습니다.",
      },
    ],
    demoHref: "/demos/commerce-admin",
  },
];

export function getService(slug: Service["slug"]) {
  return services.find((s) => s.slug === slug);
}

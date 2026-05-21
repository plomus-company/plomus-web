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
    trackLabel: "트랙 A · 의사결정 단계",
    badge: "베타 신청 접수 중",
    badgeTone: "warning",
    title: "AI 발주·제안 자동화",
    tagline:
      "흩어진 요구를 견적 가능한 범위와 제안 초안으로 바꿔 영업·제안 시간을 줄입니다.",
    oneLiner:
      "SI 기업·웹앱 개발사·디지털 에이전시의 영업·제안 생산성을 위한 B2B SaaS.",
    audience:
      "발주자(중소기업·소상공인)와 공급자(SI 기업·웹앱 개발사·디지털 에이전시)",
    outcomes: [
      "상담 메모에서 누락 기능과 리스크를 먼저 드러냄",
      "요구분석·기능명세·일정·견적 초안을 한 흐름에서 생성",
      "고객에게 설명 가능한 제안서 초안과 단가 근거를 함께 정리",
    ],
    flow: [
      { step: "01", detail: "자연어 요구 입력" },
      { step: "02", detail: "유형 분류" },
      { step: "03", detail: "기능 구조화" },
      { step: "04", detail: "일정/견적 산출" },
      { step: "05", detail: "제안서 초안" },
      { step: "06", detail: "리스크 탐지" },
    ],
    features: [
      {
        title: "샘플 10건 비교 데모",
        detail:
          "동일한 자연어 요청을 10건의 표본 시나리오로 비교해 결과 차이를 확인할 수 있습니다.",
      },
      {
        title: "공급자측 워크플로우",
        detail:
          "SI 영업이 견적·제안서를 만드는 흐름을 그대로 따라가도록 단계가 분리되어 있습니다.",
      },
      {
        title: "초안 고지",
        detail:
          "모든 자동 생성 결과물은 \"초안\"으로 표기되어 검토 책임 경계가 명확합니다.",
      },
    ],
    demoHref: "/demos/ai-mvp",
  },
  {
    slug: "commerce",
    trackLabel: "트랙 B · 운영 단계",
    badge: "베타 신청 접수 중",
    badgeTone: "warning",
    title: "모바일 커머스 운영 플랫폼",
    tagline:
      "상품·주문·고객·재구매 운영을 한곳에 모아 자체 판매 채널을 시작하게 돕습니다.",
    oneLiner:
      "외부 마켓플레이스 의존을 줄이고 고객 데이터를 직접 보유하는 1인 운영 가능 커머스.",
    audience: "지역 매장·D2C·모바일 재구매형 사업자",
    outcomes: [
      "구축비 + 월 구독 + 운영지원 + 제휴를 묶은 단계형 도입",
      "회원·등급·재구매·알림·쿠폰·CS까지 반복 운영 기능 통합",
      "전통 외주 견적 프로세스보다 빠른 도입 범위·일정 합의",
    ],
    flow: [
      { step: "01", detail: "상점 세팅" },
      { step: "02", detail: "상품 등록" },
      { step: "03", detail: "주문/결제" },
      { step: "04", detail: "고객·등급" },
      { step: "05", detail: "공지/프로모션" },
      { step: "06", detail: "CS·재구매" },
    ],
    features: [
      {
        title: "단일 상점 템플릿형 MVP",
        detail:
          "1인 사업자가 곧바로 운영을 시작할 수 있도록 템플릿 기반으로 구성됩니다.",
      },
      {
        title: "관리자 화면 흐름 데모",
        detail:
          "브랜드 3건 표본으로 상점·상품·주문·고객·공지 운영 흐름을 미리 확인할 수 있습니다.",
      },
      {
        title: "고객 데이터 직접 보유",
        detail:
          "외부 마켓플레이스에 종속되지 않고 회원·구매·CS 데이터를 자기 자산으로 유지합니다.",
      },
    ],
    demoHref: "/demos/commerce-admin",
  },
];

export function getService(slug: Service["slug"]) {
  return services.find((s) => s.slug === slug);
}

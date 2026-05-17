export type DemoStat = { label: string; value: string };

export type Demo = {
  slug: "ai-mvp" | "commerce-admin" | "ops-board" | "startup-hub";
  href: string;
  eyebrow: string;
  title: string;
  description: string;
  status: string;
  audience: string;
  scope: string[];
  stats: DemoStat[];
  source: string;
  contactTopic: string;
};

export const demos: Demo[] = [
  {
    slug: "ai-mvp",
    href: "/demos/ai-mvp",
    eyebrow: "트랙 A · AI 발주·제안 자동화",
    title: "자연어 요구에서 제안서 초안까지 (내부 데모)",
    description:
      "`plomus-ai-kstartup` MVP를 웹에서 설명 가능한 형태로 정리한 내부 검증용 데모입니다. 실제 모델·연동 없이 샘플 10건을 기준으로 결과 구조 차이를 비교합니다.",
    status: "지원사업 평가자·베타 검토자용 (검색 비노출)",
    audience: "SI 기업·웹앱 개발사·디지털 에이전시 의사결정자",
    scope: [
      "비정형 요구를 유형 분류 → 기능 구조 → 일정/견적 → 제안서 초안 → 리스크로 6단계 분해",
      "샘플 10건 반복 비교를 통해 결과 구조의 안정성 검증",
      "모든 자동 생성 결과물은 '초안' 고지로 검토 책임 경계 명시",
    ],
    stats: [
      { label: "핵심 질문", value: "비정형 요구를 설명 가능한 초안으로 바꿀 수 있는가" },
      { label: "데모 범위", value: "입력 → 분류 → 구조화 → 견적/일정 → 제안서 → 리스크" },
      { label: "검증 기준", value: "샘플 10건 반복 비교 가능" },
    ],
    source: "plomus-ai-kstartup · /ai-mvp-demo (starter 흡수 예정)",
    contactTopic: "decisioning-beta",
  },
  {
    slug: "commerce-admin",
    href: "/demos/commerce-admin",
    eyebrow: "트랙 B · 모바일 커머스 운영",
    title: "모바일 커머스 관리자 흐름 데모",
    description:
      "`plomus-kstartup` 커머스 MVP의 관리자 화면을 브랜드 3건 표본으로 정리한 내부 데모입니다. 상점·상품·주문·고객·공지 운영 흐름을 라이브 백엔드 없이 보여줍니다.",
    status: "베타 신청자·평가자용 (검색 비노출)",
    audience: "지역 매장·D2C·모바일 재구매형 사업자",
    scope: [
      "단일 상점 템플릿형 MVP — 1인 사업자가 곧바로 운영 시작 가능한 구조",
      "회원·등급·재구매·알림·쿠폰·CS까지 운영 기능 일체",
      "외부 마켓플레이스 의존도를 낮추고 회원·구매·CS 데이터를 자기 자산화",
    ],
    stats: [
      { label: "표본 브랜드", value: "3건 (재구매형 / 시즌형 / 지역 매장)" },
      { label: "관리자 메뉴", value: "상점 / 상품 / 주문 / 고객 / 공지" },
      { label: "도입 흐름", value: "구축비 + 월 구독 + 운영지원 + 제휴 묶음형" },
    ],
    source: "plomus-kstartup · /commerce-admin-demo (starter 흡수 예정)",
    contactTopic: "commerce-beta",
  },
  {
    slug: "ops-board",
    href: "/demos/ops-board",
    eyebrow: "모두의창업 · 운영 보드",
    title: "소상공인 운영 보드 데모",
    description:
      "`modoo-startup` 운영 보드 MVP를 정리한 내부 데모입니다. 일/주/월 단위로 매출·재고·CS·프로모션 상태를 한 화면에 모아 1인 운영자가 의사결정 시점을 놓치지 않도록 합니다.",
    status: "지원사업 평가자용 (검색 비노출)",
    audience: "소상공인·1인 매장 운영자",
    scope: [
      "매출/재고/CS/프로모션을 단일 보드에서 추적",
      "일·주·월 토글로 시점 변경 시 동일 KPI 재계산",
      "이상치 항목에 한해서만 알림 — 1인 운영자의 인지 부담 최소화",
    ],
    stats: [
      { label: "보드 영역", value: "매출 / 재고 / CS / 프로모션" },
      { label: "시점", value: "일 / 주 / 월" },
      { label: "알림 원칙", value: "이상치만 — 무알림이 정상 상태" },
    ],
    source: "modoo-startup · /ops-board-demo (starter 흡수 예정)",
    contactTopic: "partnership",
  },
  {
    slug: "startup-hub",
    href: "/demos/startup-hub",
    eyebrow: "지원사업 데모 허브",
    title: "지원사업 평가자용 데모 허브",
    description:
      "지원사업 평가·심사 컨텍스트에서 회사 라인업 전체를 한 화면에서 점검할 수 있도록 모은 인덱스입니다. 트랙 A/B와 모두의창업 데모 3건을 같은 흐름으로 비교할 수 있습니다.",
    status: "평가자·심사위원 전용 (검색 비노출)",
    audience: "지원사업 평가자·심사위원·내부 리뷰어",
    scope: [
      "트랙 A · AI 발주·제안 자동화 데모 진입",
      "트랙 B · 모바일 커머스 관리자 데모 진입",
      "모두의창업 · 운영 보드 데모 진입",
    ],
    stats: [
      { label: "포함 데모", value: "3건 (AI MVP / 커머스 관리자 / 운영 보드)" },
      { label: "검색 노출", value: "차단 (noindex, nofollow)" },
      { label: "운영 정책", value: "평가자에게 1회용 URL로 안내" },
    ],
    source: "plomus-nextjs-starter · /startup-mvp-demos (흡수 예정)",
    contactTopic: "partnership",
  },
];

export function getDemo(slug: Demo["slug"]) {
  return demos.find((d) => d.slug === slug);
}

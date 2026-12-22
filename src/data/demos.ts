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
  contactTopic: string;
};

export const demos: Demo[] = [
  {
    slug: "ai-mvp",
    href: "/demos/ai-mvp",
    eyebrow: "AI 발주·제안 자동화",
    title: "운영 메시지를 분류하고 초안을 만드는 AI 데모",
    description:
      "정리되지 않은 메시지를 AI가 분류하고, 답변 초안과 확인할 일을 정리하는 과정을 예시 10건으로 보여줍니다.",
    status: "베타 검토자와 지원사업 평가자용",
    audience: "SI 기업·웹앱 개발사·디지털 에이전시",
    scope: [
      "입력, 분류, 문의 응답, 정산 확인, 상품·요약·위험 정리의 5단계로 나누어 처리합니다",
      "예시 10건을 같은 구조로 비교해 결과가 흔들리지 않는지 확인합니다",
      "자동으로 만든 결과는 모두 초안이며, 사람이 확인한 뒤 사용합니다",
    ],
    stats: [
      { label: "처리 순서", value: "입력 → 분류 → 응답 → 정산 → 정리" },
      { label: "예시", value: "문의·정산·상품 이슈 10건" },
      { label: "결과물", value: "검토용 초안" },
    ],
    contactTopic: "decisioning-beta",
  },
  {
    slug: "commerce-admin",
    href: "/demos/commerce-admin",
    eyebrow: "모바일 커머스 운영 플랫폼",
    title: "모바일 커머스 관리자 흐름 데모",
    description:
      "예시 브랜드 3곳으로 상점·상품·주문·고객·공지를 관리하는 화면을 미리 볼 수 있습니다.",
    status: "베타 신청자와 평가자용",
    audience: "지역 매장, 자사몰 브랜드, 단골 재구매가 많은 사업자",
    scope: [
      "상점 하나에 맞춘 템플릿으로 혼자 운영하는 사업자도 바로 시작할 수 있는 구조입니다",
      "상점 설정부터 상품, 주문, 문의, 공지까지 한 흐름으로 이어집니다",
      "회원·구매·상담 기록을 외부 마켓이 아닌 내 상점에 쌓는 것이 목표입니다",
    ],
    stats: [
      { label: "예시 브랜드", value: "식품·생활용품·지역 기반 3곳" },
      { label: "관리자 메뉴", value: "상점·상품·주문·고객·공지" },
      { label: "도입 방식", value: "구축비 + 월 구독 + 운영 지원 + 제휴" },
    ],
    contactTopic: "commerce-beta",
  },
  {
    slug: "ops-board",
    href: "/demos/ops-board",
    eyebrow: "소상공인 운영 도구",
    title: "소상공인 운영 보드 데모",
    description:
      "여러 판매 채널의 주문·문의·정산·상품 이슈를 한 화면에 모아, 하루 일과를 놓치지 않게 돕는 데모입니다.",
    status: "지원사업 평가자용",
    audience: "여러 채널에서 판매하는 소상공인·1인 사업자",
    scope: [
      "주문, 문의, 정산, 상품 이슈를 한 보드에서 확인합니다",
      "답이 늦어질 수 있는 문의와 끝나지 않은 정산을 먼저 보여줍니다",
      "하루를 마감할 때 처리한 일과 남은 일을 기록합니다",
    ],
    stats: [
      { label: "보드 영역", value: "주문·문의·정산·상품 이슈" },
      { label: "진행 순서", value: "홈 → 주문 → 문의 → 정산 → 마감" },
      { label: "예시", value: "소상공인 사례" },
    ],
    contactTopic: "partnership",
  },
  {
    slug: "startup-hub",
    href: "/demos/startup-hub",
    eyebrow: "지원사업",
    title: "지원사업 평가자용 데모 허브",
    description: "지원사업 평가와 심사에 필요한 데모 3건을 한곳에서 열어 볼 수 있습니다.",
    status: "내부 검토용",
    audience: "지원사업 평가자·심사위원",
    scope: [
      "AI 발주·제안 자동화 데모",
      "모바일 커머스 관리자 데모",
      "소상공인 운영 보드 데모",
    ],
    stats: [
      { label: "포함 데모", value: "3건" },
      { label: "검색 노출", value: "차단" },
      { label: "안내 방법", value: "평가자에게 1회용 주소로 안내" },
    ],
    contactTopic: "partnership",
  },
];

export function getDemo(slug: Demo["slug"]) {
  return demos.find((d) => d.slug === slug);
}

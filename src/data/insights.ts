export type Insight = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  href: string;
};

export const insights: Insight[] = [
  {
    slug: "digital-content",
    title: "디지털 콘텐츠 사업 1주차 실험 노트",
    summary:
      "운영 ledger 9건, KPI 9건으로 30일 실험을 어떻게 측정 가능한 형태로 잘게 쪼개는지 정리했습니다.",
    category: "운영",
    publishedAt: "2026-05",
    href: "/insights/digital-content",
  },
  {
    slug: "3d-printing",
    title: "3D 프린팅 출력처 활용 플레이북",
    summary:
      "메이크올·3D상상포털·GBSA·마포 3D-FAB·인천TP를 자산 단계별로 선택하는 의사결정 매트릭스.",
    category: "플레이북",
    publishedAt: "2026-04",
    href: "/insights/3d-printing",
  },
  {
    slug: "si-3d-synergy",
    title: "SI 제안서에 3D 자산을 끼우는 10가지 시나리오",
    summary:
      "RFP → 자산 결정 → 발주 → 검수 → 제안서 통합 → 본 계약까지 6단계 흐름과 비용 회수 모델.",
    category: "플레이북",
    publishedAt: "2026-04",
    href: "/insights/si-3d-synergy",
  },
];

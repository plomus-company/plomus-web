const DEFAULT_URL = "https://www.plomus.com";

function getSiteUrl() {
  const candidate = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!candidate) return DEFAULT_URL;
  try {
    const normalized = candidate.startsWith("http")
      ? candidate
      : `https://${candidate}`;
    return new URL(normalized).toString().replace(/\/$/, "");
  } catch {
    return DEFAULT_URL;
  }
}

function getContactEmail() {
  const candidate =
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    process.env.CONTACT_EMAIL?.trim();
  return candidate || "admin.plomus@gmail.com";
}

export const siteConfig = {
  name: "플로머스",
  englishName: "Plomus",
  legalName: "플로머스",
  representativeName: "윤승범",
  businessRegistrationNumber: "175-06-03244",
  openingDate: "2026-04-21",
  taxOffice: "반포세무서",
  taxStatus: "일반과세자",
  url: getSiteUrl(),
  oneLiner:
    "플로머스는 소상공인·중소사업자가 별도 개발조직 없이도 자기 디지털 채널을 구축하고 운영할 수 있도록 지원하는 회사입니다.",
  shortDescription:
    "개발팀이 없어도 자기 디지털 채널을 가질 수 있게.",
  description:
    "플로머스는 등기견적 비교 베타와 두 축의 디지털 채널 서비스(AI 발주·제안 자동화, 모바일 커머스 운영 플랫폼)를 통해 소상공인과 중소사업자의 디지털 자립을 지원합니다.",
  email: getContactEmail(),
  phone: "010-2168-4565",
  address: "서울특별시 서초구 동광로11길 40, B02호(방배동)",
  responseWindow: "영업일 기준 24시간 이내 1차 회신",
  serviceAreas: ["대한민국"],
  updatedAt: "2026-05-17",
  businessCategories: [
    {
      type: "도매 및 소매업",
      item: "전자상거래 소매업",
      code: "KSIC G47912",
    },
    {
      type: "정보통신업",
      item: "컴퓨터 시스템 통합 자문 및 구축 서비스업",
      code: "KSIC J62021",
    },
    {
      type: "정보통신업",
      item: "응용 소프트웨어 개발 및 공급업",
      code: "KSIC J58221",
    },
    {
      type: "정보통신업",
      item: "모바일 게임 소프트웨어 개발 및 공급업",
      code: "KSIC J58211",
    },
    {
      type: "협회 및 단체, 수리 및 기타 개인서비스업",
      item: "소프트웨어프리랜서",
      code: "",
    },
  ],
  social: {} as Record<string, string>,
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

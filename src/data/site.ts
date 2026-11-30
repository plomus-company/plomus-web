const DEFAULT_URL = "https://www.plomus.com";

function getSiteUrl() {
  const candidate = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!candidate) return DEFAULT_URL;
  try {
    const normalized = /^[a-z][a-z\d+.-]*:\/\//i.test(candidate)
      ? candidate
      : `https://${candidate}`;
    const url = new URL(normalized);
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      url.username ||
      url.password
    ) {
      return DEFAULT_URL;
    }
    return url.origin;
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

function getFirstEnv(...keys: string[]) {
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) return value;
  }
  return undefined;
}

// Brand accounts linked from /links (src/app/links/page.tsx); used as Organization sameAs.
// The LinkedIn button there is a personal profile, so it is not listed.
export const officialProfiles = [
  "https://x.com/plomus_official",
  "https://www.instagram.com/plomus_official",
  "https://www.threads.com/@plomus_official",
  "https://www.youtube.com/@plomuspick",
  "https://www.youtube.com/@plomusmusic",
  "https://www.tiktok.com/@admin.plomus",
  "https://blog.naver.com/plomuslab",
];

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
    "플로머스는 운영 URL로 검증된 MVP와 AI 발주·제안 자동화, 모바일 커머스 운영 플랫폼을 통해 소상공인과 중소사업자가 문의·견적·판매 채널을 직접 구축하고 운영하도록 돕습니다.",
  keywords: [
    "플로머스",
    "Plomus",
    "등기견적",
    "AI 발주 자동화",
    "제안 자동화",
    "모바일 커머스",
    "소상공인 디지털 채널",
    "웹서비스 MVP",
    "QR 문의 접점",
    "고객 파트너 매칭",
    "공공데이터 AI",
    "실시간 이벤트 레이어",
    "모바일 퍼즐 게임",
    "AI 숏폼 제작",
  ],
  email: getContactEmail(),
  phone: "010-2168-4565",
  address: "서울특별시 서초구 동광로11길 40, B02호(방배동)",
  region: "KR-11",
  locality: "서울특별시 서초구 방배동",
  responseWindow: "영업일 기준 24시간 이내 1차 회신",
  serviceAreas: ["대한민국"],
  updatedAt: "2026-05-22",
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
  searchVerification: {
    google: getFirstEnv(
      "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION",
      "GOOGLE_SITE_VERIFICATION",
    ),
    bing: getFirstEnv(
      "NEXT_PUBLIC_BING_SITE_VERIFICATION",
      "BING_SITE_VERIFICATION",
    ),
    naver: getFirstEnv(
      "NEXT_PUBLIC_NAVER_SITE_VERIFICATION",
      "NAVER_SITE_VERIFICATION",
    ),
    daumWebmasterTool: getFirstEnv(
      "DAUM_WEBMASTER_TOOL_TOKEN",
      "NEXT_PUBLIC_DAUM_WEBMASTER_TOOL_TOKEN",
    ),
  },
  social: {} as Record<string, string>,
} as const;

export function absoluteUrl(path = "/") {
  return new URL(path, `${siteConfig.url}/`).toString();
}

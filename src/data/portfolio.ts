export type PortfolioService = {
  slug: string;
  name: string;
  sourceProject: string;
  repository: string;
  status: string;
  tone: "success" | "warning" | "info" | "muted" | "accent";
  category: string;
  platform: string;
  url: string;
  displayUrl: string;
  domainKind: string;
  audience: string;
  summary: string;
  outcome: string;
  operatingScope: string[];
  evidence: string[];
  verification: string;
};

export const portfolioVerifiedAt = "2026-05-19";

export const portfolioSelectionCriteria = [
  "형제 프로젝트에 실제 코드와 운영 문서가 남아 있는 서비스",
  "대표 외부 도메인이 2026-05-19 기준 HTTP 200으로 응답",
  "로컬 전용·제출 문서 전용·보존용·중복 배포 주소는 제외",
  "의료·법률 영역은 판단이 아니라 정보 탐색·견적 비교 보조 경계로 표현",
];

export const portfolioServices: PortfolioService[] = [
  {
    slug: "legal-quote",
    name: "등기견적 플랫폼",
    sourceProject: "legal-quote-mvp",
    repository: "plomus-company/legal-quote-mvp",
    status: "운영 중",
    tone: "success",
    category: "LegalTech / 등기 견적 비교",
    platform: "Vercel · Firebase Auth · Google Sheets",
    url: "https://legal-quote.plomus.com",
    displayUrl: "legal-quote.plomus.com",
    domainKind: "Cloudflare DNS → Vercel 운영 도메인",
    audience: "부동산·법인 등기 견적을 비교하려는 의뢰자와 답변그룹",
    summary:
      "의뢰자가 등기 견적을 요청하고 승인된 답변그룹이 항목별 견적을 제출해 상담 요청까지 이어지는 외부 베타 플랫폼입니다.",
    outcome:
      "견적 요청, 답변그룹 신청, 견적 제출, 상담 요청, canonical/sitemap까지 production 도메인 기준으로 운영합니다.",
    operatingScope: [
      "의뢰자 견적 요청 플로우",
      "답변그룹 신청·승인 경계",
      "Google Sheets 기반 운영 원장",
    ],
    evidence: [
      "운영 도메인과 Firebase 승인 도메인을 문서화",
      "견적 요청·답변그룹 신청·SEO 경로 회귀 테스트 보유",
      "2026-05-19 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: 등기견적 플랫폼",
  },
  {
    slug: "plomus-mvp-starter",
    name: "Plomus MVP Starter",
    sourceProject: "plomus-mvp-starter",
    repository: "plomus-company/plomus-mvp-starter",
    status: "운영 템플릿",
    tone: "info",
    category: "MVP Starter / 운영 자동화",
    platform: "Vercel · Next.js · Firebase · DB Provider",
    url: "https://mvp.plomus.com",
    displayUrl: "mvp.plomus.com",
    domainKind: "Vercel 운영 커스텀 도메인",
    audience: "문의·제휴·견적 접수형 웹서비스를 빠르게 검증해야 하는 1인/소형 팀",
    summary:
      "문의, 제휴 신청, SI 견적 요청, 관리자 운영 지표를 한 앱에 묶은 최소 운영비 웹서비스 기준선입니다.",
    outcome:
      "공개 폼, 관리자 3-inbox, 운영비·처리시간 가드레일을 production URL 기준으로 검증하도록 구성했습니다.",
    operatingScope: [
      "문의·견적·제휴 접수",
      "관리자 3-inbox 상태 관리",
      "운영비·일일 처리시간 가드레일",
    ],
    evidence: [
      "README와 운영 런북에서 대표 도메인 기준을 고정",
      "문의·견적·제휴·관리자 지표 흐름을 운영 URL 기준으로 검증",
      "2026-05-19 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: plomus | 최소 운영비 웹서비스 MVP",
  },
  {
    slug: "markettwin-korea",
    name: "MarketTwin Korea",
    sourceProject: "markettwin-korea",
    repository: "plomus-company/markettwin-korea",
    status: "파일럿 공개",
    tone: "warning",
    category: "합성 시장조사 / 공개 미리보기",
    platform: "Vercel · Firebase Auth · Next.js · FastAPI",
    url: "https://markettwin-korea.plomus.com",
    displayUrl: "markettwin-korea.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "광고비를 쓰기 전 상품 메시지와 상세페이지 가설을 좁히려는 셀러",
    summary:
      "상품 URL을 기준으로 합성 소비자 패널 반응, 구매 장벽, 상세페이지 개선안, 광고 카피 가설을 정리하는 파일럿 서비스입니다.",
    outcome:
      "공개 미리보기, 리드 수집, 관리자 운영 화면, Google 로그인 기반 파일럿 흐름을 외부 도메인에서 제공합니다.",
    operatingScope: [
      "공개 미리보기",
      "리드·데이터셋·실험 운영 관리자",
      "Firebase 로그인 기반 파일럿 운영",
    ],
    evidence: [
      "커스텀 도메인을 권장 정식 URL로 문서화",
      "Vercel·Firebase 공개 alias 운영 상태 기록",
      "2026-05-19 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: MarketTwin Korea",
  },
  {
    slug: "hira-data-hub",
    name: "HIRA Data Hub",
    sourceProject: "hira-data-hub",
    repository: "plomus-company/hira-data-hub",
    status: "공개 데모",
    tone: "info",
    category: "Healthcare Data API Hub",
    platform: "Vercel · Next.js API · SQLite/libSQL contract",
    url: "https://hira-data-hub.plomus.com",
    displayUrl: "hira-data-hub.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "심평원 공공데이터 기반 탐색·연계 서비스를 검토하는 기획자와 개발자",
    summary:
      "심평원 공공데이터를 단일 허브로 묶고 의료기관, 지역격차, 비용평가, 약품안전 API 응답 형식을 제공하는 공개 데모입니다.",
    outcome:
      "데이터 출처, 기준일, 주의사항, trace ID를 함께 제공해 다운스트림 PoC가 같은 응답 경계를 재사용할 수 있습니다.",
    operatingScope: [
      "5개 API 표준 응답 형식",
      "추적 ID·재현 화면",
      "의료 판단이 아닌 정보 탐색 보조 경계",
    ],
    evidence: [
      "운영 URL과 화면 캡처 기준 문서화",
      "trace ID·기준일·주의사항을 포함한 공개 데모 응답 경계",
      "2026-05-19 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: HIRA Data Hub",
  },
];

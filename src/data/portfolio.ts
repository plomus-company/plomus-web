export type PortfolioService = {
  slug: string;
  name: string;
  status: string;
  /** The public service is no longer reachable; keep the record but do not link to it. */
  closed?: boolean;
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

export const portfolioVerifiedAt = "2026-12-31";

export const portfolioSelectionCriteria = [
  "코드와 운영 문서가 남아 있어 다시 확인할 수 있는 서비스만 싣습니다",
  "공개 중인 서비스는 접속을 직접 확인하고, 끝난 서비스는 기록으로만 남깁니다",
  "내부 시험용이나 중복된 주소는 넣지 않습니다",
  "의료·법률 분야는 판단이 아니라 정보 탐색과 비교를 돕는 범위로만 만듭니다",
];

export const portfolioServices: PortfolioService[] = [
  {
    slug: "legal-quote",
    name: "등기견적 플랫폼",
    status: "사업 종료",
    closed: true,
    tone: "muted",
    category: "등기 견적 비교",
    platform: "Vercel · Firebase Auth · Google Sheets",
    url: "https://legal-quote.plomus.com",
    displayUrl: "legal-quote.plomus.com",
    domainKind: "Cloudflare DNS → Vercel 운영 도메인 (서비스 중지)",
    audience: "부동산·법인 등기 견적을 비교하려는 의뢰자와 답변그룹",
    summary: "등기 견적을 요청하면 승인된 답변그룹이 항목별 견적을 보내고 상담까지 이어 주던 서비스입니다.",
    outcome: "2026-12-15 사업 종료 결정에 따라 신규 접수·운영을 중지하고 설계·코드 기록을 보존합니다.",
    operatingScope: [
      "의뢰자 견적 요청 플로우 (종료)",
      "답변그룹 신청·승인 경계 (종료)",
      "Google Sheets 기반 운영 기록 (종료)",
    ],
    evidence: [
      "2026-12-15 사업 종료 확정 및 공개 서비스 중지 반영",
      "견적 요청·답변그룹 신청·SEO 경로 회귀 테스트 기록 보존",
    ],
    verification: "2026-12-15 사업 종료",
  },
  {
    slug: "linkstand",
    name: "플로머스 링크스탠드",
    status: "사업 종료",
    closed: true,
    tone: "muted",
    category: "매장 QR 문의",
    platform: "Vercel · Next.js · Firebase Auth · Postgres",
    url: "https://linkstand.plomus.com",
    displayUrl: "linkstand.plomus.com",
    domainKind: "Vercel 운영 CNAME (서비스 중지)",
    audience: "매장·공방·팝업스토어·1인샵 운영자",
    summary: "매장 QR 한 장으로 예약·문의·주문·견적 요청을 한곳에 모으던 서비스입니다.",
    outcome:
      "2026-12-13 사업 종료 결정에 따라 신규 접수·데모 운영을 중지하고 설계·코드 기록을 보존합니다.",
    operatingScope: [
      "고객 모바일 매장 페이지·문의 폼 (종료)",
      "관리자 대시보드·문의 5단계 상태 관리 (종료)",
      "업체 QR 발급·누적 스캔 통계 (종료)",
    ],
    evidence: [
      "2026-12-13 사업 종료 확정 및 공개 서비스 중지 반영",
      "샘플 매장(/s/demo-cafe) 및 관리자 ALLOWLIST 인증 경계 기록 보존",
    ],
    verification: "2026-12-13 사업 종료",
  },
  {
    slug: "matching",
    name: "Plomus Matching",
    status: "사업 종료",
    closed: true,
    tone: "muted",
    category: "고객·파트너 연결",
    platform: "Vercel · Next.js · Neon Postgres · Firebase Auth · Resend · Vercel Cron",
    url: "https://matching.plomus.com",
    displayUrl: "matching.plomus.com",
    domainKind: "Vercel 운영 CNAME (서비스 중지)",
    audience: "QR/링크로 들어온 견적·문의·예약 요청을 처리하는 운영자와 파트너 업체",
    summary: "고객 요청을 검토한 뒤 알맞은 파트너 업체 후보를 골라 연결하던 서비스입니다.",
    outcome: "2026-12-15 사업 종료 결정에 따라 신규 접수·운영을 중지하고 설계·코드 기록을 보존합니다.",
    operatingScope: [
      "사이트 미니페이지·고객 문의 폼 (종료)",
      "운영자 검토·후보 채점·배정 흐름 (종료)",
      "파트너 포털·magic link 인증·5종 cron (종료)",
    ],
    evidence: [
      "2026-12-15 사업 종료 확정 및 공개 서비스 중지 반영",
      "honeypot·키워드 스팸·IP 해시 Rate Limit 가드 설계 기록 보존",
    ],
    verification: "2026-12-15 사업 종료",
  },
  {
    slug: "plomus-mvp-starter",
    name: "Plomus MVP Starter",
    status: "운영 템플릿",
    tone: "info",
    category: "문의·견적 접수 웹서비스",
    platform: "Vercel · Next.js · Firebase · DB Provider",
    url: "https://mvp.plomus.com",
    displayUrl: "mvp.plomus.com",
    domainKind: "Vercel 운영 커스텀 도메인",
    audience: "문의·제휴·견적을 받는 웹서비스를 빨리 시험해 보려는 1인 사업자와 소규모 팀",
    summary:
      "문의, 제휴 신청, 견적 요청 접수와 관리자 화면을 한 앱에 묶은 기본 템플릿입니다. 적은 운영비로 시작할 수 있게 만들었습니다.",
    outcome: "접수 화면, 관리자 접수함 3종, 운영비와 처리 시간 기준을 공개 주소에서 확인할 수 있게 구성했습니다.",
    operatingScope: [
      "문의·견적·제휴 접수",
      "관리자 접수함 3종의 상태 관리",
      "운영비와 하루 처리 시간 기준",
    ],
    evidence: [
      "운영 문서에 대표 주소를 기준으로 기록",
      "문의·견적·제휴·관리자 화면을 공개 주소에서 확인",
      "2026-12-17 대표 주소 접속 확인",
    ],
    verification: "2026-12-31 접속 정상",
  },
  {
    slug: "markettwin-korea",
    name: "MarketTwin Korea",
    status: "운영 중지",
    closed: true,
    tone: "muted",
    category: "상품 반응 예측",
    platform: "Vercel · Firebase Auth · Next.js · FastAPI",
    url: "https://markettwin-korea.plomus.com",
    displayUrl: "markettwin-korea.plomus.com",
    domainKind: "Vercel 운영 CNAME (서비스 중지)",
    audience: "광고비를 쓰기 전 상품 메시지와 상세페이지 가설을 좁히려는 셀러",
    summary: "상품 페이지를 보고 가상 소비자의 반응과 구매를 막는 요인, 개선안을 정리하던 시험 서비스입니다.",
    outcome:
      "공개 미리보기, 리드 수집, 관리자 운영 화면, Google 로그인 기반 파일럿 흐름을 외부 도메인에서 제공했으며, 2026-12-17부터 운영을 중지하고 기록을 보존합니다.",
    operatingScope: [
      "공개 미리보기 (중지)",
      "리드·데이터셋·실험 운영 관리자 (중지)",
      "Firebase 로그인 기반 파일럿 운영 (중지)",
    ],
    evidence: [
      "커스텀 도메인을 권장 정식 URL로 문서화",
      "Vercel·Firebase 공개 alias 운영 상태 기록",
      "2026-12-17 공개 서비스 운영 중지 반영",
    ],
    verification: "2026-12-17 운영 중지",
  },
  {
    slug: "gg-copilot",
    name: "GG Copilot",
    status: "운영 중지",
    closed: true,
    tone: "muted",
    category: "경기도 창업 지원 정보",
    platform: "Vercel · Next.js · 결정론적 AI · Playwright",
    url: "https://gg-copilot.plomus.com",
    displayUrl: "gg-copilot.plomus.com",
    domainKind: "Vercel 운영 CNAME (서비스 중지)",
    audience: "경기도 창업·사업화 지원사업을 탐색·신청하려는 예비창업자·소상공인·중소기업",
    summary: "경기도 공공데이터 27종을 묶어 지원사업 탐색부터 사업계획서 초안까지 돕던 서비스입니다.",
    outcome:
      "사업상황 입력에서 GG Evidence Envelope 응답·실행 리포트·캡처 자동화까지 production 도메인에서 시연 흐름을 운영했으며, 2026-12-17부터 운영을 중지하고 기록을 보존합니다.",
    operatingScope: [
      "사업상황 입력·기업 프로필 구조화 (중지)",
      "27종 공공데이터 통합·시군구×업종 매칭 (중지)",
      "GG Evidence Envelope 응답·실행 리포트 생성 (중지)",
    ],
    evidence: [
      "서비스 주소와 데이터 기준일(2026-05-15)을 함께 문서화",
      "API 회귀 320+·audit-all 9단계 자동화 보유",
      "2026-12-17 공개 서비스 운영 중지 반영",
    ],
    verification: "2026-12-17 운영 중지",
  },
  {
    slug: "hira-data-hub",
    name: "HIRA Data Hub",
    closed: true,
    status: "운영 중지",
    tone: "muted",
    category: "의료 공공데이터 조회",
    platform: "Vercel · Next.js API · SQLite/libSQL contract",
    url: "https://hira-data-hub.plomus.com",
    displayUrl: "hira-data-hub.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "건강보험심사평가원 공공데이터를 활용한 서비스를 검토하는 기획자와 개발자",
    summary:
      "건강보험심사평가원 공공데이터를 한곳에 묶어 의료기관, 지역 격차, 비용 평가, 의약품 안전 정보를 같은 형식으로 보여 주던 데모입니다.",
    outcome:
      "데이터 출처, 기준일, 주의사항, 추적 번호를 함께 제공해 다른 서비스에서도 같은 형식으로 이어 쓸 수 있습니다.",
    operatingScope: [
      "조회 기능(API) 5종의 표준 응답 형식",
      "추적 번호와 재현 화면",
      "의료 판단이 아닌 정보 탐색 보조",
    ],
    evidence: [
      "운영 주소와 화면 캡처를 문서로 기록",
      "추적 번호·기준일·주의사항을 응답에 포함",
      "2026-12-17 대표 주소 접속 확인",
    ],
    verification: "2026-12-31 공개 주소 운영 중지 확인",
  },
  {
    slug: "realtime",
    name: "Plomus Realtime",
    status: "공개 데모",
    tone: "info",
    category: "실시간 알림·이벤트 전달",
    platform: "Cloudflare Workers · Durable Objects · Next.js · Firebase Auth",
    url: "https://realtime.plomus.com",
    displayUrl: "realtime.plomus.com",
    domainKind: "Cloudflare 운영 도메인 → Next.js Web/Admin",
    audience: "앱 유통·통신판매·업체 주선·SI 업무에 실시간 알림을 붙이려는 팀",
    summary:
      "여러 사용자의 화면에 알림과 상태 변화를 바로 전달하는 실시간 연결 서비스입니다. 별도 메시지 서버 없이 적은 비용으로 운영하도록 만들었습니다.",
    outcome: "사용자 화면, 관리자 화면, 외부 시스템 연동, 전달 기록 보관까지 공개 주소에서 시연합니다.",
    operatingScope: [
      "방 단위 실시간 전달과 접속 상태 표시",
      "외부 시스템 연동(API·웹훅)",
      "최근 이벤트와 전달 기록 보관",
    ],
    evidence: [
      "사용자 화면과 연결 서버 데모(ws.plomus.com) 공개",
      "단기 인증 토큰, 4단계 권한, 중복 요청 방지 적용",
      "2026-12-17 대표 주소 접속 확인",
    ],
    verification: "2026-12-31 접속 정상",
  },
  {
    slug: "puzzle-universe",
    name: "Puzzle Universe",
    status: "공개 데모",
    tone: "info",
    category: "모바일 퍼즐 게임",
    platform: "Vercel · Next.js · Phaser · Firebase Auth",
    url: "https://puzzle-universe.plomus.com",
    displayUrl: "puzzle-universe.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "휴대폰과 웹에서 매치-3 퍼즐을 즐기는 플레이어와 게임 운영자",
    summary:
      "같은 조각 세 개를 맞추는 매치-3 퍼즐 게임입니다. 플레이 화면과 맵 제작 과정, 이벤트 운영 화면을 함께 갖췄습니다.",
    outcome:
      "휴대폰부터 데스크탑까지 화면 크기에 맞춰 바로 플레이할 수 있습니다. 운영 화면은 Google 로그인으로 들어갑니다.",
    operatingScope: [
      "화면 크기에 맞추는 퍼즐 보드",
      "105단계 맵 제작 과정",
      "캠페인·스타패스 운영 화면",
    ],
    evidence: [
      "플레이 화면과 운영 화면의 주소를 문서로 기록",
      "데스크탑·iPhone·Pixel 화면 캡처로 확인",
      "2026-12-17 대표 주소 접속 확인",
    ],
    verification: "2026-12-31 접속 정상",
  },
  {
    slug: "newunivers-creator-os",
    name: "NewUnivers Creator OS",
    status: "공개 중지",
    closed: true,
    tone: "muted",
    category: "AI 숏폼 드라마 제작",
    platform: "Vercel · Next.js · pnpm monorepo · Postgres",
    url: "https://newunivers-creator-os.plomus.com",
    displayUrl: "newunivers-creator-os.plomus.com",
    domainKind: "도메인 연결 없음",
    audience: "AI로 숏폼 드라마를 만드는 창작자와 데이터셋이 필요한 팀",
    summary: "AI 숏폼 드라마를 만들며 창작자가 고르고 고친 판단을 기록하던 공개 데모입니다.",
    outcome: "스토리 후보를 고르고 편집해 내보낸 뒤 검토하는 과정을 한 흐름으로 보여 주던 공개 데모입니다.",
    operatingScope: [
      "스토리·영상 후보 선택·폐기 + reason code",
      "권리·동의 검증 envelope",
      "PII/UUID 스캔 후 데이터셋 export",
    ],
    evidence: [
      "MVP North Star 단일 흐름과 demo seed 시나리오를 문서화",
      "manifest·rights·quality·audit 패키지 경계 명시",
    ],
    verification: "2026-12-15 공개 중지 확인",
  },
];

export const openPortfolioServices = portfolioServices.filter((service) => !service.closed);
export const closedPortfolioServices = portfolioServices.filter((service) => service.closed);

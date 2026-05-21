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

export const portfolioVerifiedAt = "2026-05-22";

export const portfolioSelectionCriteria = [
  "실제 코드와 운영 문서가 남아 있어 재현 가능한 서비스",
  "대표 외부 도메인이 2026-05-22 기준 HTTP 200으로 응답",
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
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: 등기견적 플랫폼",
  },
  {
    slug: "linkstand",
    name: "플로머스 링크스탠드",
    sourceProject: "plomus-linkstand-mvp",
    repository: "plomus-company/plomus-linkstand-mvp",
    status: "운영 중",
    tone: "success",
    category: "소상공인 QR 문의 접점",
    platform: "Vercel · Next.js · Firebase Auth · Postgres",
    url: "https://linkstand.plomus.com",
    displayUrl: "linkstand.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "매장·공방·팝업스토어·1인샵 운영자",
    summary:
      "매장 QR 한 장으로 예약·문의·주문요청·견적요청을 한곳에 모으고, 운영자는 관리자 화면에서 상담을 5단계 상태로 진행하는 모바일 문의 접점입니다.",
    outcome:
      "랜딩, 매장 미니페이지, 관리자 대시보드, 문의·업체 상세, QR 발급까지 production URL 기준으로 운영합니다.",
    operatingScope: [
      "고객 모바일 매장 페이지·문의 폼",
      "관리자 대시보드·문의 5단계 상태 관리",
      "업체 QR 발급·누적 스캔 통계",
    ],
    evidence: [
      "샘플 매장(/s/demo-cafe)을 공개 시연 경로로 문서화",
      "관리자 ALLOWLIST 기반 인증 경계 명시",
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: 플로머스 링크스탠드",
  },
  {
    slug: "matching",
    name: "Plomus Matching",
    sourceProject: "plomus-matching-mvp",
    repository: "plomus-company/plomus-matching-mvp",
    status: "운영 중",
    tone: "success",
    category: "고객·파트너 매칭 운영",
    platform: "Vercel · Next.js · Neon Postgres · Firebase Auth · Resend · Vercel Cron",
    url: "https://matching.plomus.com",
    displayUrl: "matching.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "QR/링크로 들어온 견적·문의·예약 요청을 처리하는 운영자와 파트너 업체",
    summary:
      "고객 요청을 운영자가 검토한 뒤 카테고리·지역·검증 등급·응답 속도 등을 종합해 상위 10개 파트너 후보를 자동 산정·배정하고, 파트너는 별도 포털에서 본인 배정 건만 처리하는 운영형 매칭 시스템입니다.",
    outcome:
      "요청 수집·스팸 가드·우선순위 산정·배정·SLA 자동 처리까지 production URL에서 운영하며 25 단위 + 25 e2e 테스트로 보호합니다.",
    operatingScope: [
      "사이트 미니페이지·고객 문의 폼",
      "운영자 검토·후보 채점·배정 흐름",
      "파트너 포털·magic link 인증·5종 cron",
    ],
    evidence: [
      "공개 도메인과 4축(GitHub/Vercel/CF/Firebase) 동기화 기준 문서화",
      "honeypot·키워드 스팸·IP 해시 Rate Limit 가드 명시",
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: Plomus Matching MVP",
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
      "2026-05-22 대표 도메인 HTTP 200 확인",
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
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: MarketTwin Korea",
  },
  {
    slug: "gg-copilot",
    name: "GG Copilot",
    sourceProject: "gg-copilot",
    repository: "plomus-company/gg-copilot",
    status: "공개 데모",
    tone: "info",
    category: "공공데이터 AI / 경기도 창업 데이터허브",
    platform: "Vercel · Next.js · 결정론적 AI · Playwright",
    url: "https://gg-copilot.plomus.com",
    displayUrl: "gg-copilot.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "경기도 창업·사업화 지원사업을 탐색·신청하려는 예비창업자·소상공인·중소기업",
    summary:
      "경기데이터드림·공공데이터포털·VWorld 등 27종 공공데이터를 결정론적 AI로 결합해 지원사업 탐색부터 사업계획서 초안까지 한 화면에서 끝내는 데이터허브입니다.",
    outcome:
      "사업상황 입력에서 GG Evidence Envelope 응답·실행 리포트·캡처 자동화까지 production 도메인에서 재현 가능한 시연 흐름을 운영합니다.",
    operatingScope: [
      "사업상황 입력·기업 프로필 구조화",
      "27종 공공데이터 통합·시군구×업종 매칭",
      "GG Evidence Envelope 응답·실행 리포트 생성",
    ],
    evidence: [
      "운영 URL과 데이터 기준일(2026-05-15)을 함께 문서화",
      "API 회귀 320+·audit-all 9단계 자동화 보유",
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: GG Copilot",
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
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: HIRA Data Hub",
  },
  {
    slug: "realtime",
    name: "Plomus Realtime",
    sourceProject: "plomus-websocket-mvp",
    repository: "plomus-company/plomus-websocket-mvp",
    status: "공개 데모",
    tone: "info",
    category: "실시간 이벤트 레이어 / WebSocket MVP",
    platform: "Cloudflare Workers · Durable Objects · Next.js · Firebase Auth",
    url: "https://realtime.plomus.com",
    displayUrl: "realtime.plomus.com",
    domainKind: "Cloudflare 운영 도메인 → Next.js Web/Admin",
    audience: "앱유통·통신판매·업체주선·SI 업무에 실시간 이벤트 레이어를 붙이려는 팀",
    summary:
      "Cloudflare Workers + Durable Objects 위에서 동작하는 room 기반 실시간 이벤트 레이어로, Redis·Kafka 없이 broadcast·presence·webhook·archive를 묶은 최소비용 WebSocket MVP입니다.",
    outcome:
      "Realtime Web, Admin Dashboard, Worker 데모, server-token broadcast API, webhook fan-out, 영구 archive까지 외부 도메인에서 시연합니다.",
    operatingScope: [
      "room broadcast·presence·rate limit",
      "server-token broadcast API·webhook fan-out",
      "recent_events·archive·delivery 로그",
    ],
    evidence: [
      "Realtime Web과 Worker 데모(ws.plomus.com) 두 진입점을 함께 노출",
      "HMAC short-lived token·4단계 role·Idempotency-Key 가드 명시",
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: Plomus Realtime",
  },
  {
    slug: "puzzle-universe",
    name: "Puzzle Universe",
    sourceProject: "puzzle-universe",
    repository: "plomus-company/puzzle-universe",
    status: "공개 데모",
    tone: "info",
    category: "모바일 매치-3 퍼즐 게임",
    platform: "Vercel · Next.js · Phaser · Firebase Auth",
    url: "https://puzzle-universe.plomus.com",
    displayUrl: "puzzle-universe.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "모바일·웹에서 매치-3 퍼즐을 즐기는 플레이어와 게임 운영자",
    summary:
      "매치-3 퍼즐 플레이 화면, 105-step 맵 파이프라인, 캠페인·스타패스 운영 콘솔을 하나의 모노레포로 묶은 모바일·웹 게임입니다.",
    outcome:
      "360px~1280px+ 반응형 플레이 보드와 Google 로그인 기반 운영 콘솔을 외부 도메인에서 바로 플레이·검증할 수 있습니다.",
    operatingScope: [
      "반응형 매치-3 플레이 보드·HUD",
      "105-step 맵 파이프라인",
      "캠페인·스타패스 운영 콘솔",
    ],
    evidence: [
      "플레이 화면과 /admin 콘솔 진입점을 문서화",
      "Desktop·iPhone·Pixel 캡처로 반응형 레이아웃 기록",
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: Puzzle Universe",
  },
  {
    slug: "newunivers-creator-os",
    name: "NewUnivers Creator OS",
    sourceProject: "newunivers-creator-os",
    repository: "plomus-company/newunivers-creator-os",
    status: "공개 데모",
    tone: "info",
    category: "AI 숏폼 제작 / 창작 판단 데이터셋",
    platform: "Vercel · Next.js · pnpm monorepo · Postgres",
    url: "https://newunivers-creator-os.plomus.com",
    displayUrl: "newunivers-creator-os.plomus.com",
    domainKind: "Vercel 운영 CNAME",
    audience: "AI-native 숏폼 드라마 제작 워크플로우를 운영하는 창작자와 데이터셋 수요자",
    summary:
      "AI 숏폼 드라마 제작 과정에서 인간 창작자의 선택·폐기·수정·편집 판단을 구조화하고, 권리 검증을 거쳐 멀티모달 학습 데이터셋으로 전환하는 Creator OS입니다.",
    outcome:
      "스토리 후보 선택부터 타임라인·export·리뷰·데이터셋 export까지 단일 흐름을 외부 도메인에서 시연합니다.",
    operatingScope: [
      "스토리·영상 후보 선택·폐기 + reason code",
      "권리·동의 검증 envelope",
      "PII/UUID 스캔 후 데이터셋 export",
    ],
    evidence: [
      "MVP North Star 단일 흐름과 demo seed 시나리오를 문서화",
      "manifest·rights·quality·audit 패키지 경계 명시",
      "2026-05-22 대표 도메인 HTTP 200 확인",
    ],
    verification: "응답 200 · 페이지 제목: NewUnivers Creator OS",
  },
];

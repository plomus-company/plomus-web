# 플로머스 회사 홈페이지 기획안 (plomus-web)

기준일: 2026-05-20
작성: 워크스페이스 `../` 전체 점검 결과를 바탕으로 정리

---

## 0. 운영 스냅샷 — 2026-05-20

현재 `plomus-web`은 신규 스캐폴드 단계를 지나 `https://www.plomus.com`에 운영 배포된 회사 홈페이지입니다.

| 영역 | 현재 상태 |
|---|---|
| 운영 도메인 | `https://www.plomus.com` |
| 핵심 전환 | 홈 CTA `/contact`, 포트폴리오 CTA `/portfolio`, 서비스 베타 CTA `/contact?topic=...` |
| 문의 접수 | `POST /api/contact` → Google Sheets `문의` 시트 기록 + `admin.plomus@gmail.com` 알림 |
| 검색 표면 | Google/Bing/Naver 검증 메타, canonical, OG, geo meta, robots, sitemap, llms.txt |
| 구조화 데이터 | Organization, WebSite, ProfessionalService, Breadcrumb, ItemList, Service JSON-LD |
| 포트폴리오 검증 | 2026-05-20 기준 대표 외부 URL 4개 HTTP 200 확인 |
| 검증 명령 | `typecheck`, `build`, 로컬 `seo:check`, Playwright DOM/overflow smoke 통과 |

문서에서 "계획"으로 남아 있는 항목은 신규 확장용 참고이고, 운영 사실은 이 스냅샷과 `src/data/*.ts`를 우선합니다.

## 1. 컨텍스트 — 현재 워크스페이스 자산 인벤토리

`/mnt/c/projects/plomus-company/` 하위 자산을 사업 라인별로 분류했습니다. 회사 홈페이지가 이 자산들을 **어떻게 정합성 있게 노출할지**가 본 기획안의 핵심 과제입니다.

### 1.1 회사 기본 실값 (`STARTUP_REAL_VALUE_MASTER.md`)

| 항목 | 값 |
|---|---|
| 회사명 | 플로머스 (Plomus) |
| 대표자 | 윤승범 |
| 사업자등록번호 | 175-06-03244 (일반과세자, 2026-04-21 개업) |
| 주소 | 서울특별시 서초구 동광로11길 40, B02호 (방배동) |
| 연락처 | 010-2168-4565 |
| 이메일 | admin.plomus@gmail.com |
| 도메인 | https://www.plomus.com |
| 인력 | **대표 단독 운영** (외주/협력 추후 보완) |
| 업태 5종 | 전자상거래 / SI 자문·구축 / 응용SW / 모바일게임SW / SW프리랜서 |

### 1.2 회사 한 줄 정의 (`STARTUP_NARRATIVE_BASELINE.md` freeze)

> **플로머스는 소상공인·중소사업자가 별도 개발조직 없이도 자기 디지털 채널을 구축하고 운영할 수 있도록 지원하는 회사입니다.**

### 1.3 사업 라인업 (현재 상태 기준)

| 분류 | 라인 | 저장소 | 상태 | 홈페이지 노출 |
|---|---|---|---|---|
| 운영 중 | **등기견적 플랫폼** | `legal-quote-mvp` | `https://legal-quote.plomus.com` 운영 URL 확인 | `/portfolio`, `/products/legal-quote` |
| 운영 템플릿 | **Plomus MVP Starter** | `plomus-mvp-starter` | `https://mvp.plomus.com` 운영 URL 확인 | `/portfolio` |
| 파일럿 공개 | **MarketTwin Korea** | `markettwin-korea` | `https://markettwin-korea.plomus.com` 운영 URL 확인 | `/portfolio`, `/products/labs` |
| 공개 데모 | **HIRA Data Hub** | `hira-data-hub` | `https://hira-data-hub.plomus.com` 운영 URL 확인 | `/portfolio`, `/products/labs` |
| 트랙 A (의사결정 단계) | **AI 발주·제안 자동화 SaaS** | `plomus-ai-kstartup` + `/demos/ai-mvp` | 베타 신청 접수, 샘플 10건 데모 | `/services/decisioning`, `/products/decisioning` |
| 트랙 B (운영 단계) | **모바일 커머스 운영 플랫폼** | `plomus-kstartup` + `/demos/commerce-admin` | 베타 신청 접수, 관리자 화면 데모 | `/services/commerce`, `/products/commerce` |
| 모두의창업 | **소상공인 운영 보드 데모** | `modoo-startup` + `/demos/ops-board` | noindex 데모 유지 | 내부 데모/트랙 B 사례 |
| 신규 시도 | **GG Copilot** (경기도 공공데이터 AI 허브) | `gg-copilot` | 기획/랩 | `/products/labs` 하위 후보 |
| 사이드 IP | **Modelium Smartstore** (다크판타지 3D 캐릭터) | `modelium-smartstore` | G1 자산 게이트 직전 | 🟣 "브랜드 / IP" |
| 공공 PoC | **HIRA 5종** (의료 데이터 제안) | `hira-*` 5개 repo | 제안 패키지 (유지 모드) | ⚪ "공공 부문 PoC" — about에서만 언급 |
| 플레이북 | 디지털 콘텐츠 / 3D 프린팅 / SI×3D 시너지 | `digital-content-business-playbook`, `PLOMUS_3D_PRINTING_PLAYBOOK.md`, `docs/24_si_poc_3d_playbook.md` | 운영 ledger + 플레이북 | 🟢 "인사이트" 콘텐츠 소스 |

### 1.4 현재 구현 현황

- Next.js 16 App Router 기반으로 `/`, `/about`, `/portfolio`, `/services`, `/products`, `/insights`, `/contact`, 법무 문서, noindex 데모 라우트 구현 완료.
- `src/data/site.ts`, `src/data/services.ts`, `src/data/portfolio.ts`, `src/data/products.ts`, `src/data/insights.ts`가 현재 운영 콘텐츠의 단일 소스입니다.
- 기존 starter의 데모 자산은 `/demos/*`로 선별 이식했고, 검색 노출용 sitemap에서는 제외합니다.
- `/portfolio`는 작업공간의 모든 형제 폴더가 아니라 대표 외부 URL이 살아 있고 운영 근거가 남은 프로젝트만 노출합니다.
- `/api/contact`는 Google Sheets와 Resend 알림을 지원하며, 문의 유형 prefill은 `?topic=` 쿼리로 처리합니다.

---

## 2. 홈페이지의 목표와 청중

### 2.1 1차 목표 (사이트가 해야 할 일)

1. **신뢰**: 1인 회사라도 명확한 사업 정체성과 운영 능력을 가진 회사로 인식시키기
2. **유입**: legal-quote 비교 견적 의뢰자 + 트랙 A/B 베타 신청자 + 지원사업 평가자 + 채용/협력 문의를 받기
3. **정합성**: 다양한 사업 라인이 같은 회사 비전("개발조직 없는 사업자의 디지털 채널 자립") 아래에 일관되게 묶여 있음을 보여주기

### 2.2 청중과 우선 CTA

| 청중 | 주요 진입 동기 | 1차 CTA |
|---|---|---|
| 소상공인 / 사업자 | 견적 비교, 디지털 채널 구축 상담 | "도입 문의하기" / "커머스 베타 신청" |
| SI·에이전시 (공급자측 고객) | 견적·제안 자동화 SaaS 베타 | "AI 발주·제안 베타 신청" |
| 지원사업 평가자·심사위원 | 회사·사업 정체성 확인 | "운영 포트폴리오 보기" / 데모 페이지 |
| 잠재 협력자 / 자유 문의 | 일반 문의 | "문의하기" |

---

## 3. 정보 구조 (사이트맵)

```
/                                  홈 — 한 줄 정의 + 운영 중 서비스 + 두 축 + 신뢰 요소
├── /about                         회사 소개 — 미션, 대표, 사업 5종, 운영 원칙, 연혁
├── /portfolio                     운영 URL이 검증된 외부 배포 포트폴리오
├── /services                      서비스 — 두 트랙(A·B) 상세
│   ├── /services/decisioning      트랙 A: AI 발주·제안 자동화 (베타)
│   └── /services/commerce         트랙 B: 모바일 커머스 운영 (베타)
├── /products                      운영/베타/랩 라인업 카드 허브
│   ├── /products/legal-quote      등기견적 (운영 중) → legal-quote.plomus.com 외부 이동
│   ├── /products/decisioning      트랙 A 상세 데모 페이지 (← /ai-mvp-demo 흡수)
│   ├── /products/commerce         트랙 B 상세 데모 페이지 (← /commerce-admin-demo 흡수)
│   └── /products/labs             GG Copilot / MarketTwin Korea / Modelium 등 실험실 카드
├── /insights                      인사이트 — 플레이북 / 운영 ledger 요약
│   ├── /insights/digital-content  디지털 콘텐츠 사업 플레이북
│   ├── /insights/3d-printing      3D 프린팅 활용 플레이북
│   └── /insights/si-3d-synergy    SI × 3D 자산 활용 플레이북
├── /contact                       문의 — 사용 목적별 폼 분기 (견적/베타/일반)
├── /privacy                       개인정보처리방침
├── /terms                         이용약관
├── /robots.txt, /sitemap.xml, /llms.txt, /manifest.webmanifest
└── 내부 전용 (noindex):
    ├── /demos/startup-hub         지원사업 평가자용 데모 허브
    ├── /demos/ai-mvp              AI 데모 (기존 자산 유지)
    ├── /demos/commerce-admin      커머스 관리자 데모
    └── /demos/ops-board           운영 보드 데모
```

**기존 starter와 차이점**:
- `/solutions`, `/process`, `/faq` 통합 → `/about`, `/services`로 흡수 (1인 회사가 굴리기 무거운 페이지 정리)
- `/products` 신설 — 라인업 카드 허브 (운영 / 베타 / 랩 / IP)
- 데모 4종은 `/demos/*` 하위로 이전하고 평가자용 URL로만 유지 (검색 노출 차단)
- legal-quote는 서브도메인(`legal-quote.plomus.com`)에 이미 있으므로 회사 사이트에서는 **카드 + 외부 링크**

---

## 4. 페이지별 상세

### 4.1 `/` 홈

| 섹션 | 내용 | CTA |
|---|---|---|
| Hero | "개발팀이 없어도 자기 디지털 채널을 가질 수 있게" + 운영 URL로 검증된 MVP/자동화 경험 | "도입 문의하기" / "운영 포트폴리오 보기" |
| 운영 포트폴리오 | 실제 대표 도메인으로 열리는 운영 서비스 카드 | /portfolio |
| 두 축의 서비스 | 트랙 A·B 카드 2개 (각각 "베타 신청" 상태 명시) | /services/* |
| 어떻게 일하는가 | 3~4단계 운영 원칙 (1인 회사임을 숨기지 않고 운영 가능성을 보여주는 톤) | /about |
| 신뢰 요소 | 사업자등록, 운영 도메인 자산, 공개 플레이북, 공공 PoC 경험 한 줄 | - |
| 최근 인사이트 | 플레이북 3종 카드 | /insights |
| 문의 푸시 | 풋터 위 conversion 섹션 | /contact |

### 4.2 `/about` 회사 소개

- 미션·비전·한 줄 정의 (Narrative Baseline 그대로 인용)
- 대표 소개 — 윤승범, 경력 한 줄 (REAL_VALUE_MASTER 표현 그대로)
- 사업 영역 5종 — 사업자등록상 업태/종목 그대로 표 노출 (신뢰 신호)
- 운영 원칙 — "1인 운영의 투명성", "건별 견적·구독·플랫폼 수익의 균형", "공공/민간 양쪽 실험"
- 연혁 — 2026-04-21 개업 / 2026-04 마케팅 사이트 v1 / 2026-05 legal-quote 베타 등
- 공공 부문 경험 — HIRA 5종 PoC 한 줄 (about에서만, 메인 라인업에서 분리)

### 4.3 `/services/decisioning` 트랙 A

- 한 줄: 비정형 디지털 구축 수요를 AI로 구조화해 요구분석·견적·제안 병목을 자동화하는 B2B SaaS
- 대상: SI 기업·웹앱 개발사·디지털 에이전시 (공급자측 고객)
- 흐름 다이어그램: 자연어 입력 → 유형 분류 → 기능 구조화 → 일정/견적 → 제안서 초안 → 리스크
- 라이브 데모 진입: "데모 화면 보기" → `/demos/ai-mvp`
- 베타 신청 폼 (간단)

### 4.4 `/services/commerce` 트랙 B

- 한 줄: 소상공인·중소브랜드가 자체 모바일 판매앱을 구축·운영할 수 있도록 지원하는 통합 플랫폼
- 대상: 지역 매장·D2C·모바일 재구매형 사업자
- 기능 매트릭스: 상점/상품/주문/결제/회원/알림/CS/쿠폰/등급
- 경쟁 비교 표 (Cafe24/Imweb/Shopify/NHN/스마트스토어 — 기존 plomus-kstartup 자산 활용)
- 라이브 데모 진입: `/demos/commerce-admin`
- 베타 신청 폼

### 4.5 `/products` 라인업 허브

3개 그룹의 카드 그리드:

- **운영 중 (Live)**: 등기견적 (legal-quote.plomus.com)
- **베타 / 개발 중 (Beta)**: 트랙 A SaaS / 트랙 B 커머스
- **랩 (Labs / Concept)**: GG Copilot / MarketTwin Korea / Modelium Smartstore

각 카드: 한 줄 정의 + 상태 배지 + "자세히" 링크 (랩은 README 또는 별도 랜딩으로)

### 4.6 `/insights` 인사이트

기존 `digital-content-business-playbook`의 ledger 요약, `PLOMUS_3D_PRINTING_PLAYBOOK.md`, `docs/24_si_poc_3d_playbook.md`를 회사 사이트 톤으로 압축한 글 3편. MDX 또는 정적 마크다운 렌더링.

### 4.7 `/contact`

- 폼: 이름 / 회사 / 이메일 / **문의 유형** (등기견적 안내 / AI 발주·제안 베타 / 커머스 베타 / 협력·제휴 / 기타) / 메시지
- `POST /api/contact`에서 Google Sheets 기록과 관리자 메일 알림 처리
- `/contact?topic=decisioning-beta`, `/contact?topic=commerce-beta`로 서비스 상세 CTA에서 문의 유형 사전 선택
- 응답 SLA 명시 ("영업일 24시간 이내 1차 회신")
- spam 방지: rate limit (기존 starter 자산)

---

## 5. 디자인 & 톤

| 항목 | 권장안 | 근거 |
|---|---|---|
| 분위기 | 차분한 비즈니스 톤, 절제된 컬러 | 1인 회사 + B2B/SI 고객. 과한 그라데이션·움직임 비추천 |
| 컬러 | 다크 네이비 + 차분한 액센트(예: 따뜻한 옐로 또는 코랄) 1색 | 신뢰감 + legal-quote와 시각적 패밀리룩 가능 |
| 타이포 | Pretendard (한글 최적화) + 영문은 Inter / IBM Plex | 한국 사용자 가독성 |
| 레이아웃 | 컨테이너 max 1200px, 모바일 우선 | 사업자 모바일 인입 비중 가정 |
| 아이콘 | lucide-react | 기존 컴포넌트와 톤 일관성 |
| 사진 | 사람 사진 X, 추상 그래픽/도형 위주 | 1인 회사 stock 사진 회피 |

---

## 6. 기술 스택 권장안

| 영역 | 권장 | 이유 |
|---|---|---|
| Framework | Next.js 16 App Router | 워크스페이스 표준, AI 검색·SEO 강점 |
| 호스팅 | Vercel (Fluid Compute 기본) | 워크스페이스 표준 + legal-quote와 동일 |
| 스타일 | Tailwind CSS v4 + 로컬 UI 컴포넌트 | 1인 빠른 빌드, 의존성 최소화 |
| 콘텐츠 | MDX (`/insights`만) + 나머지는 `src/data/*.ts` | 빌드 단순화 |
| 폼 처리 | Server Actions + 기존 starter의 contact webhook 로직 이식 | 인프라 단순 |
| 분석 | Vercel Analytics + Search Console / Bing | 기존 .env 자산 그대로 |
| 도메인 | `www.plomus.com` (apex 301 → www) | 기존 운영 도메인 |
| 환경변수 | `vercel env` + `.env.example` | 워크스페이스 표준 |
| 폰트 | next/font + Pretendard self-host | 한국 사용자 |
| i18n | **1차 한국어 전용** | 1인 운영 부담 최소화. 영어는 v2로 deferred |

---

## 7. 단계별 구현 로드맵

### Phase 0 — 의사결정 (완료)
- (D1) `plomus-web` 신규 스캐폴드로 진행.
- (D2) `www.plomus.com` 운영 도메인으로 배포.
- (D3) 차분한 비즈니스 톤, 다크 네이비 베이스 + 절제된 액센트 채택.

### Phase 1 — MVP 골격 (완료)
- Next.js 16 + Tailwind v4 + 로컬 UI 컴포넌트 초기 설정
- `src/data/site.ts`, `src/data/products.ts`, `src/data/services.ts`, `src/data/insights.ts` 데이터 레이어
- 주요 페이지 (`/`, `/about`, `/portfolio`, `/services`, `/services/decisioning`, `/services/commerce`, `/products`, `/contact`, `/insights`) 마크업 first-pass
- SEO 기본 (sitemap, robots, OG)

### Phase 2 — 데모 흡수 + 콘텐츠 (완료)
- 기존 starter에서 `/ai-mvp-demo`, `/commerce-admin-demo`, `/ops-board-demo`, `/startup-mvp-demos` 컴포넌트와 데이터 이식 → `/demos/*` (noindex)
- `/insights` 3편 MDX 작성 (digital-content / 3d-printing / si-3d-synergy)
- `/products/labs` 카드 (GG Copilot / MarketTwin Korea / Modelium)

### Phase 3 — 폼·법무·검증 (완료)
- contact route + Google Sheets + Resend admin notification
- privacy/terms 갱신 (기존 카피 + 1인 회사 표현 보정)
- 접근성/Lighthouse/CWV 점검
- Search Console / Bing verification

### Phase 4 — 운영 전환 (진행 중)
- Google, Bing, Naver, Daum 등록·수집 상태 모니터링
- 운영 포트폴리오 대표 URL 주기 점검
- 문의 Google Sheet와 관리자 메일 수신 상태 주기 점검
- 워크스페이스 루트 문서 (`PORTFOLIO_STATUS.md`, `WORKSPACE_INDEX.md`)에 plomus-web 항목 동기화

---

## 8. 위험과 완화책

| 위험 | 완화 |
|---|---|
| 1인 회사가 라인업이 너무 많아 보여 "잡화점" 인상 | `/products`를 운영/베타/랩 3단계로 명시. `/`에서는 운영 1개 + 베타 2개만 노출 |
| 트랙 A/B 정체성 충돌 (SI 고객 vs 외주 대체) | Narrative Baseline의 "공급자측 고객" / "전통 외주 견적 프로세스 대비" 단서 표기 강제 |
| 도메인 컷오버 시 SEO 손실 | redirect 매트릭스 + sitemap 재제출 |
| 1인 운영 한계 노출 | "운영 원칙" 페이지에서 SLA/대응 시간을 명시해 기대치 정렬 |
| HIRA·Modelium 등 사이드 자산이 메인 정체성 흐림 | about / labs 하위로 격리, 홈 노출 금지 |

---

## 9. 확정된 의사결정

- **D1 확정**: `plomus-web`을 **신규 스캐폴드**로 시작. 기존 `plomus-nextjs-starter`에서는 **데모 4종만 선별 이식** (`/demos/*` noindex 라우트로). 12개 마케팅 라우트는 § 3 사이트맵 기준으로 새로 설계.
- **D2 확정**: `www.plomus.com`은 현재 운영 배포 도메인입니다. canonical, sitemap, robots, llms.txt는 이 URL을 기준으로 생성합니다.
- **D3 확정**: **차분/엔터프라이즈 톤** 채택. 다크 네이비 베이스 + 절제된 액센트 1색. 도형/추상 그래픽 중심, 사람 stock 사진 금지.

### 이 결정에 따른 운영 기준

- § 7 Phase 0~3은 완료 상태로 보고, 이후 작업은 운영 개선·검색 등록·문의 품질 검증 중심으로 진행합니다.
- § 6 기술 스택은 Next.js 16 + Tailwind v4 + Pretendard + Vercel 기준으로 유지합니다.
- § 5 컬러는 다크 네이비 베이스 + 워밍 골드 액센트 1색을 기준으로 유지합니다.
- 기존 starter는 **보존**하되 신규 작업은 모두 `plomus-web`에서 진행. starter는 데모 자산 원본 소스로만 참조.

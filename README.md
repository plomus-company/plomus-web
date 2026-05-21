# plomus-web

플로머스 회사 홈페이지 (`www.plomus.com`) 운영 저장소.

소상공인·중소사업자가 별도 개발조직 없이도 문의·견적·판매 채널을 직접 구축하고 운영하도록 돕는 회사 소개, 서비스, 포트폴리오, 문의 접수 사이트입니다.

## 문서

- [PLAN.md](PLAN.md) — 사이트맵, 페이지별 섹션 정의, 단계별 로드맵, 확정 결정
- [STYLE_GUIDE.md](STYLE_GUIDE.md) — 컬러·타이포·컴포넌트 토큰, 톤앤매너, 접근성 기준
- [docs/contact-routing.md](docs/contact-routing.md) — 문의 폼의 Google Sheets 기록과 이메일 전송 설정
- [docs/search-engine-registration.md](docs/search-engine-registration.md) — Google, Bing, Naver, Daum 검색 등록 상태와 검증 절차

## 상태

회사 홈페이지 운영 배포 중입니다.

- 운영 도메인: `https://www.plomus.com`
- 주요 공개 화면: `/`, `/portfolio`, `/services`, `/services/decisioning`, `/services/commerce`, `/products`, `/about`, `/contact`, `/insights`
- 검색 노출 표면: `/robots.txt`, `/sitemap.xml`, `/llms.txt`, OG 이미지, Organization/WebSite/ProfessionalService/Service JSON-LD
- 문의 접수: `POST /api/contact`에서 Google Sheets 기록과 `admin.plomus@gmail.com` 메일 알림을 처리
- 운영 포트폴리오 기준일: 2026-05-20, 대표 외부 URL HTTP 200 확인

## 기술 스택

- Next.js 16 App Router
- Tailwind CSS v4
- Pretendard
- lucide-react
- Vercel
- Google Sheets + Resend 문의 라우팅

## 자주 쓰는 명령

```bash
npm run typecheck
npm run build
npm run sheets:contact:check
npm run sheets:contact:migrate
SEO_CHECK_BASE_URL=https://www.plomus.com npm run seo:check
```

로컬 빌드 결과를 운영 canonical 기준으로 검사할 때:

```bash
NEXT_PUBLIC_SITE_URL=https://www.plomus.com npm run build
npm run start -- -H 127.0.0.1 -p 3111
SEO_CHECK_FETCH_BASE_URL=http://127.0.0.1:3111 SEO_CHECK_BASE_URL=https://www.plomus.com npm run seo:check
```

## 참고

- 회사 한 줄·트랙 정의: `../STARTUP_NARRATIVE_BASELINE.md`
- 회사 실값: `../STARTUP_REAL_VALUE_MASTER.md`
- 자매 서비스 디자인: `../legal-quote-mvp/docs/09-design-guidelines.md`

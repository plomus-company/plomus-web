# plomus-web

플로머스 회사 홈페이지 (`www.plomus.com`) 신규 스캐폴드.

기존 `plomus-nextjs-starter`의 데모 4종만 선별 이식하고, 마케팅 IA와 디자인 톤은 처음부터 새로 설계합니다.

## 문서

- [PLAN.md](PLAN.md) — 사이트맵, 페이지별 섹션 정의, 단계별 로드맵, 확정 결정
- [STYLE_GUIDE.md](STYLE_GUIDE.md) — 컬러·타이포·컴포넌트 토큰, 톤앤매너, 접근성 기준
- [docs/contact-routing.md](docs/contact-routing.md) — 문의 폼의 Google Sheets 기록과 이메일 전송 설정
- [docs/search-engine-registration.md](docs/search-engine-registration.md) — Google, Bing, Naver, Daum 검색 등록 상태와 검증 절차

## 상태

회사 홈페이지 운영 배포 중. `/portfolio`, `/robots.txt`, `/sitemap.xml`, `/llms.txt` 검색 노출 표면을 포함합니다.

## 기술 스택 (예정)

- Next.js 16 App Router
- Tailwind CSS v4 + shadcn/ui
- Pretendard Variable (한글) + Inter (영문)
- Vercel (Fluid Compute)

## 참고

- 회사 한 줄·트랙 정의: `../STARTUP_NARRATIVE_BASELINE.md`
- 회사 실값: `../STARTUP_REAL_VALUE_MASTER.md`
- 자매 서비스 디자인: `../legal-quote-mvp/docs/09-design-guidelines.md`

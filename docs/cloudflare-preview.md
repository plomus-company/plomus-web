# Cloudflare Workers 프리뷰 (OpenNext for Cloudflare)

> **프리뷰 전용 PR입니다. 머지하지 마세요.** 프로덕션(Vercel, www.plomus.com)·도메인·DNS는 변경하지 않았고, Cloudflare에는 커스텀 도메인을 붙이지 않았습니다.

- 프리뷰 URL: https://plomus-web-preview.admin-plomus.workers.dev (Worker 이름 `plomus-web-preview`)
- 어댑터: `@opennextjs/cloudflare` 1.20.14 + `wrangler` 4.156 (설정: `wrangler.jsonc`, `open-next.config.ts`)
- 빌드: `npm run build:cloudflare` → `.open-next/` (gitignore). 미리보기: `npm run preview:cloudflare`
- 배포(수동): `npx wrangler deploy` (Cloudflare 인증 필요). 자동 배포 워크플로는 추가하지 않았습니다.
- 이 프리뷰는 **환경변수 값 없이** 배포했습니다(시크릿 미사용).

## 라우트 검증 (2026-10-30, Worker vs 프로덕션 www.plomus.com, curl)

| 경로 | 프리뷰 | 프로덕션 | 비고 |
|---|---|---|---|
| `/` | 200 | 200 | 본문 동일. 차이는 Google 사이트 인증 meta(환경변수 미설정)와 Vercel 배포 ID 속성뿐 |
| `/links` | 200 | 200 | 위와 동일 |
| `/go/new-release` | 302 → `https://open.spotify.com/album/0yvUoSAKFhQ7KpTlSWviHu` | 같은 302·같은 Location | 리다이렉트 일치 |
| `/robots.txt`, `/sitemap.xml` | 200, 바이트 수 동일 | 200 | |
| `/opengraph-image` | 200 | 200 | 이미지 크기 다름(렌더러 차이, 내용 확인 필요) |
| `POST /api/contact` (빈 본문) | 400 검증 메시지 | 400 같은 메시지 | 실제 전송은 아래 환경변수 필요(미검증) |

보안 헤더(`x-frame-options`, `x-content-type-options`, `referrer-policy`)는 프리뷰에서도 적용됩니다.

## 필요한 환경변수 (이름만)

- 문의 전송: `CONTACT_RESEND_API_KEY`, `CONTACT_RESEND_FROM`, `CONTACT_RESEND_TO`, `CONTACT_EMAIL`, `CONTACT_GOOGLE_SHEETS_SPREADSHEET_ID`, `CONTACT_GOOGLE_SHEETS_SHEET_NAME`, `CONTACT_GOOGLE_SERVICE_ACCOUNT_EMAIL`, `CONTACT_GOOGLE_PRIVATE_KEY`(또는 `CONTACT_GOOGLE_SERVICE_ACCOUNT_JSON[_BASE64]`), `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_BEARER_TOKEN`, 기타 `CONTACT_*_REQUIRED/_TIMEOUT_MS/RATE_LIMIT_*`, 구형 `GOOGLE_SHEET_ID`·`GOOGLE_SHEET_NAME`·`GOOGLE_SERVICE_ACCOUNT_EMAIL`·`GOOGLE_PRIVATE_KEY`
- 공개(빌드 시점): `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_FIREBASE_*`, `NEXT_PUBLIC_{GOOGLE,BING,NAVER}_SITE_VERIFICATION`
- 값은 Vercel 접근 403으로 확인하지 않았고 어디에서도 복사하지 않았습니다. 본 배포 시 Cloudflare 시크릿/변수로 별도 등록해야 합니다.

## 무료/유료 적합성

- Worker 번들: 압축 약 2.0 MiB(`wrangler deploy --dry-run --minify` 기준 업로드 1.8 MiB 내외) → 무료 한도(압축 3 MiB) 안.
- 시작 시간 17 ms. 요청당 CPU(무료 10 ms)는 실트래픽 측정 전이라 **미확정**: SSR 페이지·OG 이미지(wasm)는 초과 가능성이 있어, 안정 운영은 Workers Paid($5/월) 전제를 권장합니다.
- 무료 요청 한도 하루 10만 건.

## 주의

- `/go/[slug]`의 `console.log(go_click)`은 Workers Logs(observability)로 남습니다.
- `/api/contact`의 메모리 기반 rate limit은 isolate 단위라 Vercel과 동작이 다릅니다(필요 시 Cloudflare Rate Limiting/KV).
- 이 PR에는 PR 이벤트로 도는 기존 CI(Actions)만 해당하며, 새 워크플로는 없습니다.

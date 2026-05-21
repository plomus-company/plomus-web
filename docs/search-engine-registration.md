# Search Engine Registration

Last verified: 2026-05-20

## Live URLs

- Canonical site: https://www.plomus.com
- Portfolio: https://www.plomus.com/portfolio
- Robots: https://www.plomus.com/robots.txt
- Sitemap: https://www.plomus.com/sitemap.xml
- AI-readable summary: https://www.plomus.com/llms.txt

## Current Status

| Engine | Ownership signal | Production status | Next action |
| --- | --- | --- | --- |
| Google | `google-site-verification` meta | Present | Add or confirm `https://www.plomus.com` in Search Console and submit `/sitemap.xml`. |
| Bing | `msvalidate.01` meta | Present | Add/import site in Bing Webmaster Tools and submit `/sitemap.xml`. |
| Naver | `naver-site-verification` meta | Present; ownership confirmed by operator | Submit `/sitemap.xml` in Search Advisor and monitor collection status. |
| Daum | Search Registration | Registered by operator | Monitor Daum search exposure. `DAUM_WEBMASTER_TOOL_TOKEN` is optional only if using Daum Webmaster Tool PIN verification. |

## Implemented Search Surfaces

- Canonical URLs are generated from `NEXT_PUBLIC_SITE_URL`, with production expected to be `https://www.plomus.com`.
- Root metadata includes Google/Bing/Naver ownership verification meta tags when env values are set.
- Public pages use `index, follow`; noindex pages keep crawler access so robots meta can be discovered.
- Googlebot serving directives are emitted through metadata: `max-snippet:-1`, `max-image-preview:large`, `max-video-preview:-1`.
- `/portfolio` exposes verified external portfolio links, OG metadata, geo meta, and a persuasive H1 used by `seo:check`.
- `/services/decisioning` and `/services/commerce` include `Service` JSON-LD and prefilled contact CTA links.
- `/robots.txt` references `/sitemap.xml` and `/llms.txt`.
- `/sitemap.xml` includes public conversion/search pages and excludes `/demos/*`.
- `/llms.txt` summarizes the company, verified external portfolio, and response target for AI retrieval surfaces.

## Vercel Environment Variables

Production already has:

- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`
- `NEXT_PUBLIC_BING_SITE_VERIFICATION`
- `NEXT_PUBLIC_NAVER_SITE_VERIFICATION`

Optional, only if using Daum Webmaster Tool PIN verification:

- `DAUM_WEBMASTER_TOOL_TOKEN`

After adding the optional Daum PIN value, redeploy:

```bash
vercel deploy --prod --yes
```

## Submission Targets

- Google Search Console: https://search.google.com/search-console
- Bing Webmaster Tools: https://www.bing.com/webmasters
- Naver Search Advisor: https://searchadvisor.naver.com
- Daum Search Registration: https://register.search.daum.net
- Daum Webmaster Tool: https://webmaster.daum.net

Use this sitemap URL for Google, Bing, and Naver:

```text
https://www.plomus.com/sitemap.xml
```

Use this representative URL for Daum site registration:

```text
https://www.plomus.com
```

Daum Search Registration can be completed without the Webmaster Tool PIN. The PIN route is useful only when you want Daum Webmaster Tool diagnostics in addition to ordinary search registration.

## Verification Commands

Check portfolio metadata:

```bash
curl -fsS https://www.plomus.com/portfolio \
  | rg -o '<link rel="canonical"[^>]+>|<meta property="og:url"[^>]+>|<meta property="og:image"[^>]+>|<meta name="description"[^>]+>|<meta name="geo\.[^"]+"[^>]+>|<meta name="google-site-verification"[^>]+>|<meta name="msvalidate\.01"[^>]+>|<meta name="naver-site-verification"[^>]+>'
```

Check crawl surfaces:

```bash
curl -fsS https://www.plomus.com/robots.txt
curl -fsS https://www.plomus.com/sitemap.xml | rg '(/portfolio|/services/decisioning|/products/legal-quote|/demos/)'
curl -fsS https://www.plomus.com/llms.txt
```

Expected results:

- `/portfolio`, `/services/decisioning`, and `/products/legal-quote` appear in the sitemap.
- `/demos/` does not appear in the sitemap.
- `robots.txt` references `https://www.plomus.com/sitemap.xml`.
- `llms.txt` lists the verified external portfolio URLs.

Run the full smoke check against production:

```bash
SEO_CHECK_BASE_URL=https://www.plomus.com npm run seo:check
```

Run the full smoke check against a local production build while keeping production canonical expectations:

```bash
NEXT_PUBLIC_SITE_URL=https://www.plomus.com npm run build
npm run start -- -H 127.0.0.1 -p 3111
SEO_CHECK_FETCH_BASE_URL=http://127.0.0.1:3111 SEO_CHECK_BASE_URL=https://www.plomus.com npm run seo:check
```

Latest local evidence: 48 SEO smoke checks passed on 2026-05-20.

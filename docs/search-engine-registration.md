# Search Engine Registration

Last verified: 2026-05-19

## Live URLs

- Canonical site: https://www.plomus.com
- Portfolio: https://www.plomus.com/portfolio
- Robots: https://www.plomus.com/robots.txt
- Sitemap: https://www.plomus.com/sitemap.xml
- AI-readable summary: https://www.plomus.com/llms.txt

## Current Status

| Engine | Ownership signal | Production status | Next action |
| --- | --- | --- | --- |
| Google | `google-site-verification` meta | Present | Add `https://www.plomus.com` in Search Console and submit `/sitemap.xml`. |
| Bing | `msvalidate.01` meta | Present | Add/import site in Bing Webmaster Tools and submit `/sitemap.xml`. |
| Naver | `naver-site-verification` meta | Present; ownership confirmed by operator | Submit `/sitemap.xml` in Search Advisor and monitor collection status. |
| Daum | Search Registration | Registered by operator | Monitor Daum search exposure. `DAUM_WEBMASTER_TOOL_TOKEN` is optional only if using Daum Webmaster Tool PIN verification. |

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

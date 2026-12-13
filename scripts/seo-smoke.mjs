const baseUrl = (process.env.SEO_CHECK_BASE_URL ?? "https://www.plomus.com").replace(/\/$/, "");
const fetchBaseUrl = (process.env.SEO_CHECK_FETCH_BASE_URL ?? baseUrl).replace(/\/$/, "");

const requiredPortfolioUrls = [
  "https://legal-quote.plomus.com",
  "https://matching.plomus.com",
  "https://mvp.plomus.com",
  "https://markettwin-korea.plomus.com",
  "https://gg-copilot.plomus.com",
  "https://hira-data-hub.plomus.com",
  "https://realtime.plomus.com",
  "https://puzzle-universe.plomus.com",
  "https://newunivers-creator-os.plomus.com",
];

const requiredSitemapPaths = [
  "/portfolio",
  "/services/decisioning",
  "/services/commerce",
  "/products/legal-quote",
  "/insights/3d-printing",
];

const crawlerUserAgents = ["Googlebot", "bingbot", "Yeti", "Daumoa"];

const checks = [];

function pass(message) {
  checks.push({ ok: true, message });
}

function fail(message) {
  checks.push({ ok: false, message });
}

function requireIncludes(source, value, label) {
  if (source.includes(value)) {
    pass(label);
  } else {
    fail(`${label} missing: ${value}`);
  }
}

async function getText(path, init) {
  const url = path.startsWith("http") ? path : `${fetchBaseUrl}${path}`;
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`${url} returned ${response.status}`);
  }
  return response.text();
}

function checkRetiredService(source, path) {
  if (/linkstand|링크스탠드|QR 문의 접점/i.test(source)) {
    fail(`${path} still promotes the retired Linkstand service`);
  } else {
    pass(`${path} excludes the retired Linkstand service`);
  }
}

async function checkHead() {
  const html = await getText("/");
  checkRetiredService(html, "/");
  requireIncludes(html, '<meta name="google-site-verification"', "Google verification meta");
  requireIncludes(html, '<meta name="msvalidate.01"', "Bing verification meta");
  requireIncludes(html, '<meta name="naver-site-verification"', "Naver verification meta");
  requireIncludes(html, '<script type="application/ld+json">{"@context":"https://schema.org","@type":"Organization"', "Organization JSON-LD");
  requireIncludes(html, '"@type":"WebSite"', "WebSite JSON-LD");
  requireIncludes(html, '"@type":"ProfessionalService"', "ProfessionalService JSON-LD");
  requireIncludes(html, "max-image-preview:large", "Googlebot large image preview");
  requireIncludes(html, "max-snippet:-1", "Googlebot unlimited snippet");
}

async function checkPortfolio() {
  const html = await getText("/portfolio");
  checkRetiredService(html, "/portfolio");
  requireIncludes(html, `<link rel="canonical" href="${baseUrl}/portfolio"`, "Portfolio canonical");
  requireIncludes(html, `<meta property="og:url" content="${baseUrl}/portfolio"`, "Portfolio og:url");
  requireIncludes(html, '<meta property="og:image"', "Portfolio og:image");
  requireIncludes(html, '<meta name="geo.region" content="KR-11"', "GEO region meta");
  requireIncludes(html, "실제 운영 URL로 확인하는 포트폴리오", "Portfolio persuasive H1");

  for (const url of requiredPortfolioUrls) {
    requireIncludes(html, url, `Portfolio link ${url}`);
  }
}

async function checkServices() {
  for (const path of ["/services/decisioning", "/services/commerce"]) {
    const html = await getText(path);
    requireIncludes(html, '"@type":"Service"', `Service JSON-LD ${path}`);
    requireIncludes(html, "베타 신청하기", `Service CTA ${path}`);
    requireIncludes(html, "/contact?topic=", `Service prefilled contact ${path}`);
  }
}

async function checkRobots() {
  const robots = await getText("/robots.txt");
  requireIncludes(robots, "User-agent: *", "Robots user-agent");
  requireIncludes(robots, `Sitemap: ${baseUrl}/sitemap.xml`, "Robots sitemap");
  requireIncludes(robots, `# LLMs: ${baseUrl}/llms.txt`, "Robots llms reference");
  if (robots.includes("Disallow: /demos/")) {
    fail("Robots blocks /demos/; noindex demo pages need crawler access");
  } else {
    pass("Robots does not block /demos/");
  }
}

async function checkSitemap() {
  const sitemap = await getText("/sitemap.xml");
  for (const path of requiredSitemapPaths) {
    requireIncludes(sitemap, `<loc>${baseUrl}${path}</loc>`, `Sitemap ${path}`);
  }

  if (sitemap.includes("/demos/")) {
    fail("Sitemap includes demo pages");
  } else {
    pass("Sitemap excludes demo pages");
  }
}

async function checkLlms() {
  const llms = await getText("/llms.txt");
  checkRetiredService(llms, "/llms.txt");
  requireIncludes(llms, `Official site: ${baseUrl}`, "llms.txt official site");
  requireIncludes(llms, "## Verified External Portfolio", "llms.txt portfolio section");
  requireIncludes(llms, "Response target:", "llms.txt response target");
  for (const url of requiredPortfolioUrls) {
    requireIncludes(llms, url, `llms.txt link ${url}`);
  }
}

async function checkCrawlerAccess() {
  for (const userAgent of crawlerUserAgents) {
    const response = await fetch(`${fetchBaseUrl}/portfolio`, {
      headers: { "user-agent": userAgent },
    });

    const robotsHeader = response.headers.get("x-robots-tag");
    if (response.ok && !robotsHeader) {
      pass(`${userAgent} portfolio access`);
    } else {
      fail(`${userAgent} portfolio access returned ${response.status}; x-robots-tag=${robotsHeader ?? "none"}`);
    }
  }
}

async function checkExternalPortfolio() {
  for (const url of requiredPortfolioUrls) {
    const response = await fetch(url, { redirect: "follow" });
    if (response.ok) {
      pass(`External portfolio ${url}`);
    } else {
      fail(`External portfolio ${url} returned ${response.status}`);
    }
  }
}

async function main() {
  await checkHead();
  await checkPortfolio();
  await checkServices();
  await checkRobots();
  await checkSitemap();
  await checkLlms();
  await checkCrawlerAccess();
  await checkExternalPortfolio();

  for (const check of checks) {
    console.log(`${check.ok ? "PASS" : "FAIL"} ${check.message}`);
  }

  const failures = checks.filter((check) => !check.ok);
  if (failures.length > 0) {
    console.error(`\n${failures.length} SEO smoke check(s) failed.`);
    process.exit(1);
  }

  console.log(`\n${checks.length} SEO smoke checks passed for ${fetchBaseUrl} against ${baseUrl}.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

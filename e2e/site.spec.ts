import { expect, test } from "./fixtures/isolated";

const htmlRoutes = [
  { path: "/", heading: /개발팀이 없어도/ },
  { path: "/services", heading: "지금 막힌 지점에 맞춰 선택하는 두 서비스" },
  { path: "/services/decisioning", heading: "AI 발주·제안 자동화" },
  { path: "/services/commerce", heading: "모바일 커머스 운영 플랫폼" },
  { path: "/projects", heading: "가상 산책과 3D 게임" },
  { path: "/portfolio", heading: "직접 열어 볼 수 있는 운영 포트폴리오" },
  { path: "/products", heading: "베타 서비스와 실험 프로젝트" },
  { path: "/characters", heading: /작은 몸짓 하나로/ },
  { path: "/about", heading: "회사 소개" },
  { path: "/music", heading: "일상 곁에 틀어 두는 플로머스의 음악" },
  { path: "/contact", heading: "지금 필요한 디지털 채널을 알려주세요" },
  { path: "/insights", heading: "운영하면서 배운 것" },
  {
    path: "/insights/digital-content",
    heading: "디지털 콘텐츠 사업 1주차 실험 노트",
  },
  { path: "/privacy", heading: "개인정보처리방침" },
  { path: "/terms", heading: "이용약관" },
];

test.describe("public pages", () => {
  test("HTML responses enforce the baseline security policy", async ({ request }) => {
    const response = await request.get("/portfolio");
    expect(response.ok()).toBeTruthy();
    const headers = response.headers();
    const csp = headers["content-security-policy"]?.split("; ");
    expect(csp).toEqual(expect.arrayContaining([
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "form-action 'self'",
    ]));
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["x-powered-by"]).toBeUndefined();
    expect(headers["x-robots-tag"]).toBeUndefined();
  });

  for (const route of htmlRoutes) {
    test(`${route.path} renders`, async ({ page }) => {
      const response = await page.goto(route.path);

      expect(response?.ok()).toBeTruthy();
      await expect(page.getByRole("heading", { name: route.heading })).toBeVisible();
      await expect(page.getByLabel("플로머스 홈")).toBeVisible();
    });
  }

  test("desktop navigation moves between core sections", async ({ page, isMobile }) => {
    test.skip(isMobile, "Desktop navigation is hidden on mobile viewports.");

    await page.goto("/");
    await expect(page).toHaveTitle(/플로머스/);
    await expect(page.getByRole("heading", { name: /개발팀이 없어도/ })).toBeVisible();

    const primaryNav = page.getByRole("navigation", { name: "주 메뉴" });
    await primaryNav.getByRole("link", { name: "서비스" }).click();
    await expect(page).toHaveURL(/\/services$/);
    await expect(
      page.getByRole("heading", { name: "지금 막힌 지점에 맞춰 선택하는 두 서비스" }),
    ).toBeVisible();

    await primaryNav.getByRole("link", { name: "포트폴리오" }).click();
    await expect(page).toHaveURL(/\/portfolio$/);
    await expect(
      page.getByRole("heading", { name: "직접 열어 볼 수 있는 운영 포트폴리오" }),
    ).toBeVisible();

    await page.getByLabel("플로머스 홈").click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("portfolio exposes verified external service links", async ({ page }) => {
    await page.goto("/portfolio");

    await expect(
      page.getByText("무엇을 만들고 운영했는지 먼저 보여드립니다"),
    ).toBeVisible();
    await expect(page.getByText("확인 결과").first()).toBeVisible();
    await expect(page.getByText("작업 폴더")).toHaveCount(0);
    await expect(page.getByText("Repository")).toHaveCount(0);
    await expect(page.getByText("URL Check")).toHaveCount(0);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://www.plomus.com/portfolio",
    );
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
      "content",
      "https://www.plomus.com/portfolio",
    );

    const links = [
      ["Plomus MVP Starter 열기", "https://mvp.plomus.com"],
      ["Plomus Realtime 열기", "https://realtime.plomus.com"],
      ["Puzzle Universe 열기", "https://puzzle-universe.plomus.com"],
    ] as const;

    for (const [name, href] of links) {
      await expect(page.getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }

    // Closed services stay on record but must not offer a link to a dead site.
    for (const name of [
      "등기견적 플랫폼",
      "플로머스 링크스탠드",
      "Plomus Matching",
      "NewUnivers Creator OS",
      "MarketTwin Korea",
      "GG Copilot",
      "HIRA Data Hub",
    ]) {
      await expect(page.getByRole("heading", { name, exact: true })).toBeVisible();
      await expect(page.getByRole("link", { name: `${name} 열기` })).toHaveCount(0);
    }
    await expect(page.getByText("사업 종료", { exact: true })).toHaveCount(3);
    await expect(page.getByText("운영 중지", { exact: true })).toHaveCount(3);

    const blogs = page.locator("#english-blogs");
    await expect(
      blogs.getByText("직접 운영하는 영어권 정보 블로그 6곳"),
    ).toBeVisible();
    const blogLinks = [
      ["Air Fryer Weeknight 열기", "https://airfryer-blog.plomus.com/"],
      ["Steady Dollar 열기", "https://money-blog.plomus.com/"],
      ["Japan Korea Trip Planner 열기", "https://trip-blog.plomus.com/"],
      ["Little Hands Play Lab 열기", "https://play-blog.plomus.com/"],
      ["Easy Crochet Corner 열기", "https://crochet-blog.plomus.com/"],
      ["Creator Utility Hub 열기", "https://creator-blog.plomus.com/"],
    ] as const;

    for (const [name, href] of blogLinks) {
      await expect(blogs.getByRole("link", { name })).toHaveAttribute(
        "href",
        href,
      );
    }
  });

  test("public projects retain category and search across navigation", async ({ page }) => {
    await page.goto("/projects");
    const links = page.locator('main a[href*=".chatgpt.site/"]');
    await expect(links).toHaveCount(23);
    const groups = page.getByRole("navigation", { name: "프로젝트 분류" });
    await groups.getByText("지역 한 바퀴").click();
    await expect(links).toHaveCount(17);
    const search = page.getByRole("searchbox");
    await search.fill("서울");
    await expect(links).toHaveCount(1);
    await expect(links).toHaveAttribute("target", "_blank");
    await page.reload();
    await expect(search).toHaveValue("서울");
    await groups.getByText("3D 게임").click();
    await expect(links).toHaveCount(0);
    await page.goBack();
    await expect(links).toHaveCount(1);
    await page.getByRole("button", { name: "초기화" }).click();
    await expect(links).toHaveCount(23);
    await groups.getByText("3D 게임").click();
    await expect(links).toHaveCount(5);
  });

  test("mobile menu moves to contact", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile menu is hidden on desktop viewports.");

    await page.goto("/");
    await page.getByLabel("메뉴", { exact: true }).click();
    await page
      .locator("details[open]")
      .getByRole("link", { name: "문의하기", exact: true })
      .click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(
      page.getByRole("heading", { name: "지금 필요한 디지털 채널을 알려주세요" }),
    ).toBeVisible();
  });

  test("service detail pages link to the contact flow", async ({ page }) => {
    await page.goto("/services/decisioning");
    await page.getByRole("link", { name: /베타 신청하기/ }).first().click();

    await expect(page).toHaveURL(/\/contact(\?|$)/);
    await expect(
      page.getByRole("heading", { name: "지금 필요한 디지털 채널을 알려주세요" }),
    ).toBeVisible();
    await expect(page.getByLabel(/문의 유형/)).toBeVisible();
  });

  const insightBodies = [
    {
      path: "/insights/digital-content",
      heading: "주차별 목표와 산출물",
      keyword: "운영 기록",
    },
    {
      path: "/insights/3d-printing",
      heading: "6대 공식 루트",
      keyword: "메이크올",
    },
    {
      path: "/insights/si-3d-synergy",
      heading: "6단계 운영 흐름",
      keyword: "RFP",
    },
  ];

  for (const insight of insightBodies) {
    test(`${insight.path} renders body content`, async ({ page }) => {
      await page.goto(insight.path);
      const article = page.getByRole("article", { name: "본문" });
      await expect(article).toBeVisible();
      await expect(
        article.getByRole("heading", { name: insight.heading }),
      ).toBeVisible();
      await expect(article).toContainText(insight.keyword);
      await expect(page.getByText(/원본:/)).toHaveCount(0);
    });
  }

  const demoRoutes = [
    { path: "/demos/ai-mvp", heading: /운영 메시지를 분류하고 초안을 만드는 AI 데모/ },
    { path: "/demos/commerce-admin", heading: /모바일 커머스 관리자 흐름 데모/ },
    { path: "/demos/ops-board", heading: /소상공인 운영 보드 데모/ },
    { path: "/demos/startup-hub", heading: /지원사업 평가자용 데모 허브/ },
  ];

  for (const demo of demoRoutes) {
    test(`${demo.path} renders with noindex`, async ({ page }) => {
      const response = await page.goto(demo.path);
      expect(response?.ok()).toBeTruthy();
      await expect(
        page.getByRole("heading", { name: demo.heading }),
      ).toBeVisible();
      const robotsMeta = page.locator('meta[name="robots"]');
      await expect(robotsMeta).toHaveAttribute("content", /noindex/);
      await expect(page.getByText("원본 자산")).toHaveCount(0);
    });
  }

  test("/demos/startup-hub links to the 3 sibling demos", async ({ page }) => {
    await page.goto("/demos/startup-hub");
    await expect(page.getByRole("link", { name: /운영 메시지를 분류하고/ })).toHaveAttribute(
      "href",
      "/demos/ai-mvp",
    );
    await expect(page.getByRole("link", { name: /모바일 커머스 관리자/ })).toHaveAttribute(
      "href",
      "/demos/commerce-admin",
    );
    await expect(page.getByRole("link", { name: /소상공인 운영 보드/ })).toHaveAttribute(
      "href",
      "/demos/ops-board",
    );
  });

  test("service detail demo CTA reaches the demo landing", async ({ page }) => {
    await page.goto("/services/decisioning");
    await page.getByRole("link", { name: "데모 화면 보기" }).first().click();
    await expect(page).toHaveURL(/\/demos\/ai-mvp$/);
    await expect(
      page.getByRole("heading", { name: /운영 메시지를 분류하고/ }),
    ).toBeVisible();
  });

  test("/demos/ai-mvp shows the interactive case picker and switches case", async ({
    page,
  }) => {
    await page.goto("/demos/ai-mvp");

    const listbox = page.getByRole("listbox", { name: "예시 선택" });
    await expect(listbox).toBeVisible();

    const options = listbox.getByRole("option");
    await expect(options).toHaveCount(10);

    const initialHeading = page.locator(
      '[data-testid="ai-mvp-capture-1-input"] h2',
    );
    await expect(initialHeading).toHaveText("카카오톡 배송 문의");

    await options.nth(2).click();
    await expect(initialHeading).toHaveText("쿠팡 정산 차액");

    await expect(
      page.locator('[data-testid="ai-mvp-capture-6-evaluation-board"]'),
    ).toBeVisible();
  });

  test("/demos/commerce-admin shows the brand picker and switches snapshot", async ({
    page,
  }) => {
    await page.goto("/demos/commerce-admin");
    const listbox = page.getByRole("listbox", { name: "브랜드 선택" });
    await expect(listbox).toBeVisible();
    const options = listbox.getByRole("option");
    const count = await options.count();
    expect(count).toBeGreaterThan(1);

    const heading = page.locator(
      '[data-testid="commerce-admin-capture-1-snapshot"] h2',
    );
    const firstHeading = await heading.textContent();
    await options.nth(1).click();
    await expect(heading).not.toHaveText(firstHeading ?? "");
  });

  test("/demos/ops-board shows the pilot picker and switches snapshot", async ({
    page,
  }) => {
    await page.goto("/demos/ops-board");
    const listbox = page.getByRole("listbox", { name: "파일럿 선택" });
    await expect(listbox).toBeVisible();
    const options = listbox.getByRole("option");
    const count = await options.count();
    expect(count).toBeGreaterThan(1);

    const heading = page.locator(
      '[data-testid="ops-board-capture-1-snapshot"] h2',
    );
    const firstHeading = await heading.textContent();
    await options.nth(1).click();
    await expect(heading).not.toHaveText(firstHeading ?? "");
  });

  test("demo contact CTA preserves the requested topic", async ({ page }) => {
    await page.goto("/demos/commerce-admin");
    await page.getByRole("link", { name: "시연 신청하기" }).click();

    await expect(page).toHaveURL(/\/contact\?topic=commerce-beta&ref=demo-commerce-admin$/);
    await expect(page.getByLabel(/문의 유형/)).toHaveValue("commerce-beta");
  });

  test("unknown detail routes render 404", async ({ page }) => {
    const missingService = await page.goto("/services/not-a-service");
    expect(missingService?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "페이지를 찾을 수 없습니다" })).toBeVisible();

    const missingInsight = await page.goto("/insights/not-an-insight");
    expect(missingInsight?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "페이지를 찾을 수 없습니다" })).toBeVisible();
  });

  test("metadata routes expose crawl policy and public URLs", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.ok()).toBeTruthy();
    const robotsText = await robots.text();
    expect(robotsText).toContain("Disallow: /api/");
    expect(robotsText).not.toContain("Disallow: /demos/");
    expect(robotsText).toContain("Sitemap: https://www.plomus.com/sitemap.xml");
    expect(robotsText).toContain("# LLMs: https://www.plomus.com/llms.txt");

    const llms = await request.get("/llms.txt");
    expect(llms.ok()).toBeTruthy();
    const llmsText = await llms.text();
    expect(llmsText).toContain("Official site: https://www.plomus.com");
    expect(llmsText).toContain("## Verified External Portfolio");
    expect(llmsText).toContain("## English Blogs");
    expect(llmsText).toContain(
      "- Easy Crochet Corner: https://crochet-blog.plomus.com/",
    );

    const manifest = await request.get("/manifest.webmanifest");
    expect(manifest.ok()).toBeTruthy();
    await expect(manifest.json()).resolves.toMatchObject({
      name: "플로머스",
      short_name: "Plomus",
      start_url: "/",
      display: "standalone",
      lang: "ko",
    });

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.ok()).toBeTruthy();
    const sitemapText = await sitemap.text();
    expect(sitemapText).toContain(
      "<loc>https://www.plomus.com/portfolio</loc>",
    );
    expect(sitemapText).toContain(
      "<loc>https://www.plomus.com/services/decisioning</loc>",
    );
    expect(sitemapText).toContain(
      "<loc>https://www.plomus.com/insights/3d-printing</loc>",
    );
    expect(sitemapText).not.toContain("/demos/");
  });

  test("home page exposes Organization JSON-LD", async ({ page }) => {
    await page.goto("/");
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(blocks.length).toBeGreaterThanOrEqual(2);

    const parsed = blocks.map((b) => JSON.parse(b));
    const org = parsed.find((entry) => entry["@type"] === "Organization");
    expect(org).toBeDefined();
    expect(org.name).toBe("플로머스");
    expect(org.founder?.name).toBe("윤승범");
    expect(org.taxID).toBe("175-06-03244");
    expect(org.address?.addressCountry).toBe("KR");
    expect(org.sameAs).toEqual(
      expect.arrayContaining([
        "https://x.com/plomus_official",
        "https://www.instagram.com/plomus_official",
        "https://www.youtube.com/@plomusmusic",
      ]),
    );
    expect(org.sameAs.some((url: string) => url.includes("linkedin.com"))).toBe(
      false,
    );

    const website = parsed.find((entry) => entry["@type"] === "WebSite");
    expect(website).toBeDefined();
    expect(website.inLanguage).toBe("ko-KR");

    const localBusiness = parsed.find(
      (entry) => entry["@type"] === "ProfessionalService",
    );
    expect(localBusiness).toBeDefined();
    expect(localBusiness.address?.addressLocality).toBe("서초구");
  });

  test("/products exposes ItemList + Breadcrumb JSON-LD", async ({ page }) => {
    await page.goto("/products");
    const parsed = (
      await page
        .locator('script[type="application/ld+json"]')
        .allTextContents()
    ).map((b) => JSON.parse(b));

    const itemList = parsed.find((e) => e["@type"] === "ItemList");
    expect(itemList).toBeDefined();
    expect(itemList.name).toBe("플로머스 라인업");
    expect(itemList.itemListElement.length).toBeGreaterThanOrEqual(5);

    const breadcrumbs = parsed.find((e) => e["@type"] === "BreadcrumbList");
    expect(breadcrumbs).toBeDefined();
    expect(breadcrumbs.itemListElement[0].name).toBe("홈");
    expect(breadcrumbs.itemListElement.at(-1).name).toBe("라인업");
  });

  test("/insights/digital-content exposes Article + Breadcrumb JSON-LD", async ({
    page,
  }) => {
    await page.goto("/insights/digital-content");
    const parsed = (
      await page
        .locator('script[type="application/ld+json"]')
        .allTextContents()
    ).map((b) => JSON.parse(b));

    const article = parsed.find((e) => e["@type"] === "Article");
    expect(article).toBeDefined();
    expect(article.headline).toContain("디지털 콘텐츠");
    expect(article.inLanguage).toBe("ko-KR");
    expect(article.author?.name).toBe("플로머스");

    const breadcrumbs = parsed.find((e) => e["@type"] === "BreadcrumbList");
    expect(breadcrumbs).toBeDefined();
    expect(breadcrumbs.itemListElement.length).toBe(3);
    expect(breadcrumbs.itemListElement[1].name).toBe("인사이트");
  });

  const productDetailRoutes = [
    {
      path: "/products/decisioning",
      heading: "AI 발주·제안 자동화",
      breadcrumbTail: "AI 발주·제안 자동화",
    },
    {
      path: "/products/commerce",
      heading: "모바일 커머스 운영 플랫폼",
      breadcrumbTail: "모바일 커머스 운영 플랫폼",
    },
    {
      path: "/products/labs",
      heading: "실험 프로젝트",
      breadcrumbTail: "실험 프로젝트",
    },
  ];

  for (const detail of productDetailRoutes) {
    test(`${detail.path} renders + breadcrumbs`, async ({ page }) => {
      const response = await page.goto(detail.path);
      expect(response?.ok()).toBeTruthy();
      await expect(
        page.getByRole("heading", { name: detail.heading, exact: true }),
      ).toBeVisible();

      const parsed = (
        await page
          .locator('script[type="application/ld+json"]')
          .allTextContents()
      ).map((b) => JSON.parse(b));
      const breadcrumbs = parsed.find((e) => e["@type"] === "BreadcrumbList");
      expect(breadcrumbs).toBeDefined();
      expect(breadcrumbs.itemListElement.at(-1).name).toBe(detail.breadcrumbTail);
    });
  }

  test("/products card 자세히 link reaches the detail page", async ({ page }) => {
    await page.goto("/products");
    await page.getByRole("link", { name: "자세히" }).first().click();
    await expect(page).toHaveURL(/\/products\/decisioning$/);
    await expect(
      page.getByRole("heading", { name: "AI 발주·제안 자동화", exact: true }),
    ).toBeVisible();
  });

  test("closed 등기견적 page redirects to the portfolio record", async ({ page }) => {
    await page.goto("/products/legal-quote");
    await expect(page).toHaveURL(/\/portfolio$/);
  });

  test("sitemap includes product detail routes", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("/products/legal-quote");
    expect(sitemap).toContain("/products/decisioning");
    expect(sitemap).toContain("/products/commerce");
    expect(sitemap).toContain("/products/labs");
  });

  test("/services/decisioning exposes Breadcrumb JSON-LD", async ({ page }) => {
    await page.goto("/services/decisioning");
    const parsed = (
      await page
        .locator('script[type="application/ld+json"]')
        .allTextContents()
    ).map((b) => JSON.parse(b));

    const breadcrumbs = parsed.find((e) => e["@type"] === "BreadcrumbList");
    expect(breadcrumbs).toBeDefined();
    expect(breadcrumbs.itemListElement.map((it: { name: string }) => it.name)).toEqual([
      "홈",
      "서비스",
      "AI 발주·제안 자동화",
    ]);
  });
});

test.describe("/links link-in-bio", () => {
  // [accessible name, /go slug, allow-listed destination]
  const storeButtons = [
    ["PLoMUS 스펙 퍼스트 (Claude 스킬 · 무료)", "skill-spec-first", "https://payhip.com/b/YBo7K"],
    ["PLoMUS UI 디자인 KR (Claude 스킬 · 무료)", "skill-ui-design-kr", "https://payhip.com/b/TvHeV"],
    ["PLoMUS 코드리뷰 KR $9.99", "skill-code-review-kr", "https://payhip.com/b/8MO4k"],
    ["PLoMUS 디지털 상품 기획·출시 점검 $9.99", "skill-digital-launch", "https://payhip.com/b/97VtD"],
    ["레진 출력 기록장 $2.99", "resin-logbook", "https://payhip.com/b/YhSPC"],
    ["Quiet Windows: Piano Evenings 듣기", "album-a-presave", "https://distrokid.com/hyperfollow/plomus/quiet-windows-piano-evenings"],
    ["Neon Overdrive: Funk, House & Synthwave 듣기", "album-b-presave", "https://distrokid.com/hyperfollow/plomus/neon-overdrive-funk-house--synthwave"],
    ["Spotify에서 PLOMUS 듣기", "spotify", "https://open.spotify.com/artist/6WwIHqURWvEgrxURFS4uTa"],
    ["Letters by the Water 듣기 · Apple Music", "letters-apple-music", "https://music.apple.com/us/album/letters-by-the-water-ep/6824894391"],
    ["Letters by the Water 듣기 · Deezer", "letters-deezer", "https://www.deezer.com/album/1126151802"],
    ["LINE 스티커·이모지 전체 보기", "line-stickers", "https://store.line.me/stickershop/author/6584850/ko"],
    ["LINE 스티커·이모지 작가 페이지", "line-emoji", "https://store.line.me/emojishop/author/12802706/ko"],
    ["LINE 스티커", "line-dubu-cat", "https://line.me/S/sticker/37065860"],
    ["Little Fixers 그림책 19권", "kdp-little-fixers", "https://www.amazon.com/dp/B0HMK8HD7D"],
    ["무료 레진 출력 사전 점검표", "resin-checklist", "https://payhip.com/b/GZ1Kx"],
    ["레진 후처리 체크리스트 $3.99", "resin-postprocess", "https://payhip.com/b/XYya6"],
    ["PLOMUS 음악 듣기", "deezer", "https://www.deezer.com/artist/421403982"],
    ["Payhip 상점 전체", "payhip-store", "https://payhip.com/PlomusCreatorUtilityHub"],
  ] as const;

  // Hub default (no incoming UTM): utm_campaign only for the buttons listed
  // below, utm_content = hubWorkId.
  const hubCampaigns: Record<string, string> = {
    "resin-logbook": "resin-logbook",
    "resin-checklist": "resin-checklist",
    "kdp-little-fixers": "little-fixers",
    "line-stickers": "line-stickers",
  };
  const hubDefault = (slug: string) =>
    `utm_source=hub&utm_medium=bio${hubCampaigns[slug] ? `&utm_campaign=${hubCampaigns[slug]}` : ""}&utm_content=P6-0006`;

  const cases: { path: string; forwarded: (slug: string) => string }[] = [
    { path: "/links", forwarded: hubDefault },
    {
      path: "/links?utm_source=x&utm_medium=social&utm_campaign=P4-line-promo",
      forwarded: () => "utm_source=x&utm_medium=social&utm_campaign=P4-line-promo",
    },
    {
      path: "/links?utm_source=x&utm_medium=bio&utm_campaign=hub&utm_content=P6-0009",
      forwarded: () => "utm_source=x&utm_medium=bio&utm_campaign=hub&utm_content=P6-0009",
    },
  ];

  for (const { path, forwarded } of cases) {
    test(`${path} renders store buttons via /go with UTM`, async ({ page }) => {
      const response = await page.goto(path);

      expect(response?.status()).toBe(200);
      // UTM query strings must survive (no redirect or rewrite drops them).
      expect(new URL(page.url()).search).toBe(new URL(path, "http://x").search);

      // New-release card is the first link on the page, above every button.
      const card = page.getByTestId("new-release").getByRole("link", { name: "최신 발매 Neon Overdrive: Funk, House & Synthwave", exact: true });
      await expect(card).toBeVisible();
      await expect(card).toHaveAttribute("href", `/go/new-release?${forwarded("new-release")}`);
      await expect(card).toHaveAttribute("target", "_blank");
      await expect(card).toHaveAttribute("rel", "noopener noreferrer");
      await expect(card).toContainText("Spotify에서 듣기");
      await expect(page.locator("main a[href]").first()).toHaveAttribute("href", `/go/new-release?${forwarded("new-release")}`);
      const cardGo = await page.request.get((await card.getAttribute("href"))!, { maxRedirects: 0 });
      expect(cardGo.status()).toBe(302);
      expect(cardGo.headers()["location"]).toBe("https://open.spotify.com/album/3qR7pUofI3hvMU3Fce62dw");

      const list = page.getByTestId("links-list");
      const items = list.getByRole("link");
      for (const [index, [name, slug]] of storeButtons.entries()) {
        const link = list.getByRole("link", { name, exact: true });
        await expect(link).toBeVisible();
        await expect(link).toHaveAttribute("href", `/go/${slug}?${forwarded(slug)}`);
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
        await expect(items.nth(index)).toHaveAccessibleName(name);
      }

      // Checklist button is shown and its /go link answers 302 to Payhip.
      const checklist = list.getByRole("link", { name: "무료 레진 출력 사전 점검표", exact: true });
      await expect(checklist).toBeVisible();
      const checklistHref = await checklist.getAttribute("href");
      const checklistGo = await page.request.get(checklistHref!, { maxRedirects: 0 });
      expect(checklistGo.status()).toBe(302);
      expect(checklistGo.headers()["location"]).toBe("https://payhip.com/b/GZ1Kx");
      // Social links stay direct.
      await expect(list.getByRole("link", { name: "YouTube PLoMUS Music", exact: true })).toHaveAttribute(
        "href",
        "https://www.youtube.com/@plomusmusic",
      );
      await expect(list.getByRole("link", { name: "홈페이지", exact: true })).toHaveAttribute(
        "href",
        "https://www.plomus.com/",
      );
    });
  }

  test("meta, OG and Twitter descriptions name what the page links to", async ({ page }) => {
    await page.goto("/links");
    const description =
      "Spotify·Apple Music 음악, Claude 스킬 4종, 레진 출력 기록장·무료 점검표, Little Fixers 그림책 19권, LINE 스티커 — PLoMUS 공식 링크 모음";
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", description);
    await expect(page.locator('meta[name="twitter:description"]')).toHaveAttribute("content", description);
  });

  test("hub next to the children's books lists no adult work", async ({ page }) => {
    await page.goto("/links");
    await expect(page.getByRole("link", { name: "Little Fixers 그림책 19권", exact: true })).toBeVisible();
    await expect(page.locator('a[href*="webtoon-hogu-escape"]')).toHaveCount(0);
    await expect(page.locator("body")).not.toContainText(/18\+|성인/);
  });

  test("unsafe incoming UTM values are not forwarded", async ({ page }) => {
    await page.goto("/links?utm_source=a%40b.com&utm_medium=bio&utm_campaign=hub");
    await expect(page.getByRole("link", { name: "Payhip 상점 전체", exact: true })).toHaveAttribute(
      "href",
      "/go/payhip-store?utm_source=hub&utm_medium=bio&utm_content=P6-0006",
    );
    await expect(page.getByRole("link", { name: "레진 출력 기록장 $2.99", exact: true })).toHaveAttribute(
      "href",
      "/go/resin-logbook?utm_source=hub&utm_medium=bio&utm_campaign=resin-logbook&utm_content=P6-0006",
    );
  });
});

test.describe("/go click redirects", () => {
  const allowed = [
    ["new-release", "https://open.spotify.com/album/3qR7pUofI3hvMU3Fce62dw"],
    ["resin-logbook", "https://payhip.com/b/YhSPC"],
    ["resin-checklist", "https://payhip.com/b/GZ1Kx"],
    ["album-a-presave", "https://distrokid.com/hyperfollow/plomus/quiet-windows-piano-evenings"],
    ["album-b-presave", "https://distrokid.com/hyperfollow/plomus/neon-overdrive-funk-house--synthwave"],
    ["kdp-little-fixers", "https://www.amazon.com/dp/B0HMK8HD7D"],
    ["line-stickers", "https://store.line.me/stickershop/author/6584850/ko"],
    ["line-emoji", "https://store.line.me/emojishop/author/12802706/ko"],
    ["line-dubu-cat", "https://line.me/S/sticker/37065860"],
    ["spotify", "https://open.spotify.com/artist/6WwIHqURWvEgrxURFS4uTa"],
    ["letters-apple-music", "https://music.apple.com/us/album/letters-by-the-water-ep/6824894391"],
    ["letters-deezer", "https://www.deezer.com/album/1126151802"],
    ["deezer", "https://www.deezer.com/artist/421403982"],
    ["payhip-store", "https://payhip.com/PlomusCreatorUtilityHub"],
    ["webtoon-hogu-escape", "https://www.webtoons.com/en/canvas/hogu-escape/list?title_no=1172921"],
  ] as const;

  for (const [slug, destination] of allowed) {
    test(`/go/${slug} answers 302 to its allow-listed destination`, async ({ request }) => {
      const response = await request.get(`/go/${slug}?utm_source=instagram&utm_medium=bio&utm_campaign=hub`, {
        maxRedirects: 0,
      });
      expect(response.status()).toBe(302);
      expect(response.headers()["location"]).toBe(destination);
      expect(response.headers()["cache-control"]).toContain("no-store");
    });
  }

  test("HEAD redirects the same way", async ({ request }) => {
    const response = await request.head("/go/deezer", { maxRedirects: 0 });
    expect(response.status()).toBe(302);
    expect(response.headers()["location"]).toBe("https://www.deezer.com/artist/421403982");
    expect((await request.head("/go/unknown", { maxRedirects: 0 })).status()).toBe(404);
  });

  for (const slug of [
    "unknown",
    "VzfuS",
    "__proto__",
    "constructor",
    "https%3A%2F%2Fevil.example",
    "%2F%2Fevil.example",
  ]) {
    test(`/go/${slug} is 404 (no open redirect)`, async ({ request }) => {
      const response = await request.get(`/go/${slug}`, { maxRedirects: 0 });
      expect(response.status()).toBe(404);
      expect(response.headers()["location"]).toBeUndefined();
    });
  }
});

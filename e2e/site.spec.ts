import { expect, test } from "@playwright/test";

const htmlRoutes = [
  { path: "/", heading: /개발팀이 없어도/ },
  { path: "/services", heading: "두 축의 서비스" },
  { path: "/services/decisioning", heading: "AI 발주·제안 자동화" },
  { path: "/services/commerce", heading: "모바일 커머스 운영 플랫폼" },
  { path: "/products", heading: "운영 중 · 베타 · Labs" },
  { path: "/about", heading: "회사 소개" },
  { path: "/contact", heading: "문의하기" },
  { path: "/insights", heading: "현장 운영 플레이북" },
  {
    path: "/insights/digital-content",
    heading: "디지털 콘텐츠 사업 1주차 실험 노트",
  },
  { path: "/privacy", heading: "개인정보처리방침" },
  { path: "/terms", heading: "이용약관" },
];

test.describe("public pages", () => {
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
    await expect(page.getByRole("heading", { name: "두 축의 서비스" })).toBeVisible();

    await primaryNav.getByRole("link", { name: "라인업" }).click();
    await expect(page).toHaveURL(/\/products$/);
    await expect(page.getByRole("heading", { name: "운영 중 · 베타 · Labs" })).toBeVisible();

    await page.getByLabel("플로머스 홈").click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("mobile menu moves to contact", async ({ page, isMobile }) => {
    test.skip(!isMobile, "Mobile menu is hidden on desktop viewports.");

    await page.goto("/");
    await page.getByLabel("메뉴 열기").click();
    await page
      .locator("details[open]")
      .getByRole("link", { name: "문의", exact: true })
      .click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { name: "문의하기" })).toBeVisible();
  });

  test("service detail pages link to the contact flow", async ({ page }) => {
    await page.goto("/services/decisioning");
    await page.getByRole("link", { name: /베타 신청하기/ }).first().click();

    await expect(page).toHaveURL(/\/contact$/);
    await expect(page.getByRole("heading", { name: "문의하기" })).toBeVisible();
    await expect(page.getByLabel(/문의 유형/)).toBeVisible();
  });

  const insightBodies = [
    {
      path: "/insights/digital-content",
      heading: "주차별 목표와 산출물",
      keyword: "ledger",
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
    });
  }

  const demoRoutes = [
    { path: "/demos/ai-mvp", heading: /자연어 요구에서 제안서 초안까지/ },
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
    });
  }

  test("/demos/startup-hub links to the 3 sibling demos", async ({ page }) => {
    await page.goto("/demos/startup-hub");
    await expect(page.getByRole("link", { name: /자연어 요구에서/ })).toHaveAttribute(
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
      page.getByRole("heading", { name: /자연어 요구에서/ }),
    ).toBeVisible();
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

    const website = parsed.find((entry) => entry["@type"] === "WebSite");
    expect(website).toBeDefined();
    expect(website.inLanguage).toBe("ko-KR");
  });
});

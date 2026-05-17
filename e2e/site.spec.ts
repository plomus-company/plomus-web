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
});

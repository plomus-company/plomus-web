import { expect, test } from "@playwright/test";

test.describe("contact flow", () => {
  test("submits the contact form when webhook delivery is not configured", async ({ page }) => {
    await page.goto("/contact");

    await page.getByLabel(/이름/).fill("E2E Tester");
    await page.getByLabel(/회사/).fill("Plomus QA");
    await page.getByLabel(/이메일/).fill("e2e@example.com");
    await page.getByLabel(/문의 유형/).selectOption("decisioning-beta");
    await page.getByLabel(/메시지/).fill("E2E 문의 전송 테스트입니다.");
    await page.getByRole("button", { name: "문의 보내기" }).click();

    await expect(page.getByRole("status")).toContainText(
      "문의가 정상적으로 접수되었습니다.",
    );
    await expect(page.getByLabel(/이름/)).toHaveValue("");
  });

  test("rejects malformed contact API requests", async ({ request }) => {
    const missingFields = await request.post("/api/contact", {
      data: { name: "E2E Tester" },
    });
    expect(missingFields.status()).toBe(400);
    await expect(missingFields.json()).resolves.toEqual({
      ok: false,
      message: "필수 항목이 누락되었습니다.",
    });

    const unsupportedTopic = await request.post("/api/contact", {
      data: {
        email: "e2e@example.com",
        message: "E2E invalid topic",
        name: "E2E Tester",
        topic: "unsupported",
      },
    });
    expect(unsupportedTopic.status()).toBe(400);
    await expect(unsupportedTopic.json()).resolves.toEqual({
      ok: false,
      message: "지원하지 않는 문의 유형입니다.",
    });
  });
});

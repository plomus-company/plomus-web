import { expect, test } from "@playwright/test";

const PID_BYTE = process.pid % 250;

function fakeIp(
  testInfo: { parallelIndex: number; retry: number },
  lane: number,
) {
  const a = (PID_BYTE + testInfo.parallelIndex) % 250;
  const b = (testInfo.retry * 16 + lane) % 250 + 1;
  return `10.42.${a}.${b}`;
}

test.describe("contact flow", () => {
  test("submits the contact form when webhook delivery is not configured", async ({
    page,
  }, testInfo) => {
    await page.setExtraHTTPHeaders({ "X-Forwarded-For": fakeIp(testInfo, 0) });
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

  test("rejects malformed contact API requests", async ({ request }, testInfo) => {
    const headers = { "X-Forwarded-For": fakeIp(testInfo, 1) };
    const invalidJson = await request.post("/api/contact", {
      data: Buffer.from("{not-json"),
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
    });
    expect(invalidJson.status()).toBe(400);
    await expect(invalidJson.json()).resolves.toEqual({
      ok: false,
      message: "잘못된 요청 형식입니다.",
    });

    const missingFields = await request.post("/api/contact", {
      data: { name: "E2E Tester" },
      headers,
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
      headers,
    });
    expect(unsupportedTopic.status()).toBe(400);
    await expect(unsupportedTopic.json()).resolves.toEqual({
      ok: false,
      message: "지원하지 않는 문의 유형입니다.",
    });
  });

  test("prefills valid contact topics from the URL and ignores invalid ones", async ({
    page,
  }) => {
    const topic = page.getByLabel(/문의 유형/);

    await page.goto("/contact?topic=commerce-beta");
    await expect(topic).toHaveValue("commerce-beta");

    await page.goto("/contact?topic=unsupported");
    await expect(topic).toHaveValue("");
  });

  test("surfaces contact submission API errors in the form", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({
        status: 502,
        contentType: "application/json",
        body: JSON.stringify({
          ok: false,
          message: "웹훅 전달에 실패했습니다.",
        }),
      });
    });

    await page.goto("/contact");
    await page.getByLabel(/이름/).fill("E2E Tester");
    await page.getByLabel(/이메일/).fill("e2e@example.com");
    await page.getByLabel(/문의 유형/).selectOption("partnership");
    await page.getByLabel(/메시지/).fill("에러 표시 확인용 문의입니다.");
    await page.getByRole("button", { name: "문의 보내기" }).click();

    await expect(page.getByRole("status")).toContainText(
      "전송에 실패했습니다. 웹훅 전달에 실패했습니다.",
    );
    await expect(page.getByRole("button", { name: "문의 보내기" })).toBeEnabled();
  });

  test("rate-limits repeated contact submissions from the same IP", async ({
    request,
  }, testInfo) => {
    const ip = fakeIp(testInfo, 2);
    const payload = {
      name: "Rate Tester",
      email: "rate@example.com",
      topic: "other",
      message: "rate limit probe",
    };
    const max = 5;

    for (let i = 0; i < max; i += 1) {
      const response = await request.post("/api/contact", {
        data: payload,
        headers: { "X-Forwarded-For": ip },
      });
      expect(response.status(), `request ${i + 1} should pass`).toBe(200);
    }

    const limited = await request.post("/api/contact", {
      data: payload,
      headers: { "X-Forwarded-For": ip },
    });
    expect(limited.status()).toBe(429);
    expect(limited.headers()["retry-after"]).toMatch(/^\d+$/);
    await expect(limited.json()).resolves.toEqual({
      ok: false,
      message: "요청이 너무 잦습니다. 잠시 후 다시 시도해 주세요.",
    });
  });

  test("uses the first forwarded IP address for rate limiting", async ({
    request,
  }, testInfo) => {
    const firstIp = fakeIp(testInfo, 3);
    const payload = {
      name: "Forwarded Tester",
      email: "forwarded@example.com",
      topic: "other",
      message: "forwarded chain rate limit probe",
    };

    for (let i = 0; i < 5; i += 1) {
      const response = await request.post("/api/contact", {
        data: payload,
        headers: { "X-Forwarded-For": `${firstIp}, 203.0.113.${i + 1}` },
      });
      expect(response.status(), `request ${i + 1} should pass`).toBe(200);
    }

    const limited = await request.post("/api/contact", {
      data: payload,
      headers: { "X-Forwarded-For": `${firstIp}, 198.51.100.25` },
    });

    expect(limited.status()).toBe(429);
  });
});

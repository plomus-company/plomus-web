import { expect, test } from "./fixtures/isolated";

const REQUEST_KEY = "2f91390e-3a35-4e77-aef8-84e85d421f17";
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
  test("rejects an unconfigured real API and preserves contact inputs", async ({
    page,
  }, testInfo) => {
    await page.setExtraHTTPHeaders({ "X-Forwarded-For": fakeIp(testInfo, 0) });
    await page.goto("/contact");

    await page.getByLabel(/이름/).fill("E2E Tester");
    await page.getByLabel(/회사/).fill("Plomus QA");
    await page.getByLabel(/이메일/).fill("e2e@example.com");
    await page.getByLabel(/문의 유형/).selectOption("decisioning-beta");
    await page.getByLabel(/메시지/).fill("E2E 문의 전송 테스트입니다.");
    const response = page.waitForResponse((response) => response.url().endsWith("/api/contact"));
    await page.getByRole("button", { name: "문의 보내기" }).click();
    expect((await response).status()).toBe(503);
    await expect(page.getByRole("status")).toContainText("현재 문의를 접수할 수 없습니다.");
    await expect(page.getByLabel(/이름/)).toHaveValue("E2E Tester");
    await expect(page.getByLabel(/메시지/)).toHaveValue("E2E 문의 전송 테스트입니다.");
    await expect(page.getByRole("button", { name: "문의 보내기" })).toBeEnabled();
  });

  test("resets only after explicit mocked delivery success", async ({ page }) => {
    let requests = 0;
    await page.route("**/api/contact", async (route) => {
      requests += 1;
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: true, accepted: true, delivery: "complete", channels: { sheets: "confirmed" } }) });
    });
    await page.goto("/contact");
    await page.getByLabel(/이름/).fill("Synthetic Tester");
    await page.getByLabel(/이메일/).fill("qa@example.invalid");
    await page.getByLabel(/문의 유형/).selectOption("other");
    await page.getByLabel(/메시지/).fill("Synthetic UI-only inquiry");
    await page.getByRole("button", { name: "문의 보내기" }).click();
    await expect(page.getByRole("status")).toContainText("문의가 정상적으로 접수되었습니다.");
    await expect(page.getByLabel(/이름/)).toHaveValue("");
    expect(requests).toBe(1);
  });

  for (const status of [200, 503]) {
    test(`locks the draft until delayed ${status} response`, async ({ page }) => {
      let release!: () => void;
      const gate = new Promise<void>(resolve => { release = resolve; });
      let requests = 0;
      await page.route("**/api/contact", async route => {
        requests++;
        await gate;
        await route.fulfill({ status, contentType: "application/json", body: JSON.stringify(status === 200
          ? { ok: true, accepted: true, delivery: "complete", channels: { sheets: "confirmed" } }
          : { ok: false, accepted: false, delivery: "not_started", message: "Synthetic unavailable" }) });
      });
      await page.goto("/contact");
      await page.getByLabel(/이름/).fill("Synthetic Tester");
      await page.getByLabel(/이메일/).fill("qa@example.invalid");
      await page.getByLabel(/문의 유형/).selectOption("other");
      await page.getByLabel(/메시지/).fill("Original inquiry");
      await page.getByRole("button", { name: "문의 보내기" }).click();
      try {
        for (const name of [/이름/, /회사/, /이메일/, /문의 유형/, /메시지/]) {
          await expect(page.getByLabel(name)).toBeDisabled();
        }
        await expect(page.getByLabel(/메시지/)).toHaveValue("Original inquiry");
      } finally {
        release();
      }
      await expect(page.getByLabel(/메시지/)).toBeEnabled();
      await expect(page.getByLabel(/메시지/)).toHaveValue(status === 200 ? "" : "Original inquiry");
      expect(requests).toBe(1);
    });
  }

  test("preserves inputs for a mocked 2xx business failure", async ({ page }) => {
    await page.route("**/api/contact", async (route) => {
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ ok: false, message: "Synthetic failure" }) });
    });
    await page.goto("/contact");
    await page.getByLabel(/이름/).fill("Synthetic Tester");
    await page.getByLabel(/이메일/).fill("qa@example.invalid");
    await page.getByLabel(/문의 유형/).selectOption("other");
    await page.getByLabel(/메시지/).fill("Keep this input");
    await page.getByRole("button", { name: "문의 보내기" }).click();
    await expect(page.getByRole("status")).toContainText("Synthetic failure");
    await expect(page.getByLabel(/메시지/)).toHaveValue("Keep this input");
  });

  test("uncertain retry stays local with no second request, retaining input", async ({ page }) => {
    const sent: Array<{ action?: string; key?: string }> = [];
    await page.route("**/api/contact", async route => {
      const headers = route.request().headers();
      sent.push({ action: headers["x-contact-action"], key: headers["idempotency-key"] });
      await route.fulfill({ status: 202, contentType: "application/json", body: JSON.stringify({ ok: false, delivery: "needs_review", message: "담당자의 확인이 필요합니다." }) });
    });
    await page.goto("/contact");
    await page.getByLabel(/이름/).fill("Synthetic Tester");
    await page.getByLabel(/이메일/).fill("qa@example.invalid");
    await page.getByLabel(/문의 유형/).selectOption("other");
    await page.getByLabel(/메시지/).fill("Preserve uncertain inquiry");
    await page.getByRole("button", { name: "문의 보내기" }).click();
    await expect(page.getByRole("status")).toContainText("담당자의 확인");
    await page.getByRole("button", { name: "재전송 중단 · 확인 필요" }).click();
    await expect(page.getByRole("status")).toContainText("자동 재전송하지 않았습니다.");
    expect(sent).toHaveLength(1);
    expect(sent[0].action).toBe("submit");
    expect(sent[0].key).toMatch(/^[0-9a-f-]{36}$/i);
    await expect(page.getByLabel(/메시지/)).toHaveValue("Preserve uncertain inquiry");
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
      ok: false, accepted: false, delivery: "not_started",
      message: "잘못된 요청 형식입니다.",
    });

    const missingFields = await request.post("/api/contact", {
      data: { name: "E2E Tester" },
      headers,
    });
    expect(missingFields.status()).toBe(400);
    await expect(missingFields.json()).resolves.toEqual({
      ok: false, accepted: false, delivery: "not_started",
      message: "입력 항목을 확인해 주세요.",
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
      ok: false, accepted: false, delivery: "not_started",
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
      "웹훅 전달에 실패했습니다.",
    );
    await expect(page.getByRole("button", { name: "재전송 중단 · 확인 필요" })).toBeEnabled();
    await expect(page.getByLabel(/메시지/)).toHaveValue("에러 표시 확인용 문의입니다.");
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
        headers: { "Idempotency-Key": REQUEST_KEY, "X-Forwarded-For": ip },
      });
      expect(response.status(), `request ${i + 1} is not rate-limited but has no delivery channel`).toBe(503);
      await expect(response.json()).resolves.toMatchObject({ ok: false });
    }

    const limited = await request.post("/api/contact", {
      data: payload,
      headers: { "Idempotency-Key": REQUEST_KEY, "X-Forwarded-For": ip },
    });
    expect(limited.status()).toBe(429);
    expect(limited.headers()["retry-after"]).toMatch(/^\d+$/);
    await expect(limited.json()).resolves.toEqual({
      ok: false, accepted: false, delivery: "not_started",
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
        headers: { "Idempotency-Key": REQUEST_KEY, "X-Forwarded-For": `${firstIp}, 203.0.113.${i + 1}` },
      });
      expect(response.status(), `request ${i + 1} is not rate-limited but has no delivery channel`).toBe(503);
      await expect(response.json()).resolves.toMatchObject({ ok: false });
    }

    const limited = await request.post("/api/contact", {
      data: payload,
      headers: { "Idempotency-Key": REQUEST_KEY, "X-Forwarded-For": `${firstIp}, 198.51.100.25` },
    });

    expect(limited.status()).toBe(429);
  });
});

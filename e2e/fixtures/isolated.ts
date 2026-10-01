import { test as base, expect } from "@playwright/test";

// Browser traffic guard is separate from the server-side outbound deny preload.
export const test = base.extend<{ networkBoundary: void }>({
  networkBoundary: [async ({ context, baseURL }, use) => {
    if (!baseURL || new URL(baseURL).hostname !== "127.0.0.1") {
      throw new Error("E2E requires the isolated loopback server");
    }
    const origin = new URL(baseURL).origin;
    await context.route("**/*", async (route) => {
      if (new URL(route.request().url()).origin === origin) await route.continue();
      else await route.abort("blockedbyclient");
    });
    await use();
  }, { auto: true }],
});
export { expect };

import { expect, test } from "./fixtures/isolated";

test("Open Graph image renders Korean text in the offline production build", async ({ request }) => {
  const response = await request.get("/opengraph-image");

  expect(response.ok()).toBeTruthy();
  expect(response.headers()["content-type"]).toBe("image/png");
  expect(await response.body()).toMatchSnapshot("opengraph-image.png", { maxDiffPixels: 100 });
});

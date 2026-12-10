import { expect, test } from "@playwright/test";

// A build without a release APP_VERSION must stay out of search engines.
const expectRelease = process.env.E2E_EXPECT_RELEASE === "1";

test("home page renders and is reachable", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: "Vinci Eco Drive" })).toBeVisible();
});

test("health endpoint returns the compact contract body", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.status()).toBe(200);
  const body = await response.text();
  expect(body).toMatch(/^\{"status":"ok","version":"[^"]+"\}$/);
  if (process.env.E2E_EXPECT_VERSION) {
    expect(body).toBe(`{"status":"ok","version":"${process.env.E2E_EXPECT_VERSION}"}`);
  }
});

test("indexing is closed outside a release build", async ({ page, request }) => {
  const robots = await (await request.get("/robots.txt")).text();
  const response = await page.goto("/");
  const meta = await page.locator('meta[name="robots"]').getAttribute("content");
  const header = response?.headers()["x-robots-tag"];
  if (expectRelease) {
    expect(robots).toContain("Allow: /");
    expect(meta).toContain("index");
    expect(meta).not.toContain("noindex");
    expect(header).toBeUndefined();
  } else {
    expect(robots).toContain("Disallow: /");
    expect(meta).toContain("noindex");
    expect(header).toContain("noindex");
  }
});

test("security headers are present", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-powered-by"]).toBeUndefined();
});

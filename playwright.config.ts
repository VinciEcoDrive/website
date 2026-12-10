import { defineConfig, devices } from "@playwright/test";

/**
 * End-to-end tests (e2e/).
 * - Without PLAYWRIGHT_BASE_URL: serves the standalone production build on port 3000
 *   (run `pnpm build` first; see scripts/start-standalone.sh).
 * - With PLAYWRIGHT_BASE_URL: runs against a server that is already up, typically
 *   the Docker container in CI.
 * E2E_EXPECT_RELEASE=1 flips the indexing assertions for a release build.
 */
const externalBaseURL = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = externalBaseURL ?? "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: externalBaseURL
    ? undefined
    : {
        command: "sh scripts/start-standalone.sh",
        url: `${baseURL}/api/health`,
        reuseExistingServer: !process.env.CI,
        timeout: 60_000,
      },
});

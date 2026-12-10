import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

/**
 * Guard: /api/health must stay out of any proxy.ts (middleware) matcher: it is probed by
 * Docker, ved-deployer and the CI smoke test, with no cookies, auth or locale handling.
 */
describe("proxy matcher", () => {
  it("does not capture /api/health", async () => {
    if (!existsSync("proxy.ts")) return; // no proxy: nothing can intercept the endpoint
    // Computed specifier: proxy.ts does not exist yet, so a static import would not typecheck.
    const specifier = ["..", "proxy"].join("/");
    const { config } = (await import(/* @vite-ignore */ specifier)) as { config?: { matcher?: unknown } };
    const entries = [config?.matcher ?? []].flat();
    for (const entry of entries) {
      const source = typeof entry === "string" ? entry : (entry as { source: string }).source;
      // Next matchers are path-to-regexp patterns; the negative-lookahead form is a plain regex.
      expect(new RegExp(`^${source}$`).test("/api/health"), `matcher ${source}`).toBe(false);
    }
  });
});

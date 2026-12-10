import { afterEach, describe, expect, it, vi } from "vitest";
import { GET } from "./route";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("GET /api/health", () => {
  it("returns the exact compact body ved-deployer greps", async () => {
    vi.stubEnv("APP_VERSION", "1.2.3");
    const response = GET();
    expect(response.status).toBe(200);
    expect(await response.text()).toBe('{"status":"ok","version":"1.2.3"}');
  });

  it("reports the preprod version and is never cached", async () => {
    vi.stubEnv("APP_VERSION", "main-abc1234");
    const response = GET();
    expect(await response.json()).toEqual({ status: "ok", version: "main-abc1234" });
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("reports dev when no version is baked in", async () => {
    vi.stubEnv("APP_VERSION", "");
    expect(await GET().json()).toEqual({ status: "ok", version: "dev" });
  });
});

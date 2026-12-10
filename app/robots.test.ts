import { afterEach, describe, expect, it, vi } from "vitest";
import robots from "./robots";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("robots.txt", () => {
  it("blocks everything outside a release build", () => {
    vi.stubEnv("APP_VERSION", "main-abc1234");
    expect(robots().rules).toEqual({ userAgent: "*", disallow: "/" });
  });

  it("allows crawlers on a release build", () => {
    vi.stubEnv("APP_VERSION", "1.0.0");
    expect(robots().rules).toEqual({ userAgent: "*", allow: "/" });
  });
});

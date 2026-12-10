import { describe, expect, it } from "vitest";
import { getVersion, isRelease } from "./release";

describe("getVersion", () => {
  it("falls back to dev when APP_VERSION is missing or blank", () => {
    expect(getVersion({})).toBe("dev");
    expect(getVersion({ APP_VERSION: "  " })).toBe("dev");
  });

  it("returns the trimmed APP_VERSION", () => {
    expect(getVersion({ APP_VERSION: " 1.2.3 " })).toBe("1.2.3");
    expect(getVersion({ APP_VERSION: "main-abc1234" })).toBe("main-abc1234");
  });
});

describe("isRelease", () => {
  it("accepts plain X.Y.Z versions only", () => {
    expect(isRelease("0.1.0")).toBe(true);
    expect(isRelease("12.34.56")).toBe(true);
  });

  it.each(["dev", "main-abc1234", "1.2.3-rc.1", "v1.2.3", "1.2", ""])("rejects %j", (version) => {
    expect(isRelease(version)).toBe(false);
  });
});

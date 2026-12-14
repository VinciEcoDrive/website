import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";

function scope(target: "checks" | "image", paths: string[]): string {
  return execFileSync("bash", ["scripts/changed-scope.sh", target], {
    input: paths.join("\n"),
    encoding: "utf8",
  }).trim();
}

describe("changed-scope.sh", () => {
  it("skips documentation and repository metadata", () => {
    const paths = ["README.md", "docs/DEVOPS.md", ".claude/settings.json", ".github/CODEOWNERS"];
    expect(scope("checks", paths)).toBe("skip");
    expect(scope("image", paths)).toBe("skip");
  });

  it("runs the checks for tests but does not rebuild the image", () => {
    const paths = ["lib/release.test.ts", "e2e/smoke.spec.ts"];
    expect(scope("checks", paths)).toBe("run");
    expect(scope("image", paths)).toBe("skip");
  });

  it.each(["app/page.tsx", "content/news.md", "Dockerfile", "package.json", ".github/workflows/release.yml"])(
    "rebuilds for %s",
    (path) => {
      expect(scope("image", ["README.md", path])).toBe("run");
    },
  );

  it("runs when the list of changes is empty", () => {
    expect(scope("image", [])).toBe("run");
  });
});

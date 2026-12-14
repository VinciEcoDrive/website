#!/usr/bin/env bash
# Reads changed paths on stdin and prints "skip" when none of them can affect the
# target, "run" otherwise. Unknown paths and an empty list always print "run".
#   checks: typecheck, unit tests and build in ci.yml
#   image:  preprod image build and deploy in release.yml
set -euo pipefail

target="${1:-}"
if [[ "$target" != "checks" && "$target" != "image" ]]; then
  echo "usage: $0 <checks|image>" >&2
  exit 2
fi

seen=false
while IFS= read -r path || [[ -n "$path" ]]; do
  [[ -z "$path" ]] && continue
  seen=true

  # Documentation and repository metadata. Only root-level Markdown is ignored:
  # Markdown in a subfolder could be site content.
  case "$path" in
    docs/* | .claude/* | LICENSE | .github/CODEOWNERS | .github/ISSUE_TEMPLATE/* | .github/pull_request_template.md) continue ;;
    */*) ;;
    *.md) continue ;;
  esac

  # Tests and tooling never end up in the image.
  if [[ "$target" == "image" ]]; then
    case "$path" in
      e2e/* | *.test.ts | *.test.tsx | vitest.config.mts | playwright.config.ts | biome.jsonc) continue ;;
      .github/dependabot.yml | .github/workflows/ci.yml | .github/workflows/codeql.yml) continue ;;
    esac
  fi

  echo run
  exit 0
done

if [[ "$seen" == "true" ]]; then echo skip; else echo run; fi

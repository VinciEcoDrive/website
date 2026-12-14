---
paths:
  - ".github/**"
  - "scripts/changed-scope.sh"
---

# CI and delivery

- `PR title` and `Quality` are required checks, matched by job name: never rename them, and never add `paths` filters or a job-level `if` to `Quality` on pull requests (a filtered workflow stays pending; skip steps instead).
- What may be skipped lives in `scripts/changed-scope.sh`, covered by `lib/changed-scope.test.ts`. Unknown paths must run.
- Keep workflows cheap: `concurrency`, `timeout-minutes`, no new matrix or extra trigger without a reason.
- Deploy credentials are environment secrets, never repository secrets: a workflow on any branch can read the latter.
- Declare `permissions` explicitly on every workflow, read-only by default.
- The image is signed for `release.yml` on `refs/heads/main`: renaming the workflow or deploying from another ref breaks the VPS verification (docs/DEVOPS.md).

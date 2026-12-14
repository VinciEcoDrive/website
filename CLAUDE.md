# VED website

Public site of Vinci Eco Drive (vinciecodrive.fr). Next.js (App Router), strict TypeScript, Tailwind 4 + shadcn/ui (Base UI), pnpm.

## Commands

```bash
pnpm dev          # dev server
pnpm lint         # Biome (pnpm format to fix)
pnpm typecheck    # next typegen + tsc
pnpm test         # Vitest
pnpm build        # standalone build (APP_VERSION=main-abc1234 to simulate preprod)
pnpm test:e2e     # Playwright against the standalone build (or PLAYWRIGHT_BASE_URL)
```

Node 24 (`.nvmrc`), pnpm via corepack (`packageManager`).

## Workflow

Full flow in [CONTRIBUTING.md](CONTRIBUTING.md).

- Start from the issue (`gh issue view <n>`): its "Done when" list is the spec. Plan before anything bigger than a small fix.
- Branch from `origin/main` (`feat/`, `fix/`, `docs/`, `chore/`, `ci/`), never commit on `main`.
- Before a PR: `pnpm lint && pnpm typecheck && pnpm test` (plus `pnpm build && pnpm test:e2e` for pages or routing), then `/code-review`.
- Push, PR and merge only when asked. Paths in [.github/CODEOWNERS](.github/CODEOWNERS) need a maintainer's approval: never bypass it.

## Rules

- Everything in the repo is in English (code, comments, docs, commits, UI copy unless stated otherwise).
- Conventional Commits; the PR title is checked by CI and drives release-please. Squash-merge PRs (one Conventional Commit per PR on `main`).
- `main` → preprod automatically; merging the release-please PR → tag `vX.Y.Z` → prod. No `dev` branch.
- No secrets in the repo. CI secrets live in GitHub Secrets; deploy jobs are gated by the variables `DEPLOIEMENT_PREPROD` / `DEPLOIEMENT_VPS`.
- Only releases are indexable: `lib/release.ts` closes indexing (metadata, `X-Robots-Tag`, `robots.txt`) unless `APP_VERSION` is `X.Y.Z`.
- `/api/health` must stay outside any `proxy.ts` matcher (guarded by `lib/health-matcher.test.ts`) and keep returning `{"status":"ok","version":"<APP_VERSION>"}`.
- Do not add shadcn components with `pnpm dlx shadcn` blindly: check that `lib/utils.ts` still uses clsx + tailwind-merge (see learnings).

## More

- Deployment contract with the VPS: [docs/DEVOPS.md](docs/DEVOPS.md)
- Pitfalls: [.claude/learnings.md](.claude/learnings.md)

# Learnings

- shadcn init (base-nova) generated `lib/utils.ts` as `export { cn } from "cn"` (an unrelated npm package) and components importing from `"cn"`; replace with the standard clsx + tailwind-merge helper and drop the `cn` dependency.
- shadcn init also wrote a self-referential `--font-sans: var(--font-sans)` in `globals.css`; use a real font stack.
- Vitest config must be `vitest.config.mts` (the package is CJS, a `.ts` config triggers an ESM warning).
- Local Node: `source ~/.nvm/nvm.sh && nvm use 24.19.0` (Docker/.nvmrc use 24.22.2); pnpm comes from corepack.
- Read-only container: `/tmp` and `/app/.next/cache` as plain `--tmpfs` are root-owned and fail for the non-root user; mount them with `uid=<runtime uid>,mode=1777`.
- A PR opened by `GITHUB_TOKEN` (release-please) does not trigger CI: set the optional `RELEASE_PLEASE_TOKEN` secret, or let an admin merge the release PR.
- `git filter-repo` removes the `origin` remote (re-add it before pushing). A force-push does not purge `refs/pull/*` on GitHub: if secrets were in old PRs, recreate the repo.
- The legacy Vercel project belongs to a former contributor's personal account; `vercel.json` disables Git deployments, we cannot manage that project.
- Scan history with gitleaks (`gitleaks git --log-opts=--all`); a hand-written regex missed a legacy API key.
- `biome format` also rewrites Markdown and breaks YAML frontmatter: keep rules and issue templates out of `files.includes` (`biome.jsonc`).
- `PUT orgs/<org>/teams/<team>/memberships/<user>` without `role=maintainer` sets `member`: on a team you just created, this removes your own right to manage it.
- GitHub reads CODEOWNERS from the base branch: the PR that adds or changes it is judged by the old file, so test the review gate on a later PR.

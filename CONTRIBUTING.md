# Contributing

How a change goes from an idea to production. It is the same with or without Claude Code.

## The flow

1. **Issue.** Open one with the Feature or Bug template. "Done when" is the spec; a typo fix needs no issue.
2. **Branch** from an up-to-date `main`: `feat/…`, `fix/…`, `docs/…`, `chore/…`, `ci/…`.
3. **Plan, then build.** For anything bigger than a small fix, agree on the plan first (in Claude Code: plan mode).
4. **Check locally:** `pnpm lint && pnpm typecheck && pnpm test`, plus `pnpm build && pnpm test:e2e` when pages or routing change.
5. **Pull request** into `main`, titled as a Conventional Commit. The `PR title` and `Quality` checks must pass.
6. **Review.** A change to a path listed in [CODEOWNERS](.github/CODEOWNERS) needs the approval of a `web-maintainers` member. Other changes can be merged on green checks.
7. **Squash and merge.** `main` is deployed to <https://preprod.vinciecodrive.fr>: check your change there.
8. **Release.** A maintainer merges the release-please PR, then approves the `production` deployment in GitHub Actions.

A broken release is fixed by a new release, or by redeploying a previous version:

```bash
gh workflow run release.yml --ref main -f version=vX.Y.Z
```

## With Claude Code

The repository ships its own setup: [CLAUDE.md](CLAUDE.md) (rules), `.claude/rules/` (area rules) and `.claude/settings.json` (checks run without prompting; pushing, merging and changing GitHub settings ask first).

A typical session: `gh issue view 12`, plan mode, implement, `/code-review`, then ask Claude to commit and open the PR. One task per session.

## Who can do what

| Action                                      | Who                      |
| ------------------------------------------- | ------------------------ |
| Branch, open a PR, merge unowned paths      | anyone with write access |
| Approve code-owned paths, approve a release | `web-maintainers`        |
| Bypass the protection (emergencies)         | repository admins        |

Pipeline and server details: [docs/DEVOPS.md](docs/DEVOPS.md).

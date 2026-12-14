# DevOps

How the VED site is built, released and handed over to the VPS.

## Flow

```
PR            → ci.yml: PR title, Quality (lint/typecheck/test/build)
push on main  → release.yml: release-please PR + image main-<sha7> → preprod
merge release → tag vX.Y.Z → image X.Y.Z (signed) → production
```

There is no `dev` branch. Pull requests are squash-merged with a Conventional Commits title. The contributor flow is in [CONTRIBUTING.md](../CONTRIBUTING.md).

A push that only touches docs, tests or repository metadata builds and deploys nothing (`scripts/changed-scope.sh`), so preprod can report an older `main-<sha7>` than the head of `main`. If the previous run failed, re-run that run: a later docs-only push does not retry it.

## Governance

- `main`: pull request required, `PR title` and `Quality` green, linear history, squash only. Paths in [CODEOWNERS](../.github/CODEOWNERS) need a `web-maintainers` approval. Repository admins can bypass.
- `production` environment: a `web-maintainers` member approves each deployment, from `main` only.
- `preprod` environment: deploys from `main` only.
- Deploy credentials are environment secrets: a workflow on another branch cannot read them.
- Security: Dependabot (monthly, grouped), secret scanning with push protection, CodeQL.
- Actions: standard runners are free on this public repository and do not use the account's included minutes. That changes if it becomes private.
- Release PR: opened with `GITHUB_TOKEN`, its checks do not run, so an admin merges it with the bypass. Setting `RELEASE_PLEASE_TOKEN` removes that need.

## Image contract (for ved-infra)

| Item           | Value                                                                                                                             |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Image          | `ghcr.io/vinciecodrive/ved-site` (private, `linux/amd64` + `linux/arm64`)                                                         |
| Tags           | `X.Y.Z` (release, no `v`), `main-<sha7>` (preprod)                                                                                |
| Container port | `3000`                                                                                                                            |
| Health         | `GET /api/health` → `{"status":"ok","version":"<APP_VERSION>"}`                                                                   |
| Version        | `APP_VERSION` is baked into the image: `X.Y.Z`, `main-<sha7>` or `dev`                                                            |
| User           | non-root (`node`, uid 1000 in the image)                                                                                          |
| Filesystem     | works with a read-only root; `/tmp` and `/app/.next/cache` must be tmpfs writable by the runtime uid (e.g. `uid=<uid>,mode=1777`) |
| Healthcheck    | built into the image (node fetch on `/api/health`)                                                                                |

`/api/health` must be reachable without authentication from the proxy. The deployer must probe the exact version it deployed (`X.Y.Z` or `main-<sha7>`).

## Environments

| Environment | URL                                | Access                                                              | Status                                      |
| ----------- | ---------------------------------- | ------------------------------------------------------------------- | ------------------------------------------- |
| preprod     | `https://preprod.vinciecodrive.fr` | oauth2-proxy + SSO (any active SSO account); `/api/health` exempted | Online on the VPS (ved-infra phase S2)      |
| production  | `https://vinciecodrive.fr`         | public (`www` redirects 301 to the apex)                            | `v1.0.0` on the VPS; apex DNS not moved yet |

The preprod public smoke test (`PUBLIC_URL_PREPROD`) works because `/api/health` is exempted from the SSO: it answers `200` with `{"status":"ok","version":"main-<sha7>"}`. Everything else on the preprod redirects to the SSO login.

### Production go-live order

ved-infra phase S3 (`ved_site` role, account `ved-site`) is applied. Steps 1 and 2 are done: `v1.0.0` was deployed on 2026-12-10. The public domain still serves the previous site until S6.

1. Set the production secrets `VPS_USER` (`ved-site`) and `VPS_SSH_KEY` (private key `~/.ssh/ved_site_deploy`, forced command `ved-deployer`). `VPS_HOST` and `VPS_SSH_HOST_KEY` are shared with the preprod.
2. Only then set `DEPLOIEMENT_VPS=actif` and merge the release-please PR: the tag `vX.Y.Z` triggers the first production deployment.
3. ved-infra has no initial version: this pipeline deploys the first release. The public site does not answer right after it; ved-infra then re-runs `--tags ved_site` to install the nginx site.
4. At S6 the apex DNS moves from Vercel to the VPS (the certificate for apex + `www` is already issued via DNS-01); set `PUBLIC_URL=https://vinciecodrive.fr` at that point, not before. The ved-ops `site` probe stays off until S6.

`ved-deployer` accepts `deploy vX.Y.Z` (`^v([0-9]+\.[0-9]+\.[0-9]+)$`; pre-releases such as `v1.0.0-rc1` are refused) and pulls `ghcr.io/vinciecodrive/ved-site:X.Y.Z`. It verifies the cosign signature, runs `up`, then probes `http://127.0.0.1:3007/api/health` and requires `"status":"ok"` and `"version":"X.Y.Z"`. It rolls back automatically on failure, which fails the deploy job.

### Signature

Images are signed by digest with cosign (keyless). Verify with:

```bash
cosign verify ghcr.io/vinciecodrive/ved-site@<digest> \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/VinciEcoDrive/website/\.github/workflows/release\.yml@refs/heads/main$'
```

The expected identity is `release.yml` on `refs/heads/main`: an image built by a run on a tag ref (`refs/tags/...`) is refused. The release flow satisfies this (the push on `main` that merges the release PR builds and signs the image). For a manual redeploy, run `gh workflow run release.yml --ref main -f version=vX.Y.Z`, never with `--ref vX.Y.Z`.

### Runtime configuration

The container needs no runtime variable or secret: `APP_VERSION`, `PORT`, `HOSTNAME` and `NODE_ENV` are baked into the image. An empty `.env` on the VPS is correct.

### Deploy command

The deploy job runs, over SSH with a pinned host key:

```
deploy <vX.Y.Z | main-<sha7>>
```

Releases are passed with the `v` prefix (the image tag has none); preprod passes `main-<sha7>` as is. `ved-deployer` must accept both forms.

## GitHub configuration (set by a maintainer)

Variables (deploy jobs are skipped until set to `actif`):

- `DEPLOIEMENT_PREPROD` — enables the preprod deploy
- `DEPLOIEMENT_VPS` — enables the production deploy
- `PUBLIC_URL_PREPROD`, `PUBLIC_URL` — optional, enable the public smoke test after a deploy

Secrets:

- `VPS_HOST`, `VPS_SSH_HOST_KEY` — repository secrets, shared
- `VPS_USER`, `VPS_SSH_KEY` — environment `production` only
- `VPS_USER_PREPROD`, `VPS_SSH_KEY_PREPROD` — environment `preprod` only
- `RELEASE_PLEASE_TOKEN` — optional PAT / GitHub App token so the release PR triggers CI (a PR opened with `GITHUB_TOKEN` does not)

Settings: "Allow GitHub Actions to create and approve pull requests" (organization and repository), environments `preprod` and `production`.

### Preprod setup

Secret values are typed by a maintainer, never committed. `gh secret set NAME` without `--body` prompts for the value.

```bash
gh variable set DEPLOIEMENT_PREPROD --body actif
gh variable set PUBLIC_URL_PREPROD --body https://preprod.vinciecodrive.fr
gh api -X PUT repos/VinciEcoDrive/website/environments/preprod
gh api -X PUT repos/VinciEcoDrive/website/environments/production
gh secret set VPS_HOST
gh secret set VPS_SSH_HOST_KEY < <(ssh-keyscan -t ed25519 <vps-host> 2>/dev/null)   # check the fingerprint out of band
gh secret set VPS_USER_PREPROD --env preprod --body ved-site-preprod
gh secret set VPS_SSH_KEY_PREPROD --env preprod < ~/.ssh/ved_site_preprod_deploy
gh secret set VPS_USER --env production --body ved-site
gh secret set VPS_SSH_KEY --env production < ~/.ssh/ved_site_deploy
```

The environments also need their protection rules (see Governance): both restricted to `main`, `production` with required reviewers.

Redeploying an existing preprod image without a new commit: `gh workflow run release.yml -f version=main-<sha7>`.

## Versioning and indexing

`lib/release.ts` treats a build as a release only when `APP_VERSION` matches `X.Y.Z`. Anything else is `noindex` (page metadata, `X-Robots-Tag`, `robots.txt`). A `X.Y.Z` build sets no `noindex` anywhere (checked with `APP_VERSION=1.0.0 pnpm build`: no `X-Robots-Tag`, `index, follow`, `Allow: /`).

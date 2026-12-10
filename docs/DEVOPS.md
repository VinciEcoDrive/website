# DevOps

How the VED site is built, released and handed over to the VPS.

## Flow

```
PR            → ci.yml: PR title, Quality (lint/typecheck/test/build/audit), Secrets scan, Docker image + E2E
push on main  → release.yml: release-please PR + image main-<sha7> → preprod
merge release → tag vX.Y.Z → image X.Y.Z (signed) → production
```

There is no `dev` branch. Pull requests are squash-merged with a Conventional Commits title.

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

`/api/health` must be reachable without authentication from the proxy (oauth2-proxy must exempt it if the preprod public smoke test is enabled). The deployer must probe the exact version it deployed (`X.Y.Z` or `main-<sha7>`).

### Signature

Images are signed by digest with cosign (keyless). Verify with:

```bash
cosign verify ghcr.io/vinciecodrive/ved-site@<digest> \
  --certificate-oidc-issuer https://token.actions.githubusercontent.com \
  --certificate-identity-regexp '^https://github.com/VinciEcoDrive/VED-Website/\.github/workflows/release\.yml@refs/heads/main$'
```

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

- `VPS_HOST`, `VPS_SSH_HOST_KEY` — shared
- `VPS_USER`, `VPS_SSH_KEY` — production
- `VPS_USER_PREPROD`, `VPS_SSH_KEY_PREPROD` — preprod
- `RELEASE_PLEASE_TOKEN` — optional PAT / GitHub App token so the release PR triggers CI (a PR opened with `GITHUB_TOKEN` does not)

Settings: "Allow GitHub Actions to create and approve pull requests" (organization and repository), environments `preprod` and `production`.

## Versioning and indexing

`lib/release.ts` treats a build as a release only when `APP_VERSION` matches `X.Y.Z`. Anything else is `noindex` (page metadata, `X-Robots-Tag`, `robots.txt`).

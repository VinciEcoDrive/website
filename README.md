# VED website

Public website of [Vinci Eco Drive](https://vinciecodrive.fr), the eco-marathon student club of the Pôle Léonard de Vinci.

Next.js (App Router) · TypeScript (strict) · Tailwind CSS 4 · shadcn/ui · pnpm · Vitest · Playwright.

## Getting started

Requirements: Node 24 (see `.nvmrc`) and corepack (`corepack enable`).

```bash
git clone https://github.com/VinciEcoDrive/website.git
cd website
pnpm install
pnpm dev            # http://localhost:3000
```

No environment variable or secret is needed. Before your first change, read [CONTRIBUTING.md](CONTRIBUTING.md).

| Command          | What it does                                        |
| ---------------- | --------------------------------------------------- |
| `pnpm lint`      | Biome checks (`pnpm format` applies fixes)          |
| `pnpm typecheck` | `next typegen` + `tsc --noEmit`                     |
| `pnpm test`      | Unit tests (Vitest)                                 |
| `pnpm build`     | Production (standalone) build                       |
| `pnpm test:e2e`  | Playwright smoke tests against the standalone build |

## Versions and indexing

The version is baked into the image through the `APP_VERSION` build argument: `X.Y.Z` for a release, `main-<sha7>` for preprod, `dev` locally. Search engines are only allowed on releases (production); every other build is `noindex`.

`GET /api/health` returns `{"status":"ok","version":"<APP_VERSION>"}`.

## Delivery

- Pull requests: PR title, lint, typecheck, tests, build (E2E tests are run on demand with `pnpm test:e2e`).
- Push on `main`: image `ghcr.io/vinciecodrive/ved-site:main-<sha7>`, deployed to preprod.
- Merging the release-please PR creates the tag `vX.Y.Z`, the signed image `X.Y.Z` and the production deployment.

Details and the contract with the VPS: [docs/DEVOPS.md](docs/DEVOPS.md).

## License

[MIT](LICENSE)

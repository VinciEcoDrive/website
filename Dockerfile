# syntax=docker/dockerfile:1.7
# Production image of ved-site, deployed by ved-deployer (ved-infra).
# Next.js `standalone` build, started with `node server.js`.
#
# Runtime contract (compose written by ved-infra): arbitrary non-root uid, read-only
# root filesystem, tmpfs on /tmp and /app/.next/cache, no volume, cap_drop ALL,
# no-new-privileges. The app writes nothing outside those two directories.

# Same Node version as ved-webapp-V2 (keep .nvmrc in sync).
ARG NODE_IMAGE=node:24.22.2-alpine3.24

# --- Dependencies -------------------------------------------------------------
FROM ${NODE_IMAGE} AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
# --ignore-scripts: no install script is needed to build. sharp (next/image) comes
# from its prebuilt @img/sharp-linuxmusl-<arch> packages, picked by pnpm for the
# platform of the builder. pnpm is the `packageManager` version, provided by corepack.
RUN --mount=type=cache,id=pnpm-store,target=/root/.local/share/pnpm/store \
    pnpm install --frozen-lockfile --ignore-scripts

# --- Build --------------------------------------------------------------------
FROM ${NODE_IMAGE} AS builder
WORKDIR /app
RUN corepack enable
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Identity of this build, read by lib/release.ts: "X.Y.Z" for a release image,
# "main-<sha7>" for a preprod image. It decides noindex (next.config.ts, robots.ts,
# layout metadata) at build time and is the version /api/health reports.
ARG APP_VERSION=dev
ENV APP_VERSION=${APP_VERSION} \
    NEXT_TELEMETRY_DISABLED=1
RUN pnpm build

# --- Runtime ------------------------------------------------------------------
FROM ${NODE_IMAGE} AS runner
WORKDIR /app

ARG APP_VERSION=dev
LABEL org.opencontainers.image.source="https://github.com/VinciEcoDrive/VED-Website" \
      org.opencontainers.image.description="ved-site, public website of Vinci Eco Drive" \
      org.opencontainers.image.version="${APP_VERSION}"

# HOSTNAME=0.0.0.0: without it server.js only listens on the container IP (Docker
# puts its ID in HOSTNAME) and the 127.0.0.1 HEALTHCHECK fails.
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    APP_VERSION=${APP_VERSION}

# The code belongs to root and is read-only for the application.
COPY --from=builder /app/.next/standalone ./
# Next does not copy these into standalone: without them the site has no CSS or JS.
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
# Mount point of the tmpfs: fetch cache and next/image optimizations.
RUN mkdir -p .next/cache && chown node:node .next/cache

USER node
EXPOSE 3000

HEALTHCHECK --interval=60s --timeout=5s --start-period=20s --retries=3 \
  CMD ["node", "-e", "fetch('http://127.0.0.1:'+process.env.PORT+'/api/health').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"]

CMD ["node", "server.js"]

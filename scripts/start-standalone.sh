#!/bin/sh
# Starts the `standalone` build the way the Docker image does: Next copies neither
# public/ nor .next/static into .next/standalone (the Dockerfile does it).
set -e
mkdir -p public .next/standalone/.next
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
cd .next/standalone
exec node server.js

#!/usr/bin/env sh
# Deploys Veriworkly on the VPS: pull, install, migrate, build one app at a time, restart.
# Only touches the pm2 apps named veriworkly-*; the other projects on the box are left alone.
#
# Usage, from the repo root:  sh scripts/deploy-vps.sh [site portfolio docs studio blog server]
# With no arguments it deploys everything.
set -eu
cd "$(dirname "$0")/.."

apps="${*:-server site studio portfolio docs blog}"
# One build at a time: `next build` is heavy and the box runs many other apps.
export NODE_OPTIONS="--max-old-space-size=3072"

git pull --ff-only
npm ci --legacy-peer-deps

for app in $apps; do
  case "$app" in
    server)
      npm run db:migrate:deploy # both API copies must work with the new schema first
      npm run build:server
      ;;
    site) npm run build:site ;;
    studio) npm run build:studio ;;
    portfolio) npm run build:portfolio ;;
    docs) npm run build:docs ;;
    blog) npm run build:blog ;;
    *) echo "unknown app: $app" >&2; exit 1 ;;
  esac
done

# Restart straight after the builds: a build replaces .next while the old process still serves it.
for app in $apps; do
  case "$app" in
    server)
      if pm2 describe veriworkly-server-a >/dev/null 2>&1; then
        (cd apps/server && sh scripts/rolling-restart.sh)
      else
        (cd apps/server && pm2 start ecosystem.config.cjs)
      fi
      ;;
    site) pm2 startOrReload ecosystem.config.cjs --only veriworkly-site ;;
    studio) pm2 startOrReload ecosystem.config.cjs --only veriworkly-app ;;
    portfolio) pm2 startOrReload ecosystem.config.cjs --only veriworkly-portfolio ;;
    docs) pm2 startOrReload ecosystem.config.cjs --only veriworkly-docs ;;
    blog) pm2 startOrReload ecosystem.config.cjs --only veriworkly-blog ;;
  esac
done

pm2 save

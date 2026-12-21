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

# A build replaces .next while the old process still serves it, so restart each app right after
# its own build instead of after all of them.
#
# Before a restart, refuse to ship pages whose base URL fell back to localhost (the URL is baked in
# at build time). CI builds with localhost on purpose, so this check lives here, not in next.config.
check_urls() {
  # Only the base-URL tags: docs pages mention http://localhost on purpose (local setup).
  if grep -rqs --include='*.html' -e 'rel="canonical" href="http://localhost' \
    -e 'property="og:url" content="http://localhost' "apps/$1/.next/server/app"; then
    echo "apps/$1: built canonical or og:url is http://localhost; set the production URL in apps/$1/.env" >&2
    exit 1
  fi
}

# deploy_next <dir under apps/> <pm2 name> <build:* script>: build, check, restart.
deploy_next() {
  npm run "build:$3"
  check_urls "$1"
  pm2 startOrReload ecosystem.config.cjs --only "$2"
}

for app in $apps; do
  case "$app" in
    server)
      npm run db:migrate:deploy # both API copies must work with the new schema first
      npm run build:server
      if pm2 describe veriworkly-server-a >/dev/null 2>&1; then
        (cd apps/server && sh scripts/rolling-restart.sh)
      else
        (cd apps/server && pm2 start ecosystem.config.cjs)
      fi
      ;;
    site) deploy_next site veriworkly-site site ;;
    studio) deploy_next studio veriworkly-app studio ;;
    portfolio) deploy_next portfolio veriworkly-portfolio portfolio ;;
    docs) deploy_next docs-platform veriworkly-docs docs ;;
    blog) deploy_next blog-platform veriworkly-blog blog ;;
    *) echo "unknown app: $app" >&2; exit 1 ;;
  esac
done

pm2 save

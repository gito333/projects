#!/usr/bin/env bash
# Publica la web en Cloudflare Pages (proyecto "rodrigo-rincon").
# Usa CLOUDFLARE_API_TOKEN y CLOUDFLARE_ACCOUNT_ID del entorno.
set -euo pipefail
cd "$(dirname "$0")"
: "${CLOUDFLARE_API_TOKEN:?Define CLOUDFLARE_API_TOKEN}"
: "${CLOUDFLARE_ACCOUNT_ID:?Define CLOUDFLARE_ACCOUNT_ID}"
PROJECT="${PAGES_PROJECT:-rodrigo-rincon}"

# Solo se publican los archivos de la web.
dist=$(mktemp -d)
trap 'rm -rf "$dist"' EXIT
cp -r index.html 404.html robots.txt _headers assets "$dist/"
cd "$dist"
npx --yes wrangler@4 pages deploy . --project-name "$PROJECT" --branch main --commit-dirty=true

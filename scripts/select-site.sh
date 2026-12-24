#!/usr/bin/env bash
# Both Vercel projects build from this repo. Pick which site to publish by project:
#   opscontrolai-landing (Bison Group landing) -> landing/public
#   ops-control-ai and anything else (Bison Solutions) -> site/public
set -euo pipefail
LANDING_PROJECT_ID="prj_hO4zEmPiWwdYuJJ9f9tdu63G5nQ0"
if [ "${VERCEL_PROJECT_ID:-}" = "$LANDING_PROJECT_ID" ]; then
  SRC="landing/public"
else
  SRC="site/public"
fi
echo "select-site: VERCEL_PROJECT_ID=${VERCEL_PROJECT_ID:-unset} -> $SRC"
rm -rf dist
mkdir -p dist
cp -R shared/. dist/
cp -R "$SRC"/. dist/
bash scripts/fetch-images.sh dist

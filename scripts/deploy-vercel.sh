#!/usr/bin/env bash
# Deploy PortForge API + Web to Vercel SIMULTANEOUSLY, then they connect via rewrites.
#
# Prerequisites (one-time):
#   npm i -g vercel
#   vercel login
#   cd apps/api && vercel link   # link/create the portforge-api project
#   cd apps/web && vercel link   # link/create the portforge-web project
#
# Usage:
#   ./scripts/deploy-vercel.sh           # production deploy, both services in parallel
#   ./scripts/deploy-vercel.sh preview   # preview deploy, both in parallel
set -u

MODE="${1:-production}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"

deploy() {
  local name="$1" dir="$2"
  echo "[$name] deploying ($MODE)…"
  if [ "$MODE" = "preview" ]; then
    (cd "$ROOT/$dir" && vercel deploy) >"/tmp/portforge-$name.log" 2>&1
  else
    (cd "$ROOT/$dir" && vercel deploy --prod) >"/tmp/portforge-$name.log" 2>&1
  fi
  local code=$?
  if [ $code -eq 0 ]; then
    echo "[$name] OK -> $(grep -Eo 'https://[^ ]+\.vercel\.app' "/tmp/portforge-$name.log" | tail -1)"
  else
    echo "[$name] FAILED (see /tmp/portforge-$name.log)"; tail -20 "/tmp/portforge-$name.log"
  fi
  return $code
}

echo "Deploying API + Web to Vercel in parallel ($MODE)…"
deploy api  apps/api  & PID_API=$!
deploy web  apps/web  & PID_WEB=$!
wait $PID_API; CODE_API=$?
wait $PID_WEB; CODE_WEB=$?

echo ""
echo "How they connect:"
echo "  Web  https://portforge-web.vercel.app  --/api + /preview rewrites-->  API  https://portforge-api.vercel.app"
if [ $CODE_API -eq 0 ] && [ $CODE_WEB -eq 0 ]; then
  echo "Both services deployed simultaneously. ✅"
  exit 0
fi
echo "One or both deploys failed — see logs above."
exit 1

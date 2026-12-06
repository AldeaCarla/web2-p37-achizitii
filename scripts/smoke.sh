#!/usr/bin/env bash
set -euo pipefail

: "${1:?Usage: scripts/smoke.sh https://public-origin}"
: "${SMOKE_DEMO_EMAIL:?Supply SMOKE_DEMO_EMAIL through the environment}"
: "${SMOKE_DEMO_PASSWORD:?Supply SMOKE_DEMO_PASSWORD through the environment}"
base_url="${1%/}"
if ! node -e '
  try {
    const url = new URL(process.argv[1]);
    process.exit(url.protocol === "https:" && url.origin === process.argv[1] ? 0 : 1);
  } catch {
    process.exit(1);
  }
' "$base_url"; then
  printf 'The target must be an HTTPS origin.\n' >&2
  exit 2
fi

wait_for_health() {
  local body
  for (( attempt=1; attempt<=12; attempt++ )); do
    if body=$(curl --proto '=https' --fail --silent --max-time 8 "$base_url/health") &&
       printf '%s' "$body" | node -e '
         try {
           const result = JSON.parse(require("node:fs").readFileSync(0, "utf8"));
           process.exit(result.status === "ok" ? 0 : 1);
         } catch {
           process.exit(1);
         }
       '; then
      return 0
    fi
    sleep 5
  done
  printf '/health did not return status ok.\n' >&2
  return 1
}

wait_for_health
TEST_BASE_URL="$base_url" npm run test:e2e -- tests/e2e/milestone.spec.ts

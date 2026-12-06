#!/usr/bin/env bash
set -euo pipefail

node -e 'require("./lib/runtime.ts").runtimeConfig()'
: "${MIGRATION_DATABASE_URL:?Configure the isolated migration role}"
: "${PORT:?Configure the Render service port}"
DATABASE_URL="$MIGRATION_DATABASE_URL" timeout 120s npm run db:migrate
unset MIGRATION_DATABASE_URL
exec npm start -- --hostname 0.0.0.0 --port "$PORT"

# Patterns — P37 – Achiziții publice

<!-- graffino-agentic:begin v1 -->
> How we build things here. Copy only `approved` entries. `candidate` = seen once or
> not yet confirmed; agents add these freely. Promotion needs the user's OK.
<!-- graffino-agentic:end -->

## Index
- PATTERN-001 · Restrict credential-bearing browser smoke tests to the deployment origin · candidate

## PATTERN-001 · Restrict credential-bearing browser smoke tests to the deployment origin
- **Status:** candidate
- **How:** Require an explicit HTTPS origin for production smoke. Verify the origin before login and reject cross-origin requests and redirects.
- **Example:** scripts/smoke.sh and tests/e2e/milestone.spec.ts.

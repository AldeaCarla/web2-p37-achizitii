# Architecture — P37 – Achiziții publice

<!-- graffino-agentic:begin v1 -->
> How this repo is built, generated from the code at backfill and kept current by
> whoever changes the structure. The code wins: when this page is wrong, fix it.
<!-- graffino-agentic:end -->

## Overview

P37 is in setup. The responsive Romanian-language web application will support public exploration and authenticated workflows.
Architecture and versions await review. The proposed stack includes Next.js, React, TypeScript, Tailwind CSS and PostgreSQL.
Evaluate Prisma with SQL for complex queries, Better Auth, Recharts and Cytoscape.js.
Evaluate Docker Compose, Vitest, Playwright, ESLint, GitHub Actions and Caddy for a VPS deployment.

## Parts and data flow

Proposed flow: public sources → versioned batch imports → validated records and firm matching → indexed queries → web views.
Curators will resolve uncertain firm matches. Reimports must preserve their confirmations.
Use representative workloads to validate the design for hundreds of thousands of records.

## State and storage

PostgreSQL is proposed for procurement records, import provenance, accounts and user activity.
Persistence, index selection, migrations and recovery depend on the approved architecture and hosting plan.

## Configuration

Runtime configuration and secrets management are open. Record configuration names after interfaces are defined.

## Build, deploy, runtime

See AGENTS.md sections 2 and 5 and `docs/DEPLOY.md`.

## Boundaries

Separate public queries, authenticated annotations and follows, curator confirmations and administrative actions.
Document source interfaces and provided boundaries in `CONTRACTS.md` when defined.

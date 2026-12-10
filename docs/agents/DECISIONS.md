# Decisions — P37 – Achiziții publice

<!-- graffino-agentic:begin v1 -->
> Constraints the code must obey. Status: `approved` (obey) · `proposed` (do not
> build on it) · `superseded-by <ID>` (kept to explain old code).
> Adding or changing an entry needs the user's OK (AGENTS.md → The gate).
<!-- graffino-agentic:end -->

## Index
- D-001 · Identify firms by CUI first
- D-002 · Preserve curator confirmations across reimports
- D-003 · Describe risk signals as indicators for review
- D-004 · Require a public HTTPS deployment
- D-005 · Evaluate the proposed web stack · _proposed_
- D-006 · Evaluate data coverage for 2024–2025 · _proposed_
- D-007 · Evaluate batched imports and indexed queries · _proposed_
- D-008 · Start the P37 pilot on Render Free
- D-009 · Use the approved P37 visual identity
- D-010 · Define the scope and firm ranking for the Sibiu procurement analysis
- D-011 · Support contract search and dedicated profiles
- D-012 · Explain the evidence behind each risk signal
- D-013 · Provide charts, rankings, a procurement graph and CSV export

## D-001 · Identify firms by CUI first
- **Status:** approved
- **Date:** 2026-12-04
- **Rule:** Use CUI first. Keep records with different CUIs separate when names match.
- **Why:** Similar names can identify distinct firms.
- **Evidence:** docs/REQUIREMENTS.md
- **Source:** user · confidence high

## D-002 · Preserve curator confirmations across reimports
- **Status:** approved
- **Date:** 2026-12-04
- **Rule:** Carry manual firm confirmations across reimports.
- **Why:** Reimports must retain curator work.
- **Evidence:** docs/REQUIREMENTS.md
- **Source:** user · confidence high

## D-003 · Describe risk signals as indicators for review
- **Status:** approved
- **Date:** 2026-12-04
- **Rule:** Present signals as indicators requiring review. Avoid claims of illegality or corruption.
- **Why:** A signal can have a legitimate explanation.
- **Evidence:** docs/REQUIREMENTS.md
- **Source:** user · confidence high

## D-004 · Require a public HTTPS deployment
- **Status:** approved
- **Date:** 2026-12-04
- **Rule:** Serve the application publicly over HTTPS on infrastructure independent of the student’s computer.
- **Why:** Public access must remain available independently of local development.
- **Evidence:** docs/DEPLOY.md
- **Source:** user · confidence high

## D-005 · Evaluate the proposed web stack
- **Status:** proposed
- **Date:** 2026-12-04
- **Rule:** Evaluate the proposed Next.js and PostgreSQL stack and the supporting tools before adoption.
- **Why:** Compare options against import scale, CI and maintenance needs.
- **Evidence:** docs/agents/ARCHITECTURE.md
- **Source:** user · confidence high

## D-006 · Evaluate data coverage for 2024–2025
- **Status:** proposed
- **Date:** 2026-12-04
- **Rule:** Use 2024–2025 only if validated sources support meaningful year-over-year comparisons.
- **Why:** The proposed years depend on source availability and coverage.
- **Evidence:** DATA.md
- **Source:** user · confidence high

## D-007 · Evaluate batched imports and indexed queries
- **Status:** proposed
- **Date:** 2026-12-04
- **Rule:** Evaluate batch processing, durable import versions and indexing with representative workloads.
- **Why:** Imports must support hundreds of thousands of records.
- **Evidence:** docs/agents/ARCHITECTURE.md
- **Source:** user · confidence high

## D-008 · Start the P37 pilot on Render Free
- **Status:** approved
- **Rule:** Use Render Free for the initial HTTPS milestone with a zero-dollar budget.
- **Why:** The milestone can run independently of the laptop within the current budget.
- **Evidence:** docs/DEPLOY.md and the student's approval of the revised plan.

## D-009 · Use the approved P37 visual identity
- **Status:** approved
- **Rule:** Use the approved lila, deep violet and satin gold tokens and the responsive P37 mockups.
- **Why:** The student approved the palette, typography, identity and responsive layout.
- **Evidence:** docs/design/DESIGN.md and both approved mockups in docs/design/mocks/.

## D-010 · Define the scope and firm ranking for the Sibiu procurement analysis
- **Status:** approved
- **Date:** 2026-12-10
- **Rule:** Centralize public procurement data for Sibiu County for 2024–2025 and allow comparison between the two years. For the main interview question, rank firms by contract count and show the total procurement value awarded to each firm by town halls in Sibiu County. Use Roșia commune as the starting point for evaluating usefulness.
- **Why:** The interview confirmed the need to find procurement records in one place and compare the two years.
- **Evidence:** [INTERVIEW.md, questions 4, 5, 8 and 21](../../INTERVIEW.md#3-întrebări-și-răspunsuri) and [section 6](../../INTERVIEW.md#6-decizii-pentru-dezvoltarea-aplicației).
- **Confirmed:** 2026-12-10

## D-011 · Support contract search and dedicated profiles
- **Status:** approved
- **Date:** 2026-12-10
- **Rule:** Show the contract value, awarded firm, contracting authority, subject and performance period. Support search and filtering by firm name, institution, locality, period, contract value and procurement type. Provide dedicated pages for firms and contracting authorities.
- **Why:** The interview identified the information needed to find and inspect a contract without searching through multiple documents.
- **Evidence:** [INTERVIEW.md, questions 6, 7 and 9](../../INTERVIEW.md#3-întrebări-și-răspunsuri).
- **Confirmed:** 2026-12-10

## D-012 · Explain the evidence behind each risk signal
- **Status:** approved
- **Date:** 2026-12-10
- **Rule:** For each of the six risk signals, show an explanation and the information used to calculate it. Present signals as indicators for further review under D-003.
- **Why:** The interview confirmed that signals are useful when the reader can understand and check the basis for them.
- **Evidence:** [INTERVIEW.md, questions 11–17](../../INTERVIEW.md#3-întrebări-și-răspunsuri) and [section 6](../../INTERVIEW.md#6-decizii-pentru-dezvoltarea-aplicației).
- **Confirmed:** 2026-12-10

## D-013 · Provide charts, rankings, a procurement graph and CSV export
- **Status:** approved
- **Date:** 2026-12-10
- **Rule:** Provide charts, rankings, a contracting authority–firm graph and CSV export.
- **Why:** The interview confirmed the usefulness of visualizing procurement relationships and downloading data.
- **Evidence:** [INTERVIEW.md, questions 18 and 19](../../INTERVIEW.md#3-întrebări-și-răspunsuri).
- **Confirmed:** 2026-12-10

# Open questions — P37 – Achiziții publice

<!-- graffino-agentic:begin v1 -->
> Unknowns. Work that depends on an open question is out of scope until it is
> answered. Only the user answers; an agent never answers by guessing. An agent may
> write a `Proposed answer` the evidence supports; the question stays
> `investigating` until the user confirms it.
> Answered entries stay, with the answer and date, and usually become a D- or PATTERN-.
<!-- graffino-agentic:end -->

## Index
- Q-001 · What does the councillor need to find out?
- Q-002 · Which public datasets and years provide sufficient coverage?
- Q-003 · Which architecture and technology versions fit P37?
- Q-004 · Where should the app and data run?
- Q-005 · How do we define and validate the six signals?
- Q-006 · How should entity resolution handle incomplete or ambiguous CUI data?
- Q-007 · How do we capture and compare UI screenshots?
- Q-008 · Which tokens and mocks will define the interface?
- Q-009 · Which versioning, changelog and tag policy will we use?
- Q-010 · What twist is required and what do the course references specify?
- Q-011 · What authorization applies to each role and action?
- Q-012 · Which application scripts and CI checks are required?
- Q-013 · Which import and query performance targets will we verify?
- Q-014 · What authorization covers public redistribution of the installed Graffino files?
- Q-015 · Should login throttling enforce a limit across any rolling 60-second interval?

## Q-001 · What does the councillor need to find out?
- **Status:** open
- **Blocks:** Validation of the central question and user priorities
- **Who answers:** Student
- **Investigation:** Document a real interview and review the findings with the student.

## Q-002 · Which public datasets and years provide sufficient coverage?
- **Status:** open
- **Blocks:** Source selection, imports and annual comparisons
- **Who answers:** Student
- **Investigation:** Investigate SEAP/SICAP and ANAF coverage for 2024–2025. Verify publication terms, access, dates and data quality.

## Q-003 · Which architecture and technology versions fit P37?
- **Status:** open
- **Blocks:** Application scaffolding and dependency selection
- **Who answers:** Student
- **Investigation:** Evaluate the proposed stack and import architecture in an approved plan.

## Q-004 · Where should the app and data run?
- **Status:** open
- **Blocks:** Public HTTPS delivery, persistence and automated deployment
- **Who answers:** Student
- **Investigation:** Compare hosting costs, persistent storage, import capacity, migrations and CI/CD.

## Q-005 · How do we define and validate the six signals?
- **Status:** open
- **Blocks:** Risk computation and boundary tests
- **Who answers:** Student
- **Investigation:** Use source coverage and documented rationale to propose thresholds, windows, eligibility and treatment of missing data.

## Q-006 · How should entity resolution handle incomplete or ambiguous CUI data?
- **Status:** open
- **Blocks:** Matching workflow and test fixtures
- **Who answers:** Student
- **Investigation:** Preserve CUI precedence and curator confirmations. Define normalization, confidence, conflicts and audit fields.

## Q-007 · How do we capture and compare UI screenshots?
- **Status:** open
- **Blocks:** Visual verification before UI delivery
- **Who answers:** Student
- **Investigation:** Use Playwright on desktop and mobile. Define exact commands, viewport sizes and artifact names for both themes.

## Q-008 · Which tokens and mocks will define the interface?
- **Status:** open
- **Blocks:** Design approval and implementation
- **Who answers:** Student
- **Investigation:** Review responsive Romanian-language mocks and light/dark token values with the student.

## Q-009 · Which versioning, changelog and tag policy will we use?
- **Status:** open
- **Blocks:** Release tracking
- **Who answers:** Student
- **Investigation:** Review during delivery planning.

## Q-010 · What twist is required and what do the course references specify?
- **Status:** open
- **Blocks:** Final scope and academic evidence
- **Who answers:** Student
- **Investigation:** Review the provided course documents and P25 report when supplied.

## Q-011 · What authorization applies to each role and action?
- **Status:** open
- **Blocks:** Access control and security tests
- **Who answers:** Student
- **Investigation:** Approve a permission matrix covering ownership, moderation, import and account administration.

## Q-012 · Which application scripts and CI checks are required?
- **Status:** open
- **Blocks:** Repeatable local and CI verification
- **Who answers:** Student
- **Investigation:** Validate proposed npm scripts, PostgreSQL integration, Playwright and smoke checks when the app is scaffolded.

## Q-013 · Which import and query performance targets will we verify?
- **Status:** open
- **Blocks:** Batch sizing, indexing and performance acceptance
- **Who answers:** Student
- **Investigation:** Measure representative dataset sizes and agree on budgets for import time, queries and concurrency.

## Q-014 · What authorization covers public redistribution of the installed Graffino files?
- **Status:** open
- **Blocks:** Publishing the current P37 history to a public GitHub repository
- **Who answers:** Student
- **Investigation:** Confirm the permission for installed templates, adapted skills and the original ledger checker.

## Q-015 · Should login throttling enforce a limit across any rolling 60-second interval?
- **Status:** open
- **Blocks:** A decision on replacing the fixed-minute login counter.
- **Who answers:** Student
- **Investigation:** Evaluate whether adjacent fixed windows allow an unacceptable burst for P37.
  The current limits are five attempts per account and 120 globally per fixed minute.
  Two adjacent windows can admit up to ten per account and 240 globally across the boundary.
  Review a sliding window and the effects on storage, concurrency, and legitimate sign-ins.
- **Evidence:** lib/login-limit.ts:8, lib/login-limit.ts:23, tests/e2e/rate-limiting.spec.ts.

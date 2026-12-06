# AGENTS.md — P37 – Achiziții publice

<!-- graffino-agentic:begin v1 -->
## How we work here

**Before any work:** `git fetch --all --prune`, then `git pull --ff-only`. Stop on a
non-fast-forward or on uncommitted changes you did not make.

**Always load** (indexes; open the entry, or its topic file, before you rely on it):
`docs/agents/DECISIONS.md`, `docs/agents/PATTERNS.md`,
`docs/agents/CONTRACTS.md`, `docs/agents/OPEN-QUESTIONS.md`, `CONTEXT.md`.

**Load on demand:**

| When | Load |
|---|---|
| You rely on an entry | the entry, or its topic file under `docs/agents/<kind>/` |
| Structural work | `docs/agents/ARCHITECTURE.md` |
| Old code or a past decision needs explaining | `docs/agents/DECISIONS-SUPERSEDED.md`, `PATTERNS-SUPERSEDED.md` (never obeyed) |
| UI work | `docs/design/DESIGN.md`, `docs/design/registry.yaml` |
| Interview and scope | `INTERVIEW.md`, `docs/REQUIREMENTS.md` |
| Data acquisition or imports | `DATA.md` |
| Hosting or delivery | `docs/DEPLOY.md` |
| Academic deadlines and evidence | `SUBMISSION.md` |
{{one row per repo-specific trigger found in Detect, e.g. "A change touches a device driver | docs/protocols/<brand>.md"; none: delete this line}}

**Flow:** a change to more than a few lines, or one with a design choice, starts with
`/plan`. The approved plan runs with `/build`. Small fixes go straight to build, with
tests first where tests exist.

### The gate
Ask yourself: **does this change something already approved?**
- **Do, then report:** add a `candidate` pattern; add or answer an open question
  (only with an answer the user gave); write a `Proposed answer` the evidence
  supports (the question stays `investigating` until the user confirms it); fix a
  typo, link or moved path; code that follows the approved entries.
- **Propose and wait:** change, supersede or delete an `approved` pattern or
  decision; promote `candidate → approved`; add a decision; code that contradicts an
  entry. Use this shape, then stop:

```text
PROPOSAL: <add-decision | change | supersede | promote | delete>
- Existing: <ID and what it says, or "none">
- Proposed: <the new rule>
- Why now: <what changed>
- Impact: <files that follow the old rule>
- If approved: <old ID> → superseded-by <new ID> (kept, not deleted)
```
Before you propose, check `docs/agents/REJECTED.md`: never re-propose a rejected item
without new evidence. A rejected proposal is added there with the reason.

### Hard rules
- Build only from `approved` entries. Unanswered means out of scope: record a Q-,
  never invent a value, a requirement or a behaviour.
- Add nothing nobody asked for. Note it as a suggestion instead.
- Build the smallest change that meets the approved criteria, reusing existing code.
  A new abstraction, dependency, configuration option, extension point or broad
  refactor needs a concrete reason today. Never at the cost of tests or error handling.
- Tests first where the repo has tests. Never change what an existing test asserts
  to make code pass; an assertion you think is wrong goes to the user.
- Never write a secret, token, password or personal data into a file, commit or log.
- Never push, tag, release, or deploy without the user's go for that action.
- When you cite past work, label the intent: **replicate** (only for an `approved`
  pattern) or **for awareness only**. History is not a template.
- The code wins over any document. When they disagree, say so and fix the document.
- Report honestly: a failed check is reported with its output; a skipped step is
  named with its reason.

### Ledger rules
- IDs are one sequence per kind in this repo: `D-`, `PATTERN-`, `C-`, `Q-`. Never renumber.
- A provided contract (C-) lives here only; consumers link to it. Changing one is a
  PROPOSAL, and the plan names the consumer files too.
- Superseded entries stay (`status: superseded-by <ID>`) so old code stays explainable.
  Their index lines live in `DECISIONS-SUPERSEDED.md` / `PATTERNS-SUPERSEDED.md`, not
  in the always-loaded indexes; the lint (`--fix`) moves them.
- After any ledger change: `python3 docs/agents/tools/ledger-lint.py --fix` (next free
  ID: `--next D`). It must pass.
- **Confirmed:** when the user confirms an entry in a plan, set `- **Confirmed:** <date>`
  on it. Any edit to an entry removes its Confirmed line.
- A new reusable practice becomes a `candidate` pattern in the same session.
- A settled constraint becomes a decision PROPOSAL in the same session.
<!-- graffino-agentic:end -->

## 1. What this repo is

P37 is an individual Tehnologii Web II project for exploring public procurement in Sibiu County.
It serves citizens, local councillors, journalists and public administration staff.
The application will be publicly available over HTTPS, independently of the student's computer.

## 2. Stack and commands

The proposed stack is under review in `docs/agents/ARCHITECTURE.md`.
Run the Graffino ledger checks from the repository root.

```bash
python3 docs/agents/tools/ledger-lint.py --fix
python3 docs/agents/tools/ledger-lint.py
```

Run application commands with the configured PostgreSQL environment. See
`docs/DEPLOY.md` for Render startup, test credentials and delivery evidence.

```bash
npm ci
npm run db:generate
npm run db:migrate
npm run dev
npm run build
npm run lint
npm run typecheck
npm test
npm run test:integration
npm run test:e2e
npm audit --omit=dev --audit-level=high
node scripts/capture-design.mjs http://127.0.0.1:3100
```

Playwright design captures cover desktop and mobile, in light and dark.

## 3. Layout

- `.agents/skills/graffino-agentic-code-setup/` holds the local Graffino bootstrap, excluded from Git.
- `.agents/skills/plan/` and `.agents/skills/build/` hold the native Codex skills.
- `.claude/` holds the installed Graffino plan/build instructions and agent briefs.
- `docs/agents/` holds the knowledge ledger, architecture and tooling.
- `docs/design/` holds design guardrails and the registry.

## 4. Rules for this repo

- During the approved local bootstrap, check branch and working tree status. Synchronize once a remote and upstream exist.
- For P37, every implementation follows plan, student approval, tests first, build, review and verification. This also applies to small fixes.
- In Codex, invoke `$plan` and `$build` from `.agents/skills/`. Claude Code uses the original copies under `.claude/skills/`.
- In Codex, use the Markdown planner and builder briefs when delegating. Assign builders separate Git worktrees as required by the build skill.
- Record approval in the conversation. Use Codex's permission prompt for actions requiring filesystem escalation.
- Confirm repo-local UI mocks with the student. Follow the design procedure and screenshot checks.
- The student writes `AI_LOG.md`. Track evidence before marking requirements complete.

## 5. Release

Use `main` as the default branch. Branch for significant work and open a PR before merging.
Require CI on pushes and PRs, tests, security review and student approval before merge.
The target delivery flow automatically deploys and runs migrations after a merge to `main`.
Preserve data across deployments and run smoke checks on the public URL after each deployment.
Hosting, versioning, changelog and tags are open.

## 6. Definition of done

- Write tests before implementing behavior and run the applicable unit, integration and end-to-end checks.
- Run the configured build, lint and type checks once available. Report unavailable commands and failed checks.
- Compare approved mocks with screenshots of every changed screen in light and dark on desktop and mobile.
- Run smoke checks on the public URL after deployment and record evidence for each claimed requirement.
- Record new practices as candidate patterns and unknowns as Q entries.

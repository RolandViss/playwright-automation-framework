---
name: api-implement
description: Implement one API test scenario from the API test plan using Playwright's built-in request fixture directly — reads CLAUDE.md/ROADMAP.md/API test plan/implementation workflow, inspects existing API tests, implements one scenario, self-reviews, and reports. Manual invocation only.
disable-model-invocation: true
allowed-tools: Read, Edit, Write, Grep, Glob, Bash
disallowed-tools: Bash(git commit *), Bash(git push *)
argument-hint: [API scenario ID or task summary]
---

# API Implement

Implement one API test scenario from `docs/API_AUTOMATION_TEST_PLAN.md`, using Playwright's built-in `request` fixture directly. This is the API counterpart to `/playwright-implement` — same process shape and collaboration rules, no UI or Page Object conventions carried over.

## Usage

/api-implement <API scenario ID or task summary>

- If the argument matches a scenario ID, look it up directly in `docs/API_AUTOMATION_TEST_PLAN.md`.
- Otherwise, treat it as a task summary and find the best-matching scenario in that plan.
- If `docs/API_AUTOMATION_TEST_PLAN.md` doesn't exist yet, or no reasonable match exists, stop and ask for clarification rather than guessing or creating the plan file.

## Workflow

1. Read `CLAUDE.md`, `ROADMAP.md`, `docs/API_AUTOMATION_TEST_PLAN.md`, and `docs/standards/implementation-workflow.md` to confirm the scenario's expected behavior and the current state of the framework. Check the API's OpenAPI/Swagger documentation (`/docs` on the API host, when available) as the contract source of truth, and verify live behavior wherever the documented contract is ambiguous or silent.
2. Inspect existing API tests and existing Zod schemas in `tests/api/`, if any, before changing anything, to match established request, assertion, and schema style.
3. Implement one complete API scenario only — no unrelated changes. Use Playwright's built-in `request` fixture directly.
4. Abstraction check: do not introduce an API client, custom fixture, authentication abstraction, schema library, helper, or test-data layer without explicit approval — per `CLAUDE.md`'s stop-and-approve gate. If the scenario seems to need one, stop, explain the proposed approach and trade-offs, and wait for approval before writing it.
   - Zod is now the established schema tool in this repo. Reusing or extending an existing Zod schema for a new scenario is routine work — the same category-vs-instance distinction already applied to Page Objects. Introducing a *different* validation approach or library still needs approval.
   - If the OpenAPI contract and live API behavior disagree, report the discrepancy explicitly in the implementation report — never resolve it silently in either direction.
5. Determine the API test command:
   - Inspect `package.json` for an existing API-specific script.
   - If none exists, propose two things: the exact direct Playwright command to run, and, separately, an optional `package.json` script that would wrap it.
   - Do not modify `package.json` or run the proposed command until it's approved.
6. Fix any failures caused by this implementation.
7. Perform a self-review using the checklist defined in `.claude/skills/api-review/SKILL.md`.
8. Update the scenario's status in `docs/API_AUTOMATION_TEST_PLAN.md` only if the implementation is complete and tests pass; otherwise leave it and say why in the report.
9. Do not commit or push — staging and committing stays a manual, explicit action.

## Report

Finish with exactly this structure:

1. **Files changed**
2. **Tests run and results**
3. **Key decisions**
4. **Alternatives considered**
5. **Recommended next step**

## Rules

- Manual invocation only.
- One scenario per invocation — do not chain to the next one automatically.
- Never commit or push.
- Never introduce an API client, custom fixture, authentication abstraction, a *new* schema-validation approach, helper, or test-data layer without explicit approval first. Reusing the established Zod pattern is routine, not first-of-a-kind.
- Model schema constraints on the documented contract only — not on assumed "sensible" business values (e.g. don't add `.positive()`/`.min()` unless the contract documents that constraint). Business invariants belong in test assertions, not the schema.
- If `docs/API_AUTOMATION_TEST_PLAN.md` doesn't exist, stop and ask rather than creating it unprompted. If no API-specific script exists in `package.json`, follow Workflow step 5: propose the direct command and optional script, then wait for approval.
- Never modify `package.json` or run a proposed test command without explicit approval first.

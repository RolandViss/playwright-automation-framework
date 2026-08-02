---
name: playwright-implement
description: Implement one Playwright scenario from the test plan using existing project conventions — reads CLAUDE.md/ROADMAP.md/test plan, inspects existing tests, implements one increment, self-reviews, and reports. Manual invocation only.
disable-model-invocation: true
allowed-tools: Read, Edit, Write, Grep, Glob, Bash
disallowed-tools: Bash(git commit *), Bash(git push *)
argument-hint: [scenario ID or task summary]
---

# Playwright Implement

Implement one Playwright test scenario from `docs/UI_AUTOMATION_TEST_PLAN.md`, following this project's existing conventions and collaboration rules. This packages the already-established implementation workflow into one repeatable command — it does not introduce new rules, only executes the ones already defined in `CLAUDE.md` and `docs/standards/implementation-workflow.md`.

## Usage

/playwright-implement <scenario ID or task summary>

- If the argument matches a scenario ID (e.g. `UI-003`), look it up directly in `docs/UI_AUTOMATION_TEST_PLAN.md`.
- Otherwise, treat it as a task summary and find the best-matching scenario in the test plan.
- If no reasonable match exists, ask for clarification rather than guessing (per `CLAUDE.md`'s "ambiguous scope" rule).

## Workflow

1. Read `CLAUDE.md`, `ROADMAP.md`, and `docs/UI_AUTOMATION_TEST_PLAN.md` to confirm the scenario's preconditions, steps, and expected result, and the current state of the framework.
2. Inspect existing tests relevant to this scenario (same page, same feature, similar interactions) before changing anything, to match established locator style, naming, and file organization.
3. Implement one complete logical increment for this scenario only — no unrelated changes.
4. Abstraction check: if this scenario can only be implemented reasonably by introducing a first-of-a-kind pattern (first Page Object, first Fixture, first API client, first Helper, etc.), stop before writing it. Explain the proposed approach, alternatives, and trade-offs, and wait for approval — per `CLAUDE.md`'s stop-and-approve gate. Do not implement the abstraction without that approval.
5. Run:

   ```bash
   npm run test:chrome
   ```

6. Fix any failures caused by this implementation.
7. Perform a self-review using the same checklist defined in `.claude/skills/playwright-review/SKILL.md` (locator quality, assertions, test independence, naming, hard-coded waits, unnecessary abstractions, readability).
8. Update the scenario's Automation status in `docs/UI_AUTOMATION_TEST_PLAN.md` only if the implementation is complete and tests pass; otherwise leave it and say why in the report.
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
- Never introduce a first-of-a-kind abstraction without explicit approval first.

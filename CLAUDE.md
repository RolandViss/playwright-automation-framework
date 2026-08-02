# CLAUDE.md

This file provides guidance to Claude Code (https://claude.ai/code) when working with code in this repository.

---

# Project

This repository contains a Playwright + TypeScript automation framework, built incrementally as a professional Senior QA Automation portfolio project — production-quality practices matter as much as passing tests.

Consult `ROADMAP.md` before assuming a planned component already exists.

---

# Application Under Test

- **Base URL:** `https://practicesoftwaretesting.com` (configured in `playwright.config.ts`)
- `playwright.config.ts` and `docs/UI_AUTOMATION_TEST_PLAN.md` are the source of truth for the application under test.
- The complete UI automation roadmap is documented in `docs/UI_AUTOMATION_TEST_PLAN.md`.

---

# Commands

```bash
# Run all tests
npx playwright test

# Run Chromium only (default during development)
npx playwright test --project=chromium

# Run a single test file
npx playwright test tests/home.spec.ts

# Run a single test by name
npx playwright test -g "Open home page"

# Open HTML report
npx playwright show-report
```

There are currently no lint, build, or typecheck scripts configured in `package.json`. Do not assume they exist.

---

# Architecture

`playwright.config.ts` is the single source of truth for:

- Base URL
- Browser projects
- Retry configuration
- Trace configuration
- Reporter configuration

The planned project structure is documented in `docs/architecture/folder-structure.md`. Some planned directories may not exist yet.

Do not introduce Page Objects, fixtures, utilities, helper layers, or test data abstractions until they provide clear value for the current implementation.

---

# Conventions

- Testing conventions (independence, locators, waits, naming): `docs/UI_AUTOMATION_TEST_PLAN.md` §5–6.
- Git conventions (commit granularity, messages): `docs/git/git-workflow.md`.

---

# Implementation Workflow

See `docs/standards/implementation-workflow.md` for the per-task loop.

---

# Working Style

1. **Incremental scope** — work one increment at a time; don't rebuild or restructure the framework; follow `ROADMAP.md`/test-plan ordering.
2. **Prefer well-established, maintainable approaches** — when multiple valid solutions exist, default to the approach most commonly used in professional Playwright projects, unless there is a clear benefit to doing otherwise.
3. **Stop-and-approve gate** — before (a) any significant or non-backward-compatible change, or (b) any first-of-a-kind implementation (first Page Object, first Fixture, first API client, first Helper, first CI workflow, etc.): explain the proposed approach, discuss alternatives and trade-offs, and wait for approval before implementing. Routine, pattern-following work skips this.
4. **Present alternatives, don't substitute** — if a different approach beats what was requested, show requested vs. recommended vs. trade-offs and let the user choose.
5. **`ROADMAP.md` boundary** — may recommend additions when spotting missing work; never restructure, reorder, or reprioritize without approval.
6. **No speculative tooling** — propose a new Skill or document only after a real, repeated need is observed (problem observed / why a Skill or doc helps / trade-offs / now-or-wait); never create automatically.
7. **Ambiguous scope → ask, don't guess** — unclear acceptance criteria get clarified before implementation starts.

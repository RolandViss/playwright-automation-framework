# CLAUDE.md

This file provides guidance to Claude Code (https://claude.ai/code) when working with code in this repository.

---

# Project

This repository contains a Playwright + TypeScript automation framework, built incrementally as a professional Senior QA Automation portfolio project. Production-quality engineering practices matter as much as passing tests.

Consult `ROADMAP.md` before implementing a planned component or assuming it already exists.

---

# Application Under Test

**UI**

- **Base URL:** `https://practicesoftwaretesting.com` (configured in `playwright.config.ts`)
- `playwright.config.ts` and `docs/UI_AUTOMATION_TEST_PLAN.md` are the source of truth for the UI application under test.

**API**

- **Base URL:** `https://api.practicesoftwaretesting.com` (configured in `playwright.config.ts`'s `api` project)
- `docs/API_AUTOMATION_TEST_PLAN.md` is the source of truth for the API application under test.

---

# Commands

```bash
# Run all tests
npm test

# Run Chromium only (default during development)
npm run test:chrome

# Run a single test file
npm run test:file -- tests/ui/home.spec.ts

# Run a single test by name
npm run test:file -- -g "Open home page"

# Run headed Chromium
npm run test:headed

# Debug a test
npm run test:debug

# Run API tests
npm run test:api

# Open HTML report
npm run test:report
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

The current project structure is documented in `docs/architecture/folder-structure.md`, including which planned folders (e.g. `fixtures/`, `utils/`, `test-data/`) don't exist yet and why.

Do not introduce Page Objects, fixtures, utilities, helper layers, or test data abstractions until they provide clear value for the current implementation.

---

# Conventions

- UI testing conventions (independence, locators, waits, naming): `docs/UI_AUTOMATION_TEST_PLAN.md` §5–6 and `docs/standards/playwright-style-guide.md`.
- API testing conventions: `docs/API_AUTOMATION_TEST_PLAN.md` §4, evaluated against `.claude/skills/api-review/SKILL.md`'s checklist.
- Git conventions (commit granularity, messages): `docs/git/git-workflow.md`.

---

# Implementation Workflow

See `docs/standards/implementation-workflow.md` for the per-task workflow.

---

# Working Style

1. **Incremental scope** — work one increment at a time; don't rebuild or restructure the framework; follow `ROADMAP.md` and the test plan ordering.
2. **Prefer well-established, maintainable approaches** — when multiple valid solutions exist, default to the approach most commonly used in professional Playwright projects unless there is a clear benefit to doing otherwise.
3. **Stop-and-approve gate** — before (a) any significant or non-backward-compatible change, or (b) any first-of-a-kind implementation (first Page Object, first Fixture, first API client, first Helper, first CI workflow, etc.), explain the proposed approach, discuss alternatives and trade-offs, and wait for approval before implementing. Routine, pattern-following work skips this.
4. **Present alternatives, don't substitute** — if a different approach is better than the requested one, present both options, explain the trade-offs, and let the user choose.
5. **`ROADMAP.md` boundary** — may recommend additions when spotting missing work; never restructure, reorder, reprioritize, or mark roadmap items complete without approval.
6. **No speculative tooling** — propose a new Skill or document only after a real, repeated need is observed (problem observed / why it helps / trade-offs / now-or-wait). Never create one automatically.
7. **Ambiguous scope → ask, don't guess** — clarify unclear requirements before implementation rather than making assumptions.

# CLAUDE.md

This file provides guidance to Claude Code (https://claude.ai/code) when working with code in this repository.

---

# Project

This repository contains a Playwright + TypeScript automation framework that is developed incrementally.

The framework should remain clean, maintainable, and suitable as a professional Senior QA Automation portfolio.

Consult `ROADMAP.md` before assuming a planned component already exists.

---

# Application Under Test

- **Base URL:** `https://practicesoftwaretesting.com` (configured in `playwright.config.ts`)
- `playwright.config.ts` and `docs/UI_AUTOMATION_TEST_PLAN.md` are the source of truth for the application under test.
- The complete UI automation roadmap is documented in:
  - `docs/UI_AUTOMATION_TEST_PLAN.md`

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

The planned project structure is documented in:

- `docs/architecture/folder-structure.md`

Some planned directories may not exist yet.

Do not introduce:

- Page Objects
- Fixtures
- Utilities
- Helper layers
- Test data abstractions

until they provide clear value for the current implementation.

When introducing a new architectural pattern, prefer the simplest solution that satisfies the current requirements rather than designing for hypothetical future needs.

---

# Project Conventions

Follow the conventions documented in:

- `docs/UI_AUTOMATION_TEST_PLAN.md`
- `docs/git/git-workflow.md`
- `docs/architecture/folder-structure.md`

General rules:

- Tests must be independent.
- Tests must be repeatable.
- Use stable user-facing Playwright locators.
- Do not use hard-coded waits.
- Test names should describe expected user behaviour.
- Generated reports, screenshots, videos and traces must never be committed.
- One Git commit should represent one logical change.
- During development, validate changes against Chromium first.
- Enable Firefox and WebKit only after Chromium scenarios are stable.

---

# Working Style

Treat this repository as a public Senior QA Automation portfolio.

Assume another experienced QA Automation Engineer will review:

- Architecture
- Code quality
- Playwright best practices
- Git history
- Documentation

Prefer production-quality solutions over quick fixes.

Work from the existing repository.

Improve it incrementally.

Do not rebuild or significantly restructure the framework unless explicitly requested.

Follow the implementation order defined in:

- `ROADMAP.md`
- `docs/UI_AUTOMATION_TEST_PLAN.md`

When multiple valid solutions exist, prefer the approach most commonly used in professional Playwright projects.

Before making any significant or non-backward-compatible architectural change:

- Explain the reasoning.
- Describe the trade-offs.
- Wait for approval before implementing.

If you believe the current design can be improved:

- Recommend the improvement.
- Explain why.
- Describe the trade-offs.
- Do not silently replace the existing architecture.

---

# Implementation Workflow

For every implementation:

1. Review the existing implementation.
2. Implement the next logical increment.
3. Validate using:

```bash
npx playwright test --project=chromium
```

4. Fix any issues introduced by your changes.
5. Update documentation when the architecture or workflow changes.
6. Summarize:
   - Files modified
   - Tests executed
   - Results
   - Important design decisions
   - Recommended next step

---

# Primary Goal

The goal is **not** simply to create a working Playwright project.

The goal is to build a framework that:

- Follows Playwright best practices.
- Demonstrates Senior QA Automation engineering practices.
- Remains simple, maintainable, and easy to understand.
- Grows incrementally as new scenarios are automated.
- Serves as a professional GitHub portfolio project.

The repository should look like something that could realistically exist in a production engineering team.
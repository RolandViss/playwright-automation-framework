---
name: playwright-review
description: Review Playwright test code for locator quality, assertions, test independence, naming, hard-coded waits, unnecessary abstractions, and readability. Read-only — does not modify files.
disable-model-invocation: true
disallowed-tools: Edit, Write, NotebookEdit
argument-hint: [file-path]
---

# Playwright Review

Review Playwright test code without modifying it.

## Usage

/playwright-review [file-path]

- If a file path is given, review that file.
- If no file path is given, review the current uncommitted Playwright changes (`git status` / `git diff` under `tests/`).

## What to check

- Locator quality — stable, user-facing locators vs. brittle CSS/XPath
- Assertions — present, meaningful, not redundant
- Test independence — no shared state, no execution-order dependency
- Naming — test names describe expected user behaviour
- Hard-coded waits — `waitForTimeout`, fixed delays, etc.
- Unnecessary abstractions — Page Objects/fixtures/utils introduced without clear current need
- Readability

See `docs/standards/playwright-style-guide.md` for the locator and Page Object conventions this checklist evaluates against.

## Output format

Report back in exactly this structure:

1. **What is good**
2. **Problems found**
3. **Recommended improvements**
4. **Overall assessment**

## Rules

- Do not edit any files — this is a read-only review.

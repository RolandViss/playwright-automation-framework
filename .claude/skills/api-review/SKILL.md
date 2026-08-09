---
name: api-review
description: Review API test code for correct HTTP usage, status-code and response assertions, safe parsing, independence, and unnecessary abstractions. Read-only — does not modify files.
disable-model-invocation: true
disallowed-tools: Edit, Write, NotebookEdit
argument-hint: [file-path]
---

# API Review

Review API test code without modifying it. This is the API counterpart to `/playwright-review` — same review discipline, checklist adapted for HTTP/API tests instead of UI locators.

## Usage

/api-review [file-path]

- If a file path is given, review that file.
- If no file path is given:
  - Check `git status` / `git diff` for uncommitted files under `tests/`.
  - Identify which of those files contain Playwright API request tests (using the `request` fixture) or were otherwise created for an API scenario. Do not assume every uncommitted file under `tests/` is an API test.
  - Do not review unrelated UI test files.
  - If it's ambiguous which uncommitted files are in scope, report the candidate files and ask for clarification rather than guessing.

## What to check

- HTTP method and endpoint — correct for the scenario being tested
- Status-code assertion — present and meaningful, not just "no error"
- Response parsing — safe; doesn't assume a field exists without checking, doesn't throw on missing or unexpected data
- Response-content assertions — meaningful, not redundant
- Independence and repeatability — no shared state, no execution-order dependency, safe to re-run
- No brittle exact counts or unstable catalog values in assertions
- No frozen/hardcoded expected-response JSON fixtures
- Schema validation (`.parse()`) covers shape/contract; business-logic assertions stay separate, not mixed into or duplicated by the schema
- Schema constraints match the documented OpenAPI contract, not invented business assumptions
- No hardcoded secrets (API keys, tokens, credentials) in test code
- No unnecessary API client/helper abstractions introduced without clear current need
- Naming — test names describe expected behavior
- Readability

## Output format

Report back in exactly this structure:

1. **What is good**
2. **Problems found**
3. **Recommended improvements**
4. **Overall assessment**

## Rules

- Do not edit any files — this is a read-only review.

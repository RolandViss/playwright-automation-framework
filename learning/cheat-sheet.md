# Cheat Sheet

Standing reference of commands and concepts encountered in this project. Each entry appears once; existing entries are not duplicated.

## Commands

- `npx playwright test --project=chromium` — run tests against Chromium only (this project's default validation command).

## Playwright Concepts

- Prefer user-facing locators (`getByRole`, `getByText`) over CSS/XPath — resistant to markup changes.
- `page.pause()` and unconditional `page.screenshot()` calls are debugging aids, not committed-test code — `page.pause()` hangs headless/CI runs.

## Claude Code Concepts

- A project skill's slash command comes from its **folder name** (`.claude/skills/<name>/`), not the `name:` frontmatter field.
- `disable-model-invocation: true` — makes a skill manual-only; Claude can never auto-trigger it.
- `disallowed-tools` — structurally removes tool access while a skill runs (stronger than an instruction alone).
- `allowed-tools` — pre-approves tools for a skill's turn; does not itself restrict beyond what's listed.

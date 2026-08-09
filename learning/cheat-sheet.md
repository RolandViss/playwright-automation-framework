# Cheat Sheet

Standing reference of commands and concepts encountered in this project. Each entry appears once; existing entries are not duplicated.

## Commands

- `npm run test:chrome` — run tests against Chromium only (this project's default validation command; corrected from the earlier `npx playwright test --project=chromium`, which stopped being canonical once the npm scripts were added).

## Playwright Concepts

- Prefer user-facing locators (`getByRole`, `getByText`) over CSS/XPath — resistant to markup changes.
- `page.pause()` and unconditional `page.screenshot()` calls are debugging aids, not committed-test code — `page.pause()` hangs headless/CI runs.
- VS Code F5 debugging (breakpoints, not Inspector): launch config's `program` must be `node_modules/@playwright/test/cli.js`, not `node_modules/.bin/playwright` (a `.cmd` shim on Windows — not directly runnable by the Node debugger). Use `${relativeFile}` as an arg to debug whichever test file is currently open.
- Assert result-set properties (e.g. count > 0, every item matches a condition), not single-instance spot-checks, when a scenario's expected result is plural/general — a lone positive + lone negative check can pass while missing the actual requirement.
- `expect(async () => { ... }).toPass()` — retries an entire assertion block until it passes; use when there's no independent "ready" signal to wait on and the retried condition is itself the correctness check, not a proxy for it.
- Page Object Model: justify a new page object with *evidence* — a locator repeated across files, or a real distinct URL/DOM boundary — not just because a "target structure" doc mentions it.
- Standard POM split: page objects own locators and interactions (actions); tests own `expect(...)` assertions. Keeps page objects reusable across differently-asserting tests.
- Prefer explicit page-object construction in each test (`new LoginPage(page)`) over one page object returning another from a navigation method — keeps object lifecycle visible at the call site and avoids coupling page objects to each other.
- The "first-of-a-kind, stop and approve" rule applies to new *categories* of abstraction (first Page Object, first Fixture, ...), not new instances within an already-approved category — a third Page Object meeting the same justification bar as the first two is routine work.
- Page objects can `throw` a plain `Error` to guard their own invariants (e.g. failed data extraction) without adding `expect()` assertions — that keeps assertions in tests while still failing loudly and clearly where the real problem occurred, instead of silently returning a bad value (`?? ''`) that fails confusingly somewhere else.
- Fixing one code-quality issue can introduce a smaller one (e.g. making a comment self-contained can duplicate rationale that already existed elsewhere) — acceptable to leave until a third consumer justifies extracting a shared definition, not something to chase immediately.
- Isolate test suites needing different hosts/behavior (e.g. UI vs. API) via per-project `testDir` **and** per-project `baseURL` in `playwright.config.ts` — a shared top-level `baseURL` risks a project silently inheriting the wrong host.
- Playwright's `request` fixture calls endpoints directly (`request.get('/path')`) with no browser launch — used for API-only tests.
- Verify a real response body before writing assertions about its shape, same "don't assume, confirm" principle already applied to UI locators — e.g. a paginated `{data, total, ...}` envelope instead of a raw array.
- Check for a raw OpenAPI/Swagger spec (often at `/docs`, `/swagger.json`, or `/api-docs.json` on the API host) before inferring endpoint behavior from browser network traffic — a documented contract is more reliable than inspection alone, and lets you compare docs-vs-live directly.
- Zod schemas should encode only documented contract constraints (e.g. `.int()` when OpenAPI says `"integer"` vs plain `z.number()` for `"number"`), not assumed "sensible" business values (`.positive()`, `.min()`) unless the contract actually documents that minimum.
- HTTP `QUERY` (and other non-standard methods) work via Playwright's `request.fetch(url, { method, data })`, not the named shorthand methods (`.get()`/`.post()`/etc.) — `data` as a plain object auto-sets `Content-Type: application/json`.
- When checking two sets are meant to be fully disjoint (e.g. paginated results), use `array.every((x) => !other.includes(x))`, not `.some(...)` — `.some()` only proves partial difference, not full disjointness.

## Claude Code Concepts

- A project skill's slash command comes from its **folder name** (`.claude/skills/<name>/`), not the `name:` frontmatter field.
- `disable-model-invocation: true` — makes a skill manual-only; Claude can never auto-trigger it.
- `disallowed-tools` — structurally removes tool access while a skill runs (stronger than an instruction alone).
- `allowed-tools` — pre-approves tools for a skill's turn; does not itself restrict beyond what's listed.
- When a judgment call gets reused (e.g. "a new instance of an already-approved pattern doesn't need a fresh approval pause"), codify it directly into the relevant Skill's workflow/rules instead of relying on it being re-explained each time.
- A documentation fix "shown as a diff" isn't the same as "applied" — re-verify actual file content before assuming an earlier-discussed fix landed, rather than trusting a prior approval was carried out.

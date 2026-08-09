# Learning Log

Chronological record of what was learned in this project, one entry per completed task or session.

<!-- Entries are appended below by /learning-log -->

## 2026-08-02 — Claude Code Skills: designing and building project skills

- Learned: a project skill's slash command comes from its **folder name** (`.claude/skills/<name>/SKILL.md`), not the `name:` frontmatter field.
- Learned: `disable-model-invocation: true` makes a skill manual-only — Claude can never auto-trigger it, only an explicit `/command` can.
- Learned: `disallowed-tools` structurally removes tool access while a skill runs (used to make `playwright-review` genuinely read-only, not just instructed to be).
- Confirmed by decision-making: chose to split `/learning-log` into a zero-friction default mode and a separate opt-in `review` mode, after weighing that quizzing on every task completion adds friction and risks the tool being skipped.
- Not yet confirmed: whether the underlying frontmatter fields (`disallowed-tools` vs `allowed-tools`, manual vs auto invocation) could be explained unprompted, without this conversation as reference — good candidate for `/learning-log review` once revisited.

**Suggested next topic:** `docs/standards/architecture-principles.md` (writing it, not just following it) — today's decisions repeatedly hinged on judging when an abstraction or automatic action is justified (Page Objects, ROADMAP.md edit boundaries, single- vs two-mode skill design). Writing that principle down now would consolidate something already exercised several times today, which is a stronger continuation than the next unchecked ROADMAP item at face value ("Create professional folder structure," which is broader and not really a study topic) or jumping straight to Page Objects (premature with only one test in place).

## 2026-08-02 — VS Code debugging setup for Playwright (task paused, not completed)

- Discussed: to debug Playwright tests with real breakpoints via VS Code's F5 (rather than the Playwright Inspector), a Node launch config's `program` must point at the actual entry file — `node_modules/@playwright/test/cli.js` — not `node_modules/.bin/playwright`. On Windows, `.bin/playwright` is a `.cmd` shim, which VS Code's Node debugger can't execute directly.
- Discussed: `${relativeFile}` in a VS Code launch config resolves to whichever file currently has focus, so one config can debug any open test file rather than a hardcoded path.
- Not yet confirmed: none of this was actually verified end-to-end — the task was interrupted before `.vscode/launch.json` was created, so nothing here has been run or tested. This entry reflects reasoning discussed, not a working result.

**Suggested next topic:** finish the `.vscode/launch.json` setup before starting anything new — it's mid-flight, and picking up a fresh scenario (e.g. UI-004) ahead of it would leave this thread hanging. Once it's created and verified, UI-004 (search for a product) is next per the test plan.

## 2026-08-03 — UI-004 (search for a product): general assertions and a real race condition

- Learned: asserting "at least one match visible" + "one specific unrelated item absent" is weaker evidence than the scenario's actual (plural/general) expected result. Closing that gap meant asserting a property over the *whole* result set (count > 0, every result contains the search term) instead of two single-instance spot-checks.
- Learned: a test can pass reliably standalone and still hide a real race condition under parallel execution — this one only surfaced once, under `npm run test:chrome`'s parallel workers, because the results grid could briefly still show the previous unfiltered list after the "Searched for" heading had already updated.
- Learned: `expect(async () => {...}).toPass()` retries an entire assertion block until it passes — useful specifically when there's no independent "ready" signal (no verified loading spinner, no safe count-based marker) to wait on beforehand, because the retried condition is the actual correctness condition, not a proxy for it.
- Confirmed by decision-making: explicitly declined to add a `page.waitForResponse(...)` network-wait optimization for this — no demonstrated need, and it would couple the UI test to an implementation detail (the existence/shape of a specific network call) rather than user-visible behavior.
- Not yet confirmed: whether the trade-off of `toPass()` (slower failure detection on a genuine regression, since it retries the full timeout before failing) was fully internalized versus just approved in the moment — worth a `/learning-log review` pass later.

**Suggested next topic:** UI-005 (open product details) — direct continuation of UI-004, since a search result now provides a product to open next, per the test plan's ordering. Separately: the `.vscode/launch.json` thread from the prior entry is still genuinely unresolved — nothing since has confirmed whether it was abandoned or is still intended, so it isn't being folded into either "done" or "next" here.

## 2026-08-03 — First Page Object Model refactor

- Learned: the deciding evidence for whether a page object is justified isn't "the target folder structure mentions it" — it's an actual repeated locator across files, or a real distinct URL/DOM boundary. `Sign in` was written 3 times across 2 files before this refactor; that's what justified `HomePage`, not the docs.
- Learned: search results rendering on the same URL (`/`) rather than navigating away meant a separate `SearchPage` would have modeled a page boundary that doesn't exist in the app — confirmed by checking actual navigation behavior, not assumed.
- Confirmed by decision-making: pushed back on `HomePage.clickSignIn()` returning a `LoginPage` instance (a common POM chaining pattern) in favor of explicit `new LoginPage(page)` construction in each test — trading a little repetition for visible object lifecycle and no coupling between page objects.
- Confirmed by decision-making: standard POM split applied deliberately — locators and interactions in page objects, `expect(...)` assertions stay in tests, including the `toPass()` retry logic, which stayed test-side rather than being generalized into the page object without a second use case to justify it.
- Not yet confirmed: whether the reasoning for *not* building `BasePage`, fixtures, or a test-data layer here would be re-derived independently, or whether it was absorbed from this session's discussion — worth a `/learning-log review` check later.

**`ROADMAP.md` note:** `Add BasePage` remains unchecked deliberately, not as an open gap — it was considered and explicitly rejected for now (no shared behavior between the two page objects yet to justify it).

**Suggested next topic:** UI-005 (open product details) — now genuinely next, since the POM structure this scenario will extend (`HomePage` gaining an `openProduct()`-style action) is in place. The `.vscode/launch.json` thread remains unresolved for a third entry running — flagging that pattern itself, not just the thread.

## 2026-08-03 — UI-005 (open product details): extending an approved pattern, and where assertions vs. errors belong

- Learned: the stop-and-approve gate for "first-of-a-kind" abstractions is about new *categories* of abstraction, not new *instances* within an already-approved one — creating `ProductPage` (a third Page Object) didn't need a fresh pause, because it met the same evidence bar (real URL, real DOM) already approved for `HomePage`/`LoginPage`. Applying an approved pattern to new qualifying evidence is routine work, not a new decision.
- Learned: capturing the *actual* value acted on (the clicked product's name) and asserting the next page reflects that same value is a stronger check than asserting a fixed/hardcoded value — it verifies the right thing happened, not just that something plausible-looking did.
- Confirmed by decision-making: when self-review flagged a silent `?? ''` fallback masking failed extraction, the fix was to `throw` a clear `Error` inside the page object rather than add an `expect()` there — page objects can still guard their own invariants without taking on the test's job of assertions. A sharper distinction than "page objects never check anything."
- Not yet confirmed: whether the "first-of-a-kind gate = new abstraction category, not new instance" reasoning would be re-derived independently for a *different* kind of abstraction (e.g. the first Fixture, when that day comes) — worth testing then, not now.

**Unexpected repository state noticed (not modified):** `ROADMAP.md`'s `Add BasePage` line has been removed entirely from the UI Testing section — not unchecked, gone. Flagging per the report-without-touching rule.

**Suggested next topic:** this is a genuine fork worth naming explicitly rather than defaulting to the next scenario. `ROADMAP.md`'s Foundation section is now fully checked — the condition you said would trigger a two-day pause to focus on TypeScript. If that's still the plan, this is the natural point to start it. If framework work continues instead, UI-006 (add a product to the cart) is next, since it directly requires the product-details page this session just built.

## 2026-08-03 — Codifying a judgment call into `/playwright-implement`, and a re-review of the UI-005 fix

- Learned: a second review pass on the same code can surface a new, honest finding even when nothing regressed — fixing the "comment isn't self-contained" nit on `openFirstProduct()` (previous entry) introduced a small duplication: the same `data-test` rationale is now written twice, in different wording, a few lines apart in `HomePage.ts`. Not a bug, but a real trade-off worth naming rather than treating the earlier fix as unambiguously complete.
- Confirmed by decision-making: rather than re-deriving "a new page object meeting the established evidence bar doesn't need a fresh approval pause" by hand each time, that reasoning got written directly into `/playwright-implement`'s workflow (step 4) and Rules — turning a one-off judgment call from the `ProductPage` decision into a durable, reusable rule the Skill applies automatically going forward.
- Confirmed by decision-making: explicitly declined to add API-only guidance to the same Skill update, since no API tests or conventions exist yet — "evolve the Skill when the repository evolves, not in anticipation."
- Learned: "when extending an existing page object, preserve its established style, naming, and responsibility" was added as an explicit Rule — something already being done in practice, now stated so it doesn't have to be re-noticed each time.

**Suggested next topic:** the fork from the previous entry is still open and unresolved by this segment — TypeScript-focused pause (Foundation is complete, the stated trigger condition) vs. UI-006 (add a product to the cart, the next framework scenario). This is the second entry running without an answer to that fork; not resolving it here either, just carrying it forward explicitly rather than defaulting to one side.

## 2026-08-04 — API-001: first API test and API testing workflow

- Learned: isolating API tests from UI browser projects requires per-project `testDir` **and** per-project `baseURL` in `playwright.config.ts` — a shared top-level `baseURL` would let the API project silently inherit the UI host, since nothing else would catch that until a request failed confusingly.
- Learned: Playwright's `request` fixture calls endpoints directly, no browser needed — confirmed the real `/products` response before writing assertions, and it turned out to be a paginated envelope (`{data, current_page, total, ...}`), not a raw array. This validated the test plan's earlier decision to avoid naming specific response fields before implementation.
- Learned: `/api-implement`'s workflow mirrors `/playwright-implement`'s shape (read plan → implement → validate → self-review → report), swapping Page-Object-specific steps for "propose the test command, don't touch `package.json` without approval," and reusing the same category-vs-instance distinction for the first-of-a-kind gate that was first established for `ProductPage`.
- Confirmed by demonstration, not just configuration: the full suite (`npm test`) showed API-001 running exactly once while the 5 UI scenarios ran ×3 (chromium/firefox/webkit) across two separate check-ins — direct proof the project isolation works, not just that it was configured to.
- Confirmed by decision-making: a documentation fix "shown as a diff" isn't the same as "applied." Several fixes (`implementation-workflow.md`'s Chromium-only line, `CLAUDE.md`'s stale folder-structure wording, `README.md`'s missing doc links) were proposed and discussed across multiple turns but only actually landed once re-verified against real file content — not simply assumed from an earlier approval. Worth keeping as a standing check going forward, not a one-off catch.
- Not yet confirmed: whether the reasoning for `api-review`'s checklist differing from `playwright-review`'s (dropped "hard-coded waits," added "safe response parsing" and "no hardcoded secrets") would be re-derived independently — a good `/learning-log review` candidate later.

**Observation, not a new open thread:** substantial framework work continued straight through this API milestone rather than pausing — the TypeScript-focused pause flagged as a fork two entries ago doesn't appear to have happened. Noting this as what actually occurred, not re-flagging it as still-open. The `.vscode/launch.json` thread, by contrast, hasn't resurfaced at all across this entire milestone — likely deprioritized in practice even though never explicitly closed; not chasing it further unless it comes up again.

**Suggested next topic:** API-002 (search products by name) — direct continuation in the same file (`tests/api/products.spec.ts`), next in the Initial batch per the test plan's ordering.

## 2026-08-04 — GET /products golden-reference milestone: contract-driven testing

- Learned: the real OpenAPI/Swagger spec was discoverable at `/docs` on the API host — checking for a raw machine-readable contract before inferring behavior from browser network traffic turned out to be a meaningfully more reliable research method than the manual inspection used for API-001. Confirmed exact query parameters (`by_brand`, `by_category`, `is_rental`, `between`, `sort`, `page`) and the full response schema this way, not guessed.
- Learned: comparing the documented contract against live responses field-by-field surfaced three real discrepancies (`brand.slug` and `category.parent_id`/`sub_categories` documented but never returned by this endpoint; `from`/`to` documented as non-nullable `integer` but actually `null` on an empty page) — the discipline applied was to model each transparently with an inline comment explaining the gap, not to silently trust either the docs or the live data alone.
- Learned: Zod schema constraints should only encode what the contract documents — dropped `.positive()`/`.min(1)` since no minimum was documented, and distinguished `.int()` (for fields documented as `"integer"`) from plain `z.number()` (for `price`, documented as `"number"`). Business assumptions about "sensible" values belong in test assertions, not the schema.
- Learned: HTTP `QUERY` on this API requires `Content-Type: application/json` plus a body (even `{}`) or it returns `415` — an undocumented-in-summary nuance only found by testing. Playwright's `request.fetch(url, { method, data })` handles arbitrary/non-standard HTTP methods like `QUERY` correctly, not just the named verb methods (`get`/`post`/etc.).
- Confirmed by decision-making: pushed back on "build the framework perfectly from the beginning" as a general policy — reasoning through *why* extracting the Zod schema was still justified (it solved an already-existing problem: duplicated type/assertion logic) while genuinely premature abstraction (e.g. this repo's own original guessed `BasePage.ts`) had already failed once for real. The distinction that held up: solves a current problem → justified now; predicts a future one → wait for evidence.
- Learned: self-review caught a real assertion-strength gap — `array.some(id not in other array)` only proves partial difference; `array.every(id not in other array)` proves full disjointness, which is what correct pagination actually guarantees. Worth checking which one a test actually needs, not defaulting to the first one that passes.

**Collaboration note, not a technical lesson:** this closes out the Claude-written portion of API work. The next endpoint will be implemented manually; the working mode shifts to teaching, hints, and review rather than writing the implementation — worth knowing for anyone picking this log up later, since less code being written going forward is a deliberate change, not a gap.

**Suggested next topic:** none from the framework's own sequencing — the next step is the user implementing an endpoint manually (likely `/products/search`, next in the test plan), with review/teaching support rather than direct implementation.

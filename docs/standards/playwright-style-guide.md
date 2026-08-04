# Playwright Style Guide

## Purpose

Reference for the coding conventions already established in this repository: test naming and structure, Page Object structure, and locator selection.

This file does not own process or timing decisions. When to pause for approval, when to extend an existing Page Object versus create a new one, where assertions belong, and explicit page-object construction are defined in `.claude/skills/playwright-implement/SKILL.md` and are not repeated here.

The examples below illustrate principles, not templates. Match the reasoning — not the exact method names or class shape — when a scenario's actual needs differ.

## Test naming and file structure

- One `test()` per scenario, named to describe the expected user behavior, not the mechanics — e.g. `'Login fails with invalid credentials'`, not `'test login'`.
- One spec file per page or feature area, not per scenario — see `tests/ui/sign-in.spec.ts`, which holds two related scenarios in one file.
- Each test is self-contained: constructs its own page objects and starts from an explicit entry point (e.g. `homePage.goto()`), with no shared state or ordering dependency between tests.

## Page Object structure

Reference: `pages/HomePage.ts`, `pages/LoginPage.ts`.

- Constructor takes a single `Page` argument: `constructor(private readonly page: Page) {}`.
- Locators are exposed as getters (e.g. `get signInLink()`), not methods — a locator is a static description, not an action.
- Interactions are `async` methods (e.g. `async login(...)`, `async search(...)`).
- A Page Object exposes only the getters/methods its current scenarios actually use — see `pages/ProductPage.ts`, which has no action methods yet because none are needed until a scenario requires one. Don't build a fuller interface than what's used today.

## Locator selection

Prefer the most specific, stable, user-facing locator available, rather than a fixed mechanical order. Common semantic options: `getByRole`, `getByLabel`, `getByPlaceholder`, `getByText`. Role-based locators are generally preferable when the element has a meaningful accessible role and name.

When no suitable user-facing locator exists:

- Use `data-test` as the next choice.
- Use CSS selectors only when semantic locators and `data-test` are both unavailable.
- Avoid XPath unless there is no reasonable alternative.
- Justify any unusual CSS or XPath usage with a brief comment at its point of definition.

A `data-test` locator doesn't need its own comment when the choice is obvious or already covered by an established convention in this repository — e.g. product name elements are consistently identified this way across `HomePage` (`getSearchResultNames`, `openFirstProduct`). Comment it when the reason isn't obvious from the code alone — see `pages/LoginPage.ts`'s `errorMessage` getter, which explains why no ARIA role exists and why exact wording shouldn't be asserted.

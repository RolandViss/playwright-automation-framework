# API Automation Test Plan

## 1. Purpose

This document defines the initial API automation scope for the Practice Software Testing API.

The goal is to build coverage gradually, starting from read-only endpoints, using small and meaningful scenarios grounded in the API's actual behavior. Each scenario is automated only after its real request and response contract is confirmed during implementation — not assumed in advance.

## 2. Application Under Test

- **Application:** Practice Software Testing API
- **Base URL:** `https://api.practicesoftwaretesting.com`
- **Automation tool:** Playwright (`request` fixture)
- **Language:** TypeScript

## 3. Test Objectives

The initial automated API test suite should verify that:

- core catalog data (products, brands, categories) can be retrieved;
- product search returns relevant results;
- product lookups behave correctly for both valid and invalid identifiers;
- authentication failures are handled correctly.

## 4. API Design Principles

- Start with read-only endpoints; defer scenarios that create, modify, or delete data until authentication and mutation handling are explicitly designed.
- One scenario per test, verifying one behavior.
- Every test contains a meaningful assertion — a status code alone is not sufficient; verify relevant response content too.
- Avoid brittle assumptions about exact counts, specific catalog entries, or other data that could change — verify structure and relationships, not fixed values.
- Introduce abstractions (API client, fixtures, authentication helpers) only after a repeated, demonstrated need, not in anticipation of one.

## 5. Initial Test Scenarios

### API-001 — Retrieve the product catalog

**Priority:** High
**Type:** Smoke

**Preconditions**

- The API is available.

**Steps**

1. Request the product catalog from `/products`.

**Expected result**

- The request succeeds.
- The response contains a non-empty list of products.

**Automation status:** Completed

---

### API-002 — Search products by name

**Priority:** High
**Type:** Functional

**Preconditions**

- The API is available.

**Steps**

1. Request products from `/products/search` using a valid search term.

**Expected result**

- The request succeeds.
- Returned products relate to the search term.

**Automation status:** Planned

---

### API-003 — Retrieve product details with a valid ID

**Priority:** High
**Type:** Functional

**Preconditions**

- A valid product ID is discovered by the test itself (e.g. from the product catalog), not hardcoded or reused from another test.

**Steps**

1. Request product details from `/products/{id}` using the discovered ID.

**Expected result**

- The request succeeds.
- The response includes core product details. Exact fields are confirmed during implementation.

**Automation status:** Planned

---

### API-004 — Retrieve product details with a nonexistent ID

**Priority:** High
**Type:** Negative

**Preconditions**

- The test uses an identifier that does not correspond to any real product (e.g. a syntactically valid but fabricated ID), generated within the test itself rather than hardcoded.

**Steps**

1. Request product details from `/products/{id}` using the fabricated ID.

**Expected result**

- The request is rejected.
- The response indicates the product was not found.

**Automation status:** Planned

---

### API-005 — Login fails with invalid credentials

**Priority:** High
**Type:** Negative

**Test data**

- Email: invalid test email
- Password: invalid test password

**Steps**

1. Submit invalid credentials to `/users/login`.

**Expected result**

- The request is rejected.
- The response indicates the user is not authenticated.

**Automation status:** Planned

---

### API-006 — Retrieve current user while unauthenticated

**Priority:** High
**Type:** Negative

**Preconditions**

- No authentication token is provided.

**Steps**

1. Request the current user from `/users/me` without authentication.

**Expected result**

- The request is rejected.
- The response indicates the user is not authenticated.

**Automation status:** Planned

## 6. Next Batch

Lower-priority scenarios, planned but not part of the initial committed scope. Sequenced after the Initial Test Scenarios are implemented and their real contracts confirmed.

### API-007 — Retrieve the brand list

**Priority:** Medium
**Type:** Functional

**Preconditions**

- The API is available.

**Steps**

1. Request the brand list from `/brands`.

**Expected result**

- The request succeeds.
- The response contains a non-empty list of brands.

**Automation status:** Planned

---

### API-008 — Retrieve the category tree

**Priority:** Medium
**Type:** Functional

**Preconditions**

- The API is available.

**Steps**

1. Request the category structure from `/categories/tree`.

**Expected result**

- The request succeeds.
- The response contains a valid, structured category hierarchy.

**Automation status:** Planned

---

### API-009 — Retrieve related products

**Priority:** Low
**Type:** Functional

**Preconditions**

- A valid product ID is discovered by the test itself, not hardcoded or reused from another test.

**Steps**

1. Request related products from `/products/{id}/related`.

**Expected result**

- The request succeeds.
- The response is a list, which may be empty for some products.

**Automation status:** Planned

## 7. Automation Guidelines

See `.claude/skills/api-review/SKILL.md` for the checklist automation quality is evaluated against. This section intentionally does not restate it.

## 8. Execution Strategy

API tests run once per test run, not per browser project, since HTTP requests have no browser-specific behavior. This is enforced by a dedicated `api` project in `playwright.config.ts`, added together with the first API test (API-001).

Run with `npm run test:api`, or directly with `npx playwright test --project=api`.

## 9. Future Scope

Future coverage may include:

- creating, updating, and deleting products or other resources;
- authenticated scenarios requiring a valid user session;
- request and response schema or contract validation;
- error-response shape consistency across endpoints;
- combined API and UI workflows;
- CI execution and reporting for API tests.

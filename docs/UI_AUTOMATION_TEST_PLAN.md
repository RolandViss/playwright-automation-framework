# UI Automation Test Plan

## 1. Purpose

This document defines the initial UI automation scope for the **Practice Software Testing** application.

The goal is to build the Playwright framework gradually, using small, stable, and meaningful scenarios. Each scenario should be automated only after its expected behaviour is understood manually.

## 2. Application Under Test

- **Application:** Practice Software Testing
- **Base URL:** `https://practicesoftwaretesting.com`
- **Automation tool:** Playwright
- **Language:** TypeScript

## 3. Test Objectives

The initial automated test suite should verify that:

- the main user-facing pages are available;
- navigation works correctly;
- authentication errors are handled correctly;
- users can search for products;
- product information is displayed correctly;
- core shopping workflows behave as expected.

## 4. Initial Test Scenarios

### UI-001 — Open the home page

**Priority:** High  
**Type:** Smoke

**Preconditions**

- The application is available.

**Steps**

1. Open the application home page.

**Expected result**

- The home page loads successfully.
- The **Sign in** link is visible.

**Automation status:** In progress

---

### UI-002 — Open the sign-in page

**Priority:** High  
**Type:** Smoke

**Preconditions**

- The home page is open.

**Steps**

1. Click the **Sign in** link.

**Expected result**

- The sign-in page opens.
- The login form is visible.

**Automation status:** In progress

---

### UI-003 — Login with invalid credentials

**Priority:** High  
**Type:** Negative

**Preconditions**

- The sign-in page is open.

**Test data**

- Email: invalid test email
- Password: invalid test password

**Steps**

1. Enter an invalid email.
2. Enter an invalid password.
3. Submit the login form.

**Expected result**

- The user is not authenticated.
- A clear validation or authentication error is displayed.

**Automation status:** In progress

---

### UI-004 — Search for a product

**Priority:** High  
**Type:** Functional

**Preconditions**

- The home page is open.

**Steps**

1. Enter a valid product name in the search field.
2. Start the search.

**Expected result**

- Matching products are displayed.
- Unrelated products are not displayed.

**Automation status:** Completed

---

### UI-005 — Open product details

**Priority:** High  
**Type:** Functional

**Preconditions**

- At least one product is displayed.

**Steps**

1. Select a product.

**Expected result**

- The product details page opens.
- The product name is visible.
- The product price is visible.
- The product description is visible.

**Automation status:** Completed

---

### UI-006 — Add a product to the cart

**Priority:** High  
**Type:** Functional

**Preconditions**

- A product details page is open.

**Steps**

1. Select a quantity.
2. Add the product to the cart.
3. Open the cart.

**Expected result**

- The selected product is present in the cart.
- The correct quantity is displayed.
- The calculated price is correct.

**Automation status:** Planned

## 5. Automation Guidelines

- Tests should be independent and repeatable.
- Tests should use stable, user-facing locators where possible.
- Hard-coded waits should not be used.
- Each test should contain a clear verification.
- Test names should describe expected user behaviour.
- Generated reports, screenshots, videos, and traces should not be committed to Git.
- New framework abstractions should be introduced only when they provide clear value.

## 6. Execution Strategy

During development, tests should initially run in Chromium.

Cross-browser execution in Firefox and WebKit should be enabled after the scenarios are stable.

## 7. Future Scope

Future coverage may include:

- valid user registration;
- successful login;
- password reset;
- product filtering and sorting;
- cart updates and removal;
- checkout;
- API testing;
- combined API and UI workflows;
- CI execution;
- reporting and test data management.

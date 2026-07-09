# Folder Structure

## Goal

Create a clean framework structure that can support UI tests, API tests, page objects, fixtures, utilities, and test data.

## Target Structure

```text
playwright-automation-framework/
│
├── docs/
│
├── tests/
│   ├── ui/
│   └── api/
│
├── pages/
├── fixtures/
├── utils/
├── test-data/
│
├── package.json
├── package-lock.json
├── playwright.config.ts
├── .gitignore
└── README.md
```

## Create Folders on Windows

```bash
mkdir tests\ui tests\api pages fixtures utils test-data docs
```

## Folder Purpose

### `tests/ui`

Stores UI test specifications.

Example:

```text
login.spec.ts
products.spec.ts
cart.spec.ts
```

### `tests/api`

Stores API test specifications.

Example:

```text
products-api.spec.ts
users-api.spec.ts
```

### `pages`

Stores Page Object classes.

Example:

```text
BasePage.ts
LoginPage.ts
ProductsPage.ts
```

### `fixtures`

Stores custom Playwright fixtures.

Fixtures help reuse setup logic, such as logged-in sessions or prepared test data.

### `utils`

Stores helper functions.

Example:

```text
config reader
random data generator
API helpers
```

### `test-data`

Stores test data separately from test code.

Example:

```text
users.json
products.json
```

### `docs`

Stores project documentation and learning notes.

## Best Practice

Do not put everything into one folder.

Good framework structure helps with:

- readability
- maintainability
- interview explanation
- reuse in future projects

# Folder Structure

## Goal

Document the current folder structure of this framework, and the principle used to decide when a new folder gets added.

## Current Repository Structure

```text
playwright-automation-framework/
│
├── docs/
├── tests/
│   ├── ui/
│   └── api/
├── pages/
├── learning/
├── .claude/
│   └── skills/
│
├── CLAUDE.md
├── ROADMAP.md
├── package.json
├── package-lock.json
├── playwright.config.ts
├── .gitignore
└── README.md
```

## Folder Purpose

### `tests/ui`

Stores UI test specifications.

Current files:

```text
home.spec.ts
sign-in.spec.ts
search.spec.ts
product-details.spec.ts
```

### `tests/api`

Stores API test specifications.

Current files:

```text
products.spec.ts
```

### `pages`

Stores Page Object classes.

Current files:

```text
HomePage.ts
LoginPage.ts
ProductPage.ts
```

### `docs`

Stores project documentation.

### `learning`

Stores the personal learning journal and cheat sheet, maintained by the `/learning-log` Skill.

### `.claude/skills`

Stores project Skills — reusable, manually-invoked commands (e.g. `/playwright-review`, `/playwright-implement`, `/api-review`, `/api-implement`, `/learning-log`).

## Adding New Folders

Folders such as `fixtures/`, `utils/`, or `test-data/` are not part of the current structure. Add them only when a real use case justifies them — not in anticipation of future needs.

See `ROADMAP.md` for planned future work.

## Best Practice

Do not put everything into one folder.

Good framework structure helps with:

- readability
- maintainability
- interview explanation
- reuse in future projects

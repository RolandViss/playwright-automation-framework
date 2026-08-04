# Playwright Automation Framework

Professional Playwright + TypeScript automation framework for UI and API testing.

## Application Under Test

```text
https://practicesoftwaretesting.com
```

## Planned Features

- Playwright + TypeScript
- UI tests
- API tests
- Page Object Model
- Fixtures
- Test data management
- Environment configuration
- HTML / JUnit / Allure reports
- Jenkins CI/CD
- GitHub Actions
- Docker support

## Documentation

Documentation is stored in the `docs` folder.

Start here:

```text
docs/setup/project-setup.md
docs/setup/github-setup.md
docs/git/git-workflow.md
docs/architecture/folder-structure.md
docs/UI_AUTOMATION_TEST_PLAN.md
docs/API_AUTOMATION_TEST_PLAN.md
docs/standards/implementation-workflow.md
docs/standards/playwright-style-guide.md
```

## Daily Learning Workflow

1. Check the next item in `ROADMAP.md`.
2. Implement one small increment with Claude.
3. Ask questions until you understand the solution.
4. Run `/playwright-review` to review the implementation.
5. Commit and push the changes.
6. Run `/learning-log` to update the journal, cheat sheet, and roadmap progress.

For API scenarios, use `/api-implement` and `/api-review` in place of steps 2 and 4, and validate with `npm run test:api`.

## Learning Review

Run periodically:

```text
/learning-log review
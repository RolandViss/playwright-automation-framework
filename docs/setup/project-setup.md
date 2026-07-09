# Project Setup

## Goal

Create a new Playwright + TypeScript project on Windows and verify that it works.

## Prerequisites

Install Node.js first.

Check installation:

```bash
node -v
npm -v
```

Expected result:

```text
v24.x.x
11.x.x
```

Exact versions can be different. The important thing is that both commands return versions.

## Create Playwright Project

Go to the folder where you keep your automation projects:

```bash
cd C:\Projects
```

Create a Playwright project:

```bash
npm init playwright@latest
```

Recommended answers:

```text
TypeScript: Yes
Tests folder: tests
GitHub Actions: No
Install Playwright browsers: Yes
```

## Run First Test

```bash
npx playwright test --project=chromium
```

Expected result:

```text
2 passed
```

## Open HTML Report

```bash
npx playwright show-report
```

This starts a local report server. To stop it, press:

```text
Ctrl + C
```

## Notes

The generated example test is only used to confirm that Playwright works. Later it can be deleted and replaced with real framework tests.

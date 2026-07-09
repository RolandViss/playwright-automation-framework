# Git Workflow

## Goal

Use Git in a clean and professional way during framework development.

## Daily Workflow

Before changing code:

```bash
git status
```

After finishing a small logical change:

```bash
git add .
git status
git commit -m "Meaningful commit message"
git push
```

## Good Commit Messages

Good examples:

```text
Initial Playwright project
Create framework folder structure
Add BasePage
Implement login page object
Add first UI test
Configure HTML and JUnit reports
Add Jenkins pipeline
```

Bad examples:

```text
update
fix
changes
work
final
```

## Rule

One commit should represent one logical change.

Examples:

```text
Create folders = one commit
Add BasePage = one commit
Add LoginPage = one commit
Add login tests = one commit
```

This makes the project history easy to understand.

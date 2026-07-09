# GitHub Setup

## Goal

Connect a local Playwright project to a GitHub repository and push the first commit.

## Step 1: Create GitHub Repository

Go to GitHub and create a new repository.

Recommended name:

```text
playwright-automation-framework
```

Recommended options:

```text
Public: Yes
Add README: No
Add .gitignore: No
Add license: No
```

Why no README?

Because the Playwright project already exists locally. An empty GitHub repository avoids merge conflicts during the first push.

## Step 2: Initialize Git Locally

Open terminal inside the Playwright project folder.

```bash
git init
```

Check status:

```bash
git status
```

Expected result:

```text
No commits yet
Untracked files
```

## Step 3: Connect Local Project to GitHub

Replace the URL with your own repository URL:

```bash
git remote add origin https://github.com/RolandViss/playwright-automation-framework.git
```

Verify connection:

```bash
git remote -v
```

Expected result:

```text
origin  https://github.com/... (fetch)
origin  https://github.com/... (push)
```

## Step 4: Stage Files

```bash
git add .
```

Check what will be committed:

```bash
git status
```

Expected result:

```text
Changes to be committed
```

Make sure generated folders are not staged:

```text
node_modules
playwright-report
test-results
```

If they are not shown, `.gitignore` is working correctly.

## Step 5: First Commit

```bash
git commit -m "Initial Playwright project"
```

## Step 6: Rename Branch to Main

```bash
git branch -M main
```

## Step 7: Push to GitHub

```bash
git push -u origin main
```

Expected result:

```text
branch 'main' set up to track 'origin/main'
```

Refresh GitHub. The project files should be visible in the repository.

## If Push Is Rejected

This usually happens if the GitHub repository was created with a README.

Run:

```bash
git pull origin main --allow-unrelated-histories
```

If Vim opens a merge message:

```text
Press Esc
Type :wq
Press Enter
```

Then push again:

```bash
git push -u origin main
```

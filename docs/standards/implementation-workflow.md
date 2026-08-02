# Implementation Workflow

## Goal

A consistent process for implementing each change, so every increment is reviewed, validated, and reported the same way.

## Workflow

1. Review the existing implementation relevant to the task.
2. Implement the next logical increment only — no unrelated changes.
3. Validate and fix, using:

   ```bash
   npx playwright test --project=chromium
   ```

4. Update documentation only if this change altered architecture or workflow.
5. Summarize the change:
   - Files modified
   - Tests executed and results
   - Notable design decisions
   - Recommended next step

## Scope

- Applies per implementation task, not to the project as a whole.
- Validation is Chromium-only.

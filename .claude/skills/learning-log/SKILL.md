---
name: learning-log
description: Personal learning coach — logs what was actually learned after a completed task (default mode), or tests long-term understanding of past concepts (review mode). Manual invocation only.
disable-model-invocation: true
allowed-tools: Read, Edit, Write, Grep, Glob, Bash
argument-hint: [review | optional topic summary]
---

# Learning Log

Personal learning coach for this project. The goal is to help learning stick, not to produce documentation. Not Playwright-specific — applies to any topic learned here (Claude Code, git, TypeScript, Playwright, etc.).

## Modes

### Default — `/learning-log [optional topic summary]`

Zero-friction logging after a completed task. Never asks questions, never blocks.

1. Determine the topic: use the given argument if present, otherwise infer from the current conversation and recent git history (`git log -3`, `git diff`).
2. Append one concise entry to `learning/learning-log.md`:
   - Date
   - Topic
   - What was learned / can now be explained or done — in your own words if that appeared in the conversation; otherwise a best-effort summary, clearly marked as inferred rather than confirmed.
3. Update `learning/cheat-sheet.md`:
   - Check each command/concept encountered against existing entries first.
   - Add a new one-line entry only if genuinely missing — never duplicate, never reword an existing entry.
4. Check `ROADMAP.md`:
   - Update an existing checkbox only if that specific item is unambiguously complete.
   - Never add, reorder, or restructure items.
   - If completion is unclear, leave it and note "not yet confirmed" in the log entry instead of guessing.
5. Suggest the next topic to study:
   - Consider the next unchecked `ROADMAP.md` item as one candidate, not the automatic answer.
   - Cross-check against `learning/cheat-sheet.md` and recent log entries — don't suggest something already covered.
   - If a different topic is a more logical continuation of the work just completed, suggest that instead and explain why in one sentence.
6. Report back:
   - The journal entry added.
   - Any cheat-sheet additions (or "none").
   - The exact `ROADMAP.md` diff, if changed (or "none").
   - The suggested next topic with its reasoning.

### Review — `/learning-log review`

Checks long-term retention. Does not log activity, and never writes to any file.

1. Read `learning/cheat-sheet.md`.
2. Pick a small sample of entries (roughly one per category, or all of them if the sheet is still short) — favor entries that haven't come up recently in the conversation.
3. Ask the user to explain each one in their own words, one at a time.
4. Give brief, honest feedback per answer: confirm what's solid, correct what's shaky or wrong.
5. Close with a one-line summary of what's solid vs. what's worth revisiting. No file writes in this mode.

## Rules

- Keep all entries concise — bullet points, not paragraphs.
- Never duplicate an existing cheat-sheet entry.
- Never edit or delete a past `learning/learning-log.md` entry — append-only.
- Never modify `ROADMAP.md` priorities, order, or add new items — checkbox updates only, and only when unambiguous.
- Never log something as "learned" if it wasn't actually demonstrated or discussed — be honest about inferred vs. confirmed understanding.
- Review mode never writes to any file — it only tests and gives feedback.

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
   - Add a new one-line entry only if genuinely missing — never duplicate.
   - If an existing entry has become factually incorrect or outdated (e.g. a referenced command no longer matches the project), update it in place and note the correction in the log entry.
   - Do not reword an existing entry for style, phrasing, or preference alone.
   - If it's unclear whether a change is a correction or just a rewording preference, leave the entry and flag it in the report instead of editing.
4. Check `ROADMAP.md`:
   - Update an existing checkbox only if that specific item is unambiguously complete.
   - Never add, reorder, or restructure items.
   - If completion is unclear, leave it and note "not yet confirmed" in the log entry instead of guessing.
5. Suggest the next topic to study:
   - Base this on the session's actual final outcome. If an approach was tried and then abandoned or reversed during the session, do not suggest resuming it — suggest based on where things actually landed instead.
   - If it's unclear whether something was abandoned or only paused, say so explicitly rather than guessing either way.
   - Consider the next unchecked `ROADMAP.md` item as one candidate, not the automatic answer.
   - Cross-check against `learning/cheat-sheet.md` and recent log entries — don't suggest something already covered.
   - If a different topic is a more logical continuation of the work just completed, suggest that instead and explain why in one sentence.
6. Report back:
   - The journal entry added.
   - Any cheat-sheet additions or corrections (or "none").
   - The exact `ROADMAP.md` diff, if changed (or "none").
   - The suggested next topic with its reasoning.
   - If unexpected or unrecognized files or repository state are noticed while working, report them without modifying or deleting them automatically. Omit this entirely when there is nothing to report — do not add a section saying "none".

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
- If unexpected or unrecognized files or repository state are noticed while working, report them without modifying or deleting them automatically.
- Review mode never writes to any file — it only tests and gives feedback.

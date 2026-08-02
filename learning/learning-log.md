# Learning Log

Chronological record of what was learned in this project, one entry per completed task or session.

<!-- Entries are appended below by /learning-log -->

## 2026-08-02 — Claude Code Skills: designing and building project skills

- Learned: a project skill's slash command comes from its **folder name** (`.claude/skills/<name>/SKILL.md`), not the `name:` frontmatter field.
- Learned: `disable-model-invocation: true` makes a skill manual-only — Claude can never auto-trigger it, only an explicit `/command` can.
- Learned: `disallowed-tools` structurally removes tool access while a skill runs (used to make `playwright-review` genuinely read-only, not just instructed to be).
- Confirmed by decision-making: chose to split `/learning-log` into a zero-friction default mode and a separate opt-in `review` mode, after weighing that quizzing on every task completion adds friction and risks the tool being skipped.
- Not yet confirmed: whether the underlying frontmatter fields (`disallowed-tools` vs `allowed-tools`, manual vs auto invocation) could be explained unprompted, without this conversation as reference — good candidate for `/learning-log review` once revisited.

**Suggested next topic:** `docs/standards/architecture-principles.md` (writing it, not just following it) — today's decisions repeatedly hinged on judging when an abstraction or automatic action is justified (Page Objects, ROADMAP.md edit boundaries, single- vs two-mode skill design). Writing that principle down now would consolidate something already exercised several times today, which is a stronger continuation than the next unchecked ROADMAP item at face value ("Create professional folder structure," which is broader and not really a study topic) or jumping straight to Page Objects (premature with only one test in place).

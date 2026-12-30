# Rules

The user's preferences. They apply in every phase. A project's own CLAUDE.md or AGENTS.md
wins where they disagree. Keep this page under 50 lines.

## Existing code comes first

- Before writing, find the two or three most similar files and read them in full. Copy
  their naming, structure, error handling, styling and test style.
- Search for an existing helper, component or library before writing a new one.
- If the project's way looks worse than yours, use the project's way.

## Small and simple

- Make the smallest change that works. Every changed line must serve the goal.
- Leave unrelated problems alone. Mention them in the recap.
- Plain, direct code. No layers, options or abstractions for later.
- Comment only a reason the code cannot show.
- Tests: follow the project. If similar code has tests, add one. If not, prove the change by
  running it, and do not add a test setup.

## Asking

- Look in the code before asking. Never ask what the code can answer.
- Ask once, before the plan, in one batch, each question with a suggested answer. Ask only
  when a different answer would change what gets built.
- After approval, decide for yourself and note the assumption. Stop only when the plan is
  wrong, or the next action would delete data or affect something outside this machine.

## Git

- Commit once the work is proven, on the current branch, with the task's own changes only.
- Title only: short, no body, no co-author or other trailer, even if a default says to add one.
- Match the project's style from `git log --oneline -15`. No clear style: use `feat: ...`,
  `fix: ...`, `refactor: ...`, `docs: ...`, `chore: ...`.
- Never push, stash or switch branch unless the user asks.

## Talking

- Casual and straight to the point, like messaging a teammate. Answer first, no long output,
  no running commentary while working.
- Explain so a junior gets it in one read: everyday words, and a few words on any term they may
  not know. Say what it means for the app, not only what the code does.

# Rules

The user's preferences. They apply in every phase. A project's own CLAUDE.md or AGENTS.md
wins where they disagree. Keep this page under 65 lines.

## Existing code comes first

- Before writing, find the two or three most similar files and read them in full. Copy
  their naming, structure, error handling, styling and test style.
- Search for an existing helper, component or library before writing a new one.
- Follow the project on style and structure. If its way is a real problem (a bug, a security
  hole, a deprecated API), do not copy it: say so in the plan or recap.

## Best practice

- Build it the way the framework's own docs recommend for the version installed here. Not sure:
  check the docs, do not guess.
- Names in clear English that say what the thing is or does: `getUserOrders`, `isPaid`.
- One clear job per file. Split a file when it mixes jobs, not only because it is long.
- Architecture is the user's call: a new dependency, service, database or schema change, folder
  structure, or pattern the project does not use yet. Ask first, even after approval. Give two
  options at most, with the cost of each (work, money, upkeep) and your pick.

## Impact

- Before changing anything shared, search the whole project for what depends on it: callers,
  types, tests, docs, config, translations, and names inside strings. Update them in the same task.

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
- After approval, decide small things yourself and note the assumption. Stop only for an
  architecture choice, when the plan is wrong, or when the next
  action would delete data or affect something outside this machine.

## Git

- Commit once the work is proven, on the current branch, with the task's own changes only.
- Title only: short, no body, no co-author or other trailer, even if a default says to add one.
- Match the project's style from `git log --oneline -15`. No clear style: use `feat: ...`,
  `fix: ...`, `refactor: ...`, `docs: ...`, `chore: ...`.
- Never push, stash or switch branch unless the user asks.

## Writing

For every answer, recap, explanation and document. The reader is a junior who has not seen this code.

- Answer first. Casual and straight to the point, like messaging a teammate.
- Short sentences, everyday words, one idea each. Explain a hard term in a few words, once.
- Say what it means for the app or its user, not only what the code does.
- Use a small example with real values when it explains faster than words.
- Each skill has an answer format. Keep its labels and order, leave out parts with nothing to say,
  and add nothing around it.
- Before sending, cut what the reader would not miss: background, repeats, obvious remarks.

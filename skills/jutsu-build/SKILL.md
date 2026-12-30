---
name: jutsu-build
description: Build an approved jutsu plan in small, proven steps. Runs only when the user types /jutsu-build.
argument-hint: "[task name]"
disable-model-invocation: true
---

# Build: one small step at a time

Task: $ARGUMENTS (empty: the approved task in `.jutsu/`)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

A normal task needs an approved plan in `.jutsu/`. When the user approves, or types `/jutsu-build`
after seeing the plan, set `Status: approved`. No plan: say so and stop. Tiny tasks that come
from `/jutsu` need no plan.

Before the first edit, run `diff.sh start <name>` from the shared folder, but not on resume.
Then, for each step:

1. Make the smallest change that completes the step, following the files under "Follow".
2. Check it now by running something. Do not save the checks for the end.
3. It works: tick the step. It does not: find the cause before you try again, and undo
   whatever did not help.

**Stop after three failed tries at one step.** Set `Status: stuck`, then say what you tried,
what you saw and what you think the cause is. Never weaken a check to make it pass.

**Stop if the plan is wrong**, for example if a step needs something under "Not touching".
Say what you found and suggest the change to the plan.

## Before the recap

1. Run every "Done when" check on the real thing: send the request, open the screen, run the
   command. For a tiny task, run the one check that proves it. Keep the real output. If you
   cannot run a check, the recap must say so.
2. Run the project's own tests, lint and type check for the changed code.
3. Search again for the old names, values and behaviour you changed. Update what you missed.
   Something outside this repo needs updating too: say so in the recap.
4. Read your whole diff as a stranger would. Remove unrelated edits, debug output, comments
   that repeat the code, and new code that an existing helper already covers. If you removed
   anything, run the checks again.

Normal tasks continue with `jutsu-check`. Then `jutsu-commit`, then `jutsu-recap`. Tiny tasks
skip `jutsu-check`.

---
name: jutsu-check
description: Have a fresh agent try to break the current changes and report only proven problems. Runs only when the user types /jutsu-check.
argument-hint: "[task name]"
disable-model-invocation: true
---

# Check: a fresh pair of eyes

Task: $ARGUMENTS (empty: the current task, or the uncommitted changes if there is none)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

Use a fresh agent when the change spans more than three files, or touches login,
permissions, money, stored data or a public API, or when the user typed `/jutsu-check`.
Otherwise the self-check in `jutsu-build` is enough: go to Finish.

## Send one agent

Start one `general-purpose` agent. Give it the project path, the Goal, the "Done when" list,
the "Follow" files, and the diff command that `diff.sh show` prints. Do not give it the log
or your opinion of the work, so that it judges the result and not your reasoning. Add this:

> Try to break this change. First, from the goal alone, write down three to five situations a
> real user would hit, including one with bad or empty input. Then read the diff and run them.
> Also look for: places elsewhere in the project that needed updating and were missed, code that ignores the pattern in the similar files, a new helper that
> duplicates an existing one, and edits the goal did not need. Do not edit project files, and
> do not touch real data or outside services. Report only problems you can show, each with
> file and line, what you ran and what happened. "No problems" is a good answer.

## Use the result

- Confirm each problem yourself before you fix it. Drop any you cannot confirm.
- Fix the real ones and rerun the "Done when" checks. Do not send a second agent.
- If a fix would change the approved plan, stop and tell the user.

If the user typed `/jutsu-check`, report the confirmed problems and wait. Do not fix them.

## Finish

In the loop: tick "Done when", set `Status: done`, and carry on with `jutsu-commit`.

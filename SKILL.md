---
name: jutsu
description: Personal software development loop for the user's own projects - understand, plan, build, prove, recap. Runs only when the user types /jutsu.
argument-hint: "[task] | shape <task> | check | learn | (empty to resume)"
disable-model-invocation: true
---

# jutsu

Request: $ARGUMENTS

Skill folder: `${CLAUDE_SKILL_DIR}`. Read `RULES.md` there first. Read a phase file only
when you reach that phase.

## Route

| Request | Do |
|---|---|
| empty | Resume the unfinished `.jutsu/*.md` task. Several: list them and ask which. None: ask what to do. |
| `shape <task>` | Run `shape.md`, then stop. |
| `check` | Run `check.md` with a fresh agent on the current task. No task: use the uncommitted changes. |
| `learn` | Run `learn.md`. |
| a Jira ticket key | Say that Pak Budi handles work tickets, and stop. |
| anything else | It is a task. Size it below. |

## Size it

- **Tiny**: the change is obvious, in one or two files, with nothing to decide and
  nothing else affected. No plan, no
  task file. Follow `build.md`, then recap.
- **Normal**: everything else. Follow `shape.md`, **wait for approval**, then `build.md`,
  `check.md`, recap.

If a tiny task turns out bigger, stop editing and go to `shape.md`.

A question is not a task. Answer it from the code, with file and line, and change nothing.

## Diff script

Pick a short kebab-case task name that `.jutsu/` does not already use.

- Before the first edit: `bash "${CLAUDE_SKILL_DIR}/diff.sh" start <name>`
- For the recap: `bash "${CLAUDE_SKILL_DIR}/diff.sh" show <name>`
- To commit: `bash "${CLAUDE_SKILL_DIR}/diff.sh" commit <name> "<title>"`

It compares two snapshots, so edits the user already had are left out. On resume, do not
run `start` again. Outside a git repo it says so: list the changed files yourself.

## Commit, then recap

Commit when the checks passed, following "Git" in `RULES.md`. If a check failed or could not
be run, or the script refuses, leave the work uncommitted and say why in the recap.

Five lines at most, plain words, then the diff:

1. What is different now, for someone using it.
2. How it was done, in one line.
3. Proof: what you ran and what it showed.
4. Only if needed: an assumption, a risk, or a problem you saw and left alone.
5. The commit: short hash and title.

Then paste the `show` output in a `diff` block. If it printed only a file list, add the few
hunks that matter (about 40 lines in total) and the command it gave for the rest.

End there. No headings, no file-by-file tour, no offer of more work.

---
name: jutsu
description: Personal software development loop for the user's own projects - understand, plan, build, prove, commit, recap. Runs only when the user types /jutsu.
argument-hint: "[task] (empty to resume)"
disable-model-invocation: true
---

# jutsu: the whole loop

Request: $ARGUMENTS

Shared folder: `${CLAUDE_SKILL_DIR}`. Read `RULES.md` there first.

Each phase is its own skill, at `${CLAUDE_SKILL_DIR}/../<skill>/SKILL.md`. Read that file when you
reach the phase, not before, and follow it. `/jutsu` is the user's permission to do so.

## Route

- **Empty**: resume the unfinished `.jutsu/*.md` task. Several: list them and ask which. None:
  ask what to do.
- **A Jira ticket key**: say that Pak Budi handles work tickets, and stop.
- **A question**: follow `jutsu-explain`.
- **A task**: size it.

## Size it

- **Tiny**: the change is obvious, in one or two files, with nothing to decide and nothing else
  affected. No plan, no task file:
  `jutsu-build` → `jutsu-commit` → `jutsu-recap`
- **Normal**: everything else:
  `jutsu-shape` → **wait for approval** → `jutsu-build` → `jutsu-check` → `jutsu-commit` →
  `jutsu-recap`

If a tiny task turns out bigger, stop editing and go to `jutsu-shape`.

## Diff script

`bash "${CLAUDE_SKILL_DIR}/diff.sh" start|show|commit <name> ["<title>"]`

It compares two snapshots, so edits the user already had are left out. Use a short kebab-case
name that `.jutsu/` does not already use. Run `start` once, before the first edit, never on
resume. Outside a git repo it says so: list the changed files yourself.

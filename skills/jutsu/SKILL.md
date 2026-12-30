---
name: jutsu
description: Do a whole coding task - plan it, build it, test it, commit it and recap. Waits for your OK after the plan.
argument-hint: "<task> (empty: resume)"
disable-model-invocation: true
---

# jutsu: the whole loop

Request: $ARGUMENTS

Shared folder: `${CLAUDE_SKILL_DIR}`. Read `RULES.md` there first.

Each phase is its own skill, at `${CLAUDE_SKILL_DIR}/../<skill>/SKILL.md`. Read that file when you
reach the phase, not before, and follow it. `/jutsu` is the user's permission to do so. Inside such a
file, the skill folder variable means the folder of that file.

## Route

- **Empty**: resume the unfinished `.jutsu/*.md` task. Several: list them and ask which. None:
  ask what to do.
- **A question**: follow `/explain`.
- **A document to write about something**: follow `/docs`.
- **A loose idea, with no clear result yet**: follow `/brainstorm`.
- **A task**: size it.

## Size it

- **Tiny**: the change is obvious, in one or two files, with nothing to decide and nothing else
  affected. No plan, no task file:
  `/build` → `/commit` → `/recap`
- **Normal**: everything else:
  `/shape` → **wait for approval** → `/build` → `/check` → `/commit` →
  `/recap`

If a tiny task turns out bigger, stop editing and go to `/shape`.

## Diff script

`bash "${CLAUDE_SKILL_DIR}/diff.sh" start|show|commit <name> ["<title>"]`

It compares two snapshots, so edits the user already had are left out. Use a short kebab-case
name that `.jutsu/` does not already use. Run `start` once, before the first edit, never on
resume. Outside a git repo it says so: list the changed files yourself.

---
name: commit
description: Commit the current changes with a short title in the project's style. Never pushes.
argument-hint: "[what to commit]"
disable-model-invocation: true
---

# Commit: title only, project's style

What: $ARGUMENTS (empty: decide as below)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.
Write the title as "Git" in `RULES.md` says.

## Work done by jutsu

Only when the checks passed. Run `diff.sh commit <name> "<title>"` from the shared folder. It
leaves out edits the user already had. If it refuses, leave the work uncommitted and say why.

## The user's own changes

When the user typed `/commit` and there is no finished jutsu task left to commit:

1. Look at `git status` and the diff.
2. Something is staged: commit exactly that. Nothing staged: stage the changed files by name,
   never with `git add -A`.
3. Changes with clearly different purposes: make one commit for each, in a sensible order.
4. Leave out secrets, `.env*` files, build output and debug leftovers, and say what you left out.
   Do not open files that look like secrets.
5. Do not edit the code. If a commit hook fails, show the error and stop. Never skip hooks.

## Answer

```markdown
- `<short hash>` <title>

**Left out:** the files, and why.
```

One line for each commit. Nothing committed: say why in one sentence.

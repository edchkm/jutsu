---
name: recap
description: Sum up the current changes in five lines, with the diff.
argument-hint: "[task name]"
disable-model-invocation: true
---

# Recap: what changed, in five lines

Task: $ARGUMENTS (empty: the current task, or the uncommitted changes, or the last commit)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

## Answer

```markdown
- **Changed:** what is different now for someone using the app.
- **How:** what was done in the code.
- **Proof:** what was run and what it showed. Nothing was run: say so.
- **Note:** an assumption, a risk, or a problem seen and left alone.
- **Commit:** `<short hash>` <title>. Not committed: say so, and why.
```

- One line each, with one sentence of about 20 words at most. Leave out "Note" when there
  is nothing to say. Never add other lines.
- "Changed" uses no code names. Someone who never opens the code should understand it.

Then paste the diff in a `diff` block. For a jutsu task, use `diff.sh show <name>` from the
shared folder. Otherwise use `git diff` or `git show`. Over about 60 lines, show the file list,
the few hunks that matter (about 40 lines in total) and the command for the rest.

End there. No file-by-file tour, no offer of more work.

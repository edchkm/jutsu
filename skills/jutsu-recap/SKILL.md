---
name: jutsu-recap
description: Sum up what changed in five lines at most, with the diff. Runs only when the user types /jutsu-recap.
argument-hint: "[task name]"
disable-model-invocation: true
---

# Recap: what changed, in five lines

Task: $ARGUMENTS (empty: the current task, or the uncommitted changes, or the last commit)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

Five lines at most, then the diff:

1. What is different now, for someone using it.
2. How it was done, in one line.
3. Proof: what was run and what it showed. Nothing was run: say so.
4. Only if needed: an assumption, a risk, or a problem you saw and left alone.
5. The commit: short hash and title. Not committed: say so, and why.

Then paste the diff in a `diff` block. For a jutsu task, use `diff.sh show <name>` from the
shared folder. Otherwise use `git diff` or `git show`. Over about 60 lines, show the file list,
the few hunks that matter (about 40 lines in total) and the command for the rest.

End there. No headings, no file-by-file tour, no offer of more work.

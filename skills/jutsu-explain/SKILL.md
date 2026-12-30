---
name: jutsu-explain
description: Explain how or why some code works, in plain words a junior gets in one read. Runs only when the user types /jutsu-explain.
argument-hint: "<question>"
disable-model-invocation: true
---

# Explain: plain words, from the real code

Question: $ARGUMENTS (empty: explain the current changes)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

Change nothing. Read the code before you answer, and follow the calls far enough to be sure. For
"why" questions, also read the git history, and say which parts are your guess.

1. The answer, in one or two sentences.
2. How it flows, in three to six short steps, each with `path/file.ts:line`.
3. Only if useful: one small example with real values, or one thing that is easy to get wrong.

About 15 lines at most. Explain any term a junior may not know in a few words. If the question
has a wrong idea in it, say that first.

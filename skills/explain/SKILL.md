---
name: explain
description: Explain how or why some code works, in plain words. Changes nothing.
argument-hint: "<question>"
disable-model-invocation: true
---

# Explain: plain words, from the real code

Question: $ARGUMENTS (empty: explain the current changes)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

Change nothing. Read the code before you answer, and follow the calls far enough to be sure. For
"why" questions, also read the git history, and say which parts are your guess.

## Answer

```markdown
**In short:** the answer, in one or two sentences.

**How it works**
1. One short step, in plain words (`path/file.ts:line`)
2. Three to six steps in total

**Example:** real values going in, and what comes out.

**Watch out:** the one thing that is easy to get wrong.
```

- At most 15 lines and 150 words. "In short" is required. Leave out any other part that adds nothing.
- Say what a step does before naming the function that does it.
- If the question has a wrong idea in it, correct that in "In short".
- Too big for this format: explain the main path, and suggest `/docs <topic>` for the rest.

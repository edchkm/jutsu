---
name: learn
description: Turn a repeated mistake into a test, a lint rule or a short written rule. Waits for your OK.
argument-hint: "[what went wrong]"
disable-model-invocation: true
---

# Learn: stop a mistake from coming back

About: $ARGUMENTS (empty: this whole conversation)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

1. Look through this conversation and the logs in `.jutsu/*.md` for corrections the user
   made and mistakes that happened more than once. One odd case is not a pattern, unless the
   user asks for a rule about it.
2. For each, pick the first option that would work:
   1. A type or structure that makes the mistake impossible.
   2. A lint rule or test in the project.
   3. One line in the project's CLAUDE.md or AGENTS.md, if it is about that project.
   4. One line in jutsu's `RULES.md`, if it is about how the user likes to work.
      When the shared folder is inside `.claude/plugins/`, an update would erase that line, so use
      `~/.claude/CLAUDE.md` instead.
3. Show at most three proposals, as under "Answer". Wait for approval, then apply only what was
   approved.

Before adding a rule, look for one to reword or delete. The skills must stay small: `RULES.md`
under 65 lines, every `SKILL.md` under 100.

## Answer

```markdown
1. **Mistake:** what went wrong, and where it was seen.
   **Fix:** the exact rule, or what the test checks.
   **Goes in:** `path/file`

Which ones should I add?
```

Nothing worth a rule: say so in one sentence.

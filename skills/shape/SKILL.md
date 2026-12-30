---
name: shape
description: Plan a task without changing any code. Shows the steps and what else is affected, then waits for your OK.
argument-hint: "<task>"
disable-model-invocation: true
---

# Shape: understand, then plan

Task: $ARGUMENTS

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

No edits to the project in this phase, except the task file.

1. **Read.** Trace the code the task touches. Find the similar files that `RULES.md` asks
   for. Find how the project is run and tested. Search for everything the change affects, as
   "Impact" in `RULES.md` says.
2. **Ask.** If something that changes the result is still unclear, ask everything in one
   batch, architecture choices included. If nothing is, ask nothing.
3. **Pick the type.** Its first step comes before all other steps:

   | Type | First step |
   |---|---|
   | bug | Reproduce it: the exact input and the wrong output. |
   | feature | Sketch the shape: data, function signatures, where each part lives. |
   | refactor | Pin today's behaviour with a check that must pass before and after. |
   | perf | Measure it: the command, today's number, the target. |

4. **Write** `.jutsu/<name>.md`. If `.jutsu/` is new, first create `.jutsu/.gitignore`
   containing `*`, so git ignores the folder.
5. **Show the plan** in chat, as under "Answer", and wait for approval. On changes, update the
   file and show only what changed.

## Task file

```markdown
# <short title>

Status: draft        <!-- draft, approved, done or stuck -->
Type: bug

## Goal
<what will be true for the user, in one or two lines>

## Done when
- [ ] <a check someone can run, and the result to expect>

## Follow
- `path/file.ts`: <the pattern to copy from it>

## Steps
- [ ] 1. <first step for the type>
- [ ] 2. <change> in `path/file.ts`

## Also affected
- `path/other.ts`: <what must change with it, or why it is fine as it is>

## Not touching
- <related things that stay as they are>

## Log
- <assumptions, surprises, failed tries: one line each>
```

"Done when" must be about real behaviour, such as a request and its response or a screen
and what it shows. "The code compiles" does not count.

## Answer

About 20 lines at most:

```markdown
**Goal:** what will be true for the user.

**Steps**
1. One change, in plain words (`path/file.ts`)

**Done when:** the checks that will prove it.

**Also affected:** other places that must change, and why.

**I assumed:** small choices made without asking.

OK to build this?
```

Questions come before the plan. Number them, each with a suggested answer: `1. <question> I'd go
with <answer>, because <reason>.`

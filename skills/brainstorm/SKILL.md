---
name: brainstorm
description: Explore ideas, pick the best one, then test it with hard questions before you build. Changes nothing.
argument-hint: "<idea, problem or plan>"
disable-model-invocation: true
---

# Brainstorm: open up, narrow down, then poke holes

Topic: $ARGUMENTS

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

Change nothing. The user decides, you help them think. Give your honest opinion, also when it is
"do not build this".

## Where to start

- **A problem or a loose idea**: start at 1.
- **A plan or a choice already made**: say it back in one or two lines, then start at 3.

If the topic touches a project, look at its code first, so the ideas fit what is there. Look up
outside facts, such as prices or limits, instead of guessing them.

## 1. Open up

If the goal is unclear, ask one short question and wait. Otherwise list six to ten options that
really differ, one line each, not judged yet. Include the obvious one, one or two surprising ones,
and "do nothing or do less".

## 2. Narrow down

In the same reply, pick the best two or three and compare them in a small table: why it works,
what it costs (work, money, upkeep) and the biggest risk. Say which one you would pick and why.
Then ask which one to test, and wait.

## 3. Poke holes

Ask **one** hard question at a time and wait for the answer. This is the exception to asking
everything in one batch. Start with the question most likely to change or kill the idea:

- What does it all depend on, and is that true?
- Who needs it, and what do they do today without it?
- What breaks with bad input, many users, or a stop halfway?
- What happens to the data and users already there?
- How will you know it works, and how do you undo it?

Ask it like this:

```markdown
**Question 1:** the question, in one sentence.
**Why it matters:** what breaks if the answer is wrong.
**My guess:** the answer you would give.
```

Use facts from the code
where you can, with file and line. A vague answer, such as "should be fine": say so once and ask
how exactly. The user may park a question. Do not ask what the code can answer.

Stop after about five questions, earlier when nothing important is left, or when the user says so.

## 4. Answer

- **Verdict**: build it, change it, or drop it, with the reason in one line.
- **Decided**: the choices made, one line each.
- **Still weak**: each open risk, with a suggested fix.
- **Next**: one line the user can paste, which holds the decisions so a new chat understands it:
  `/jutsu <the task, with what was decided>`

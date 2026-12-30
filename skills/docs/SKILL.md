---
name: docs
description: Write a short document about any topic you ask and open it in your browser. All documents, from every project, are in one searchable list. Empty opens it.
argument-hint: "<topic> (empty: open the list)"
disable-model-invocation: true
allowed-tools: Read(~/.jutsu/docs/**) Edit(~/.jutsu/docs/**) Bash(bash "${CLAUDE_SKILL_DIR}/open.sh" *) Bash(ls ~/.jutsu/docs/)
---

# Docs: ask for a topic, read it in the browser

Topic: $ARGUMENTS

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

All documents live in one folder, `~/.jutsu/docs/`, whichever project you are in.

- **Empty**: run `bash "${CLAUDE_SKILL_DIR}/open.sh"`, reply with the path, and stop.
- **Update or remove a document**: change or delete its file, then go to step 3.
- **A topic**: start at step 1.

Change nothing in the project.

## 1. Find out

- Look in `~/.jutsu/docs/` first. If a document already covers the topic, for the same project,
  improve that one.
- Decide which projects it is about: none, one or several. A tool or an idea that is true anywhere has
  none, even when you were asked inside a project.
- About a project: read the code and follow it far enough to be sure.
- About anything else: look it up, from the official docs first and for the version used here.
- A very wide topic: write the overview and suggest the next documents. Do not write ten.

## 2. Write it

Save as `~/.jutsu/docs/<topic>.md`, or `<project>-<topic>.md` when it is about one project, in
kebab-case:

```markdown
---
title: How the cart total works
summary: One plain sentence that answers the topic.
projects: ~/Projects/shop
sources: src/cart.js, src/money.js
---

**In short:** the answer in one to three sentences.

## How it works
Short steps, with `path/file.ts:line` for code.

## Example
The smallest example that shows it, with real values and the result.

## Watch out
Only mistakes people really make.

## References
- [Page title](https://example.com/official-page): what it was used for
```

Follow "Writing" in `RULES.md`. For documents, also:

- **Short.** Aim for one screen, about 300 words without code. Only "In short" is required: leave out
  or rename any other section when the topic does not need it.
- **Examples**: run the code ones when you can.
- **References**: every online page you used, and only pages you opened. Leave the section out when
  you used none.
- **projects** and **sources**: the project folders, and every file in them you used. The page warns
  when one changes. Several projects: separate them with commas, and start each source with the
  folder name, such as `shop/src/cart.js`. No project: leave both out, and do not mention any.
- Link to another document with `[its title](other-name.md)`.
- Mark guesses as guesses. Never write down passwords, keys, tokens or personal data.

Then read it once more as a junior. If a step would make them ask "what does that mean?", fix it.

## 3. Open it

Run `bash "${CLAUDE_SKILL_DIR}/open.sh" <name>` (no name after removing one).

## Answer

```markdown
**In short:** the answer to the topic, in one or two sentences.
**Not checked:** what you could not confirm.
**Document:** the path of the file.
```

---
name: docs
description: Write a short document about any topic you ask and open it in your browser, in a searchable list of your documents. Empty opens the list.
argument-hint: "<topic> (empty: open the list)"
disable-model-invocation: true
---

# Docs: ask for a topic, read it in the browser

Topic: $ARGUMENTS

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

- **Empty**: run `bash "${CLAUDE_SKILL_DIR}/open.sh"`, reply with the path, and stop.
- **Update or remove a document**: change or delete its file, then go to step 3.
- **A topic**: start at step 1.

Change nothing in the project outside `.jutsu/docs/`.

## 1. Find out

- Look in `.jutsu/docs/` first. If a document already covers the topic, improve that one.
- About this project: read the code and follow it far enough to be sure.
- About anything else: look it up, from the official docs first and for the version used here.
- A very wide topic: write the overview and suggest the next documents. Do not write ten.

## 2. Write it

Save as `.jutsu/docs/<kebab-case-name>.md` at the project root, or in the current folder when it is
not a git project:

```markdown
---
title: How the cart total works
summary: One plain sentence that answers the topic.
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

Write it for a junior who has never seen the topic:

- **Short.** Aim for one screen, about 300 words without code. Only "In short" is required: leave out
  or rename any other section when the topic does not need it.
- **Plain.** Short sentences, everyday words, one idea at a time. Explain a hard term in a few words
  the first time you use it.
- **Examples** where they explain faster than words. Run the code ones when you can.
- **References**: every online page you used, and only pages you opened. Leave the section out when
  you used none.
- **sources**: every project file you used. The page warns when one of them changes.
- Link to another document with `[its title](other-name.md)`.
- Mark guesses as guesses. Never write down passwords, keys, tokens or personal data.

Then read it once more as that junior, and cut every sentence they would not miss: background,
repeats, obvious remarks, side facts. If a step would make them ask "what does that mean?", fix it.

## 3. Open it

Run `bash "${CLAUDE_SKILL_DIR}/open.sh" <name>` (no name after removing one).

Reply in two or three lines: the short answer to the topic, anything you could not check, and the
path of the document.

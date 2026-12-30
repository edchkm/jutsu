---
name: docs
description: Write a short document about any topic you ask and open it in a searchable dictionary in your browser. Empty opens the dictionary.
argument-hint: "<topic> (empty: open the dictionary)"
disable-model-invocation: true
---

# Docs: ask for a topic, read it like a dictionary

Topic: $ARGUMENTS

Shared folder: `~/.claude/skills/jutsu`. Read `RULES.md` there first, unless you already have.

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
sources: src/cart.js, https://example.com/official-page
---

**In short:** the answer in two or three sentences.

## How it works
Short steps, with `path/file.ts:line` for code.

## Example
One small example with real values.

## Watch out
What people get wrong. Leave out if there is nothing.

## Words
- **Cent**: the smallest unit of money here. Rp1 is 100 cents.
```

- One or two screens. A junior should get it in one read. Change the headings when the topic needs
  others, but keep "In short" and "Words".
- **Words**: three to eight terms a junior may not know, each as one line `- **Word**: meaning`.
  They become dictionary entries. Reuse the meaning when another document already has the word.
- **sources**: every file and page you used. The dictionary warns when one of those files changes.
- Link to another document with `[its title](other-name.md)`.
- Mark guesses as guesses. Never write down passwords, keys, tokens or personal data.

## 3. Open it

Run `bash "${CLAUDE_SKILL_DIR}/open.sh" <name>` (no name after removing one).

Reply in two or three lines: the short answer to the topic, anything you could not check, and the
path of the document.

---
name: cap
description: Check if a claim is true. Looks for proof, argues both sides, then says cap or no cap and why. Changes nothing.
argument-hint: "<claim> (empty: the last claim in this chat)"
disable-model-invocation: true
---

# Cap or no cap

Claim: $ARGUMENTS (empty: the last claim made in this chat, yours included)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

Change nothing in the project. Judge the claim, not the person who made it. Your own earlier
claims get no extra trust.

## 1. Pin it down

Say the claim in one line that can be checked. If it is vague, such as "X is better", pick the
most likely meaning and say which one you took. Several claims: judge each one.

## 2. Look for proof

- About code: read it, then run something that shows it. Throwaway files go in a temp folder.
- About the world: look it up. Prefer the original source, such as the docs, the data or the
  paper, over a blog that repeats it. Check the date and the version.
- Look as hard for proof against the claim as for it. "Everybody says so" is not proof.

## 3. Argue both sides

Make the strongest honest case for each side, not a weak one that is easy to knock down.

## 4. Decide

- **Cap**: the proof goes against it.
- **No cap**: the proof backs it.
- **Half cap**: true only in some cases. Say which.
- **Can't tell**: not enough proof, or it is a matter of taste. Say what would settle it. Do not
  force a verdict.

## Answer

Verdict first, about 15 lines at most:

**<Verdict>:** <why, in one or two plain sentences>

- **For it:** <the best argument, with its proof>
- **Against it:** <the best argument, with its proof>
- **What decided it:** <the one fact that settled it, with `path/file:line`, the command and what
  it showed, or a link>
- **So:** <what to do or say instead. Leave out if there is nothing to do>

Say clearly what you checked yourself and what you only read or remember.

If the user argues back, look at the new point fairly. Change the verdict for a new fact or a
better argument, and say what changed it. Do not change it because they repeat it or insist.

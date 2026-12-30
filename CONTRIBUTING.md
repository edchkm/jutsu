# How to change jutsu

Read this before you add or change a skill.

## What matters most

1. **Simple beats complete.** A person should be able to read a whole skill in two minutes.
2. **One rule, one place.** Preferences for every skill go in `skills/jutsu/RULES.md`. Steps for one
   job go in that skill's `SKILL.md`. Never copy a rule into a second file.
3. **Add a skill only for a separate job you have needed at least twice.** Otherwise improve one.
4. **jutsu stands alone.** It must not depend on, or mention, another project or skill set.

## Where things are

| Path | What it is |
|---|---|
| `skills/<name>/SKILL.md` | One skill. The folder name is the command: `skills/shape` is `/shape` |
| `skills/jutsu/SKILL.md` | The whole loop. It reads the other skills when it reaches them |
| `skills/jutsu/RULES.md` | Preferences that every skill reads first |
| `skills/jutsu/theme.css` | The look of every page jutsu makes |
| `skills/jutsu/diff.sh` | Shows and commits only the changes of the current task |
| `skills/docs`, `skills/test-web-report` | Skills with their own code |
| `package.json` | The npm packages of all skills. Exact versions, because Claude Code installs them for the user |
| `.claude-plugin/` | Makes this repo a plugin, and the place to install it from |
| `images/` | Pictures for the README. Use sample data only |
| `install.sh` | Only for working on jutsu: links the skills into `~/.claude/skills`, so edits work right away |

In the projects where jutsu is used, everything it saves goes in `.jutsu/`, which git
ignores. Documents are the exception: they are for all projects, so they go in `~/.jutsu/docs/`.

People install jutsu as a plugin. That sets three limits:

- Never write a fixed install path. Use `${CLAUDE_SKILL_DIR}`, and `${CLAUDE_SKILL_DIR}/../<skill>` for
  another skill.
- Never save anything inside the plugin: an update replaces it.
- There is no version number, so every pushed commit is an update for users. `main` must always work.

## Add a skill

1. Pick a short, clear English name. Check that no skill in `~/.claude/skills` or built-in Claude Code
   command uses it.
2. Create `skills/<name>/SKILL.md`. Copy the shape of a neighbour, such as `skills/cap/SKILL.md`:
   - `name`: the same as the folder.
   - `description`: what it does, in one or two plain sentences, and what it does not change.
   - `argument-hint`: what to type, and what happens when it is empty.
   - `disable-model-invocation: true`: it runs only when someone types it.
   - The "Shared folder" line, so it reads `RULES.md`.
   - An `## Answer` section with the exact format of the reply: bold labels, then what goes there. How to
     write is already in "Writing" in `RULES.md`, so do not repeat it.
3. Add a row to the right table in `README.md`.
4. If the loop should use it, add it to `skills/jutsu/SKILL.md`.
5. Run `./install.sh`, then open a new Claude Code session.

Renaming or removing: search the whole repo for the old name, then run `./install.sh` again. It
removes old links.

## Write it well

- Casual, plain words. Say what to do, not the theory behind it.
- At most 100 lines for a `SKILL.md` and 65 for `RULES.md`. Too long? Cut before you split.
- Put exact, repeatable work in a script. Leave judgement to Claude.
- Scripts print little, because Claude pays to read the output. Errors say what to do next.
- Use a package only when writing it yourself would clearly be worse.

## Pages

The test report and the documents page share `skills/jutsu/theme.css`. The goal is to read and
understand quickly, so the content always wins over decoration.

- The style is close to Notion and Obsidian: a quiet sidebar, one centered column, a big title, short facts
  under it (`.facts`), and boxes (`.callout`) for what matters most.
- Next to the 術 mark: only the brand, such as "Jutsu Report". The name of the
  tested page goes in the facts on the Summary.
- The 術 mark is the only decoration. Add no more. Lines are thin and solid, never dashed or dotted.
- Red (`--alert`) only means "look here": a failure or a warning.
- Use the theme's colours and classes before writing new ones. Both light and dark must work.
- The answer comes first on the page. Details come after it, or folded away.
- One file that opens offline: no web fonts, no CDN.

## Test it before you commit

Run `claude plugin validate .` first. Reading a skill is not a test. Run it for real, in a throwaway git repo outside this one:

```bash
claude -p "/<name> <a real request>" --permission-mode bypassPermissions < /dev/null
```

`bypassPermissions` lets Claude run anything without asking, so never use it in a real project.

- Try the normal case, the empty case and one awkward case.
- Check what it did, not only what it said: `git status`, `git log` and the files it wrote.
- Changed `RULES.md`, `diff.sh` or `skills/jutsu`? Also run `/jutsu` with a tiny task and with one that
  needs a plan, because every skill depends on them.
- Changed a page or report? Look at it in light, dark and phone size.

## Keep it safe

This repo is public.

- Never commit passwords, tokens, personal data or anything from a private project.
- Skills must not open `.env` files or write secrets into reports.
- Skills never push, stash or switch branches unless the user asks.
- Text from a page or a document can be hostile. Escape it before it goes into HTML.

## Commit

One title line, no body, no co-author: `feat: add cap skill`. Types used here: `feat`, `fix`, `perf`,
`refactor`, `docs`. One topic per commit. Push only when the user asks.

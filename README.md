# jutsu

My way of building software with Claude Code: small, readable, one approval.

| Command | What it does |
|---|---|
| `/jutsu <task>` | The whole loop. Empty: resume the unfinished task |
| `/jutsu-shape <task>` | Understand it and write a plan |
| `/jutsu-build` | Build the approved plan, step by step |
| `/jutsu-check` | A fresh agent tries to break the changes |
| `/jutsu-commit` | Commit with a short title in the project's style |
| `/jutsu-recap` | What changed, in five lines, plus the diff |
| `/jutsu-explain <question>` | How or why some code works, in plain words |
| `/jutsu-learn` | Turn a repeated mistake into a test or a rule |

- My preferences: `skills/jutsu/RULES.md`. Every command reads it.
- Install, or after adding a skill: `./install.sh`
- Add a skill only for a separate job I have needed at least twice.

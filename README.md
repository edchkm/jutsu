# jutsu

My way of building software with Claude Code: small, readable, one approval.

| Command | What it does |
|---|---|
| `/j <task>` | The whole loop. Empty: resume the unfinished task |
| `/j-brainstorm <idea or plan>` | Explore ideas, pick one, then test it with hard questions |
| `/j-shape <task>` | Understand it and write a plan |
| `/j-build` | Build the approved plan, step by step |
| `/j-check` | A fresh agent tries to break the changes |
| `/j-test-web-report <url or feature>` | Test a page in a real browser, with an HTML report of screenshots, videos and logs. Add "show keys" or "show network" to see those in the pictures, or `--detailed-request` for full request logs |
| `/j-commit` | Commit with a short title in the project's style |
| `/j-recap` | What changed, in five lines, plus the diff |
| `/j-explain <question>` | How or why some code works, in plain words |
| `/j-learn` | Turn a repeated mistake into a test or a rule |

- My preferences: `skills/j/RULES.md`. Every command reads it.
- Install, or after adding a skill: `./install.sh`. The folder `skills/shape` becomes `/j-shape`.
- Add a skill only for a separate job I have needed at least twice.

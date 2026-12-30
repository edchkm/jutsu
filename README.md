# jutsu

My way of building software with Claude Code: small, readable, one approval.

| Command | What it does |
|---|---|
| `/jutsu <task>` | The whole loop. Empty: resume the unfinished task |
| `/brainstorm <idea or plan>` | Explore ideas, pick one, then test it with hard questions |
| `/shape <task>` | Understand it and write a plan |
| `/build` | Build the approved plan, step by step |
| `/check` | A fresh agent tries to break the changes |
| `/test-web-report <url or feature>` | Test a page in a real browser, with an HTML report of screenshots, videos and logs. Add "show keys" or "show network" to see those in the pictures, or `--detailed-request` for full request logs |
| `/commit` | Commit with a short title in the project's style |
| `/recap` | What changed, in five lines, plus the diff |
| `/explain <question>` | How or why some code works, in plain words |
| `/cap <claim>` | Is it true? Proof, both sides, then cap or no cap |
| `/docs <topic>` | Write a document about anything and open it in the browser, in a searchable list. Empty: just open the list |
| `/learn` | Turn a repeated mistake into a test or a rule |

- My preferences: `skills/jutsu/RULES.md`. Every command reads it.
- Install, or after adding a skill: `./install.sh`. The folder name is the command name.
- Add a skill only for a separate job I have needed at least twice.
- Changing jutsu itself: read `CONTRIBUTING.md`.

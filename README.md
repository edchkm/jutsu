# jutsu

Skills that make Claude Code build software in small, careful steps. It shows you a plan, waits for
your OK, then builds, checks and commits. Every skill is one short file you can read in two minutes.

## Install

You need [Claude Code](https://code.claude.com/docs) and Node.js. Type these in Claude Code:

```
/plugin marketplace add edchkm/jutsu
/plugin install jutsu@jutsu
```

## Try it

Open one of your projects and ask for something small:

```
/jutsu add a discount code to the cart
```

plan → **your OK** → build → check → commit → recap

- Tiny changes, such as fixing a typo, skip the plan.
- **It commits when the work is done**, and only its own changes. It never pushes.
- Stopped halfway? Type `/jutsu` to continue.

## Commands

Use `/jutsu` for the whole loop, or any step on its own.

| Think | |
|---|---|
| `/brainstorm <idea or plan>` | Explore ideas, pick one, then test it with hard questions |
| `/cap <claim>` | Is it true? Shows proof for both sides, then says cap (false) or no cap (true) |
| `/explain <question>` | How or why some code works, in plain words |
| `/docs <topic>` | Write a short document about anything and open it in your browser |

| Build | |
|---|---|
| `/shape <task>` | Understand the task and write a plan |
| `/build` | Build the approved plan, step by step |
| `/check` | A fresh agent tries to break the changes |
| `/test-web-report <url or feature>` | Test a page in a real browser and get a report |

| Finish | |
|---|---|
| `/commit` | Commit with a short title in the project's style |
| `/recap` | What changed, in five lines, plus the diff |
| `/learn` | Turn a repeated mistake into a test or a rule |

If another skill has the same name, use the full one, such as `/jutsu:commit`.

## What you get

**`/test-web-report`** saves a report with a video, screenshots and logs for every case. Add "show keys"
or "show network" to see those in the pictures, or `--detailed-request` for full request logs. It
downloads its own browser the first time.

Every case has a code, so you can point to it later:

```
/test-web-report SIGNIN-3            only this case
/test-web-report SIGNIN-3 related    this case and the ones it may affect
/test-web-report failed              only what failed last time
```

![Test report: 5 of 8 sign-in cases work and 3 need fixing, with the reason for each](images/test-report.png)

**`/docs`** keeps your documents, from every project, in one searchable page that works offline. Type
`/docs` to open it.

![Documents page: a searchable list on the left and a short document about a shopping cart](images/docs.png)

Reports and plans are saved in `.jutsu/` in your project, and git ignores that folder. Documents are
saved in `~/.jutsu/docs/`, so you can open them from anywhere.

## Make it yours

The way jutsu works follows my preferences: small changes, few comments, short answers. They are all in
[`skills/jutsu/RULES.md`](skills/jutsu/RULES.md). To use your own, fork this repo, edit that file and
install from your fork.

## Update

In your terminal:

```
claude plugin marketplace update jutsu && claude plugin update jutsu@jutsu
```

Want to change jutsu itself? Read [CONTRIBUTING.md](CONTRIBUTING.md).

License: [MIT](LICENSE)

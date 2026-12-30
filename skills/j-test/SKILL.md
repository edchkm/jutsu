---
name: j-test
description: Test a web page in a real browser and make an HTML report with screenshots, video and logs for every case. Runs only when the user types /j-test.
argument-hint: "<url or feature> [show keys] [show network] [--detailed-request]"
disable-model-invocation: true
---

# Test: try the page like a real user, then show the proof

What to test: $ARGUMENTS (empty: the page changed by the current task or uncommitted changes)

Shared folder: `${CLAUDE_SKILL_DIR}/../j`. Read `RULES.md` there first, unless you already have.

This only reports. Do not change the project's code. Fixing is a job for `/j`.

## 1. Look first

- Find the URL. If the project is not running, start it the way its own files say, and stop it
  when you are done. Leave it alone if it was already running.
- Read the page's code, if you have it, and look at the real page before writing cases.
- **Not localhost?** Only open, read and click around. Ask before anything that submits a form,
  signs up, pays, sends a message, or changes or deletes data.
- Login needed: ask for a test account. Pass it to the run as `TEST_EMAIL` and `TEST_PASSWORD`, and
  read them with `process.env` in the cases. Never write them in a file. Never read `.env*`.

## 2. Write the cases

Put them in `.jutsu/tests/<name>/<name>.spec.js` at the project root, with a short kebab-case
name. Reuse the folder when the same page is tested again. Usually five to ten cases, in these
groups, skipping what does not fit: Normal use, Wrong input, Empty and edge cases, Small screens.

```js
import { test, expect } from 'j-test'

test.describe('Wrong input', () => {
  test('Sign in with the wrong password', async ({ page, expected, step }) => {
    expected('A message says the email or password is wrong.')
    await step('Open the sign-in page', () => page.goto('/login'))
    await step('Press "Sign in" with a wrong password', async () => {
      await page.getByLabel('Email').fill('budi@example.com')
      await page.getByLabel('Password').fill('wrong')
      await page.getByRole('button', { name: 'Sign in' }).click()
      await expect(page.getByRole('alert')).toContainText('Wrong email or password')
    })
  })
})
```

- Titles, steps and `expected` are for someone who does not code. No selectors or jargon.
- Every `step` takes a screenshot when it ends, so put the `expect` inside the step.
- Each case stands alone and has its own title. Phone cases: `test('...', { tag: '@mobile' }, ...)`.
- Find things by role, label or text. No fixed waits.
- `expected` is what a user should get, from the task, the docs or common sense. Never copy it
  from what the page happens to do now.

## 3. Run

`bash "${CLAUDE_SKILL_DIR}/run.sh" <name> <base url>`

Every screenshot and video gets the address bar above the page. The user can ask for more below it:

- key presses: add `--show=keys` right after the URL
- network requests, like the browser's Network tab: `--show=network`
- both: `--show=keys,network`

Asked for after a run? `run.sh <name> report --show=keys,network` redoes the pictures without
testing again. Secret fields show dots. To show single key presses, type with
`pressSequentially()`, because `fill()` shows the whole text at once.

**`--detailed-request`** saves what each request sent and got back, with headers and time, in the
logs. Use it when the user asks. If a failure comes from a request and the cause is not clear,
run again with it and say so. Known secrets are hidden, but other private data is not: tell the
user to check the logs before sharing that report.

Cases run three at a time. Add `--workers=1` if they change the same data.

For each failure, look at its screenshot and its `logs` in `results.json`. If the test is wrong, fix the test and run everything
again. If the page is wrong, leave the case failing: that is the result. Never loosen a case to
make it pass.

A passing case whose logs have a `problem` is worth a mention in the summary.

## 4. Explain, then show

Write `.jutsu/tests/<name>/notes.json` in plain words:

```json
{
  "title": "Sign-in page",
  "summary": "One or two sentences: what works, and what matters most to fix.",
  "cases": { "<exact title of a failed case>": "What the user sees, and why it is a problem." }
}
```

Rebuild with `bash "${CLAUDE_SKILL_DIR}/run.sh" <name> report`. Look at one screenshot to be sure
the page really loaded, then open the report: `open` on macOS, `xdg-open` on Linux.

Reply with the result in one line, one line for each failure with the likely cause as
`path/file:line`, anything not tested, and the path of the report.

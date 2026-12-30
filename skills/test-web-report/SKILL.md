---
name: test-web-report
description: Test a web page in a real browser and make an HTML report with screenshots, videos and logs. Fixes nothing.
argument-hint: "<url, feature or case codes like SIGNIN-3> [related] [failed] [show keys] [show network] [--detailed-request]"
disable-model-invocation: true
---

# Test: try the page like a real user, then show the proof

What to test: $ARGUMENTS (empty: the page changed by the current task or uncommitted changes)

Shared folder: `${CLAUDE_SKILL_DIR}/../jutsu`. Read `RULES.md` there first, unless you already have.

This only reports. Do not change the project's code. Fixing is a job for `/jutsu`.

## 1. Look first

- Find the URL. If the project is not running, start it the way its own files say, and stop it
  when you are done. Leave it alone if it was already running.
- **Asked for case codes, or "failed"?** Find their folder in `.jutsu/tests/`, then go to step 3.
- **Tests for this page already in `.jutsu/tests/`?** Go to step 3. Give cases without a code one.
  Only add a case if something new is not covered, and only change one the page outgrew.
- No tests yet: read the page's code, or look at the real page, before writing cases.
- **Not localhost?** Only open, read and click around. Ask before anything that submits a form,
  signs up, pays, sends a message, or changes or deletes data.
- Login needed: ask for a test account. Pass it to the run as `TEST_EMAIL` and `TEST_PASSWORD`, and
  read them with `process.env` in the cases. Never write them in a file. Never read `.env*`.

## 2. Write the cases

Put them in `.jutsu/tests/<name>/<name>.spec.js` at the project root, with a short kebab-case
name. Usually five to ten cases, in the groups that fit: Normal use, Wrong input, Empty and edge
cases, Small screens.

```js
import { test, expect } from 'j-test'

test.describe('Wrong input', () => {
  test('SIGNIN-4 Sign in with the wrong password', { tag: ['@password'] }, async ({ page, expected, step }) => {
    expected('A message says the email or password is wrong.')
    await step('Open the sign-in page', () => page.goto('/login'))
    await step('Press "Sign in" with a wrong password', async () => {
      await page.getByLabel('Password').fill('wrong')
      await page.getByRole('button', { name: 'Sign in' }).click()
      await expect(page.getByRole('alert')).toContainText('Wrong email or password')
    })
  })
})
```

- **Code**: every title starts with one, the page's name and the next free number. No two folders
  share a name. Never change a code or use it again, because people refer to it.
- **Topics**: tag each case with one or two parts of the app it depends on, such as `@session`. Cases
  that share a topic are related: when one breaks, the other may too. Phone cases also get `@mobile`.
- Titles, steps and `expected` are for someone who does not code. No selectors or jargon.
- Every `step` ends with a screenshot, so put the `expect` inside it. Each case stands alone.
- Find things by role, label or text. No fixed waits.
- `expected` is what a user should get, not what the page happens to do now.

## 3. Run

`bash "${CLAUDE_SKILL_DIR}/run.sh" <name> <base url>` (`again` instead of the url: same as last time)

- Only some: `--case=SIGNIN-3,SIGNIN-5`, or `--case=failed`. The others stay in the report.
  `run.sh <name> list` shows all codes and topics.
- Add `--related` when the user asks, or when you check a fix: it also runs cases with the same topic.
- `--show=keys`, `--show=network` or `--show=keys,network`, on request: adds key presses and requests
  below the page. `run.sh <name> report --show=...` redoes the pictures without testing again. To
  show single key presses, type with `pressSequentially()`.
- `--detailed-request`, on request or when a request failed and the cause is not clear: saves what
  each request sent and got back. Known secrets are hidden, other private data is not: say so.
- `--workers=1`, when cases change the same data. Normally three run at once.

The output shows each failure. Open its screenshot only if you cannot explain it yet, and
`results.json` only if that is not enough. If the test is wrong, fix it and run it again. If the page
is wrong, leave the case failing and never loosen it. Log problems in passing cases go in the summary.

## 4. Explain, then show

Write `.jutsu/tests/<name>/notes.json`. After a new run, update it, or `touch` it if every word is
still right. Otherwise the report calls it out of date.

```json
{ "title": "Sign-in page",
  "summary": "One or two sentences: what works, and what matters most to fix.",
  "cases": { "<code of a failed case>": "What the user sees, and why it is a problem." } }
```

Rebuild with `bash "${CLAUDE_SKILL_DIR}/run.sh" <name> report`. Look at one
screenshot to be sure the page really loaded, then open the report (`open` or `xdg-open`).

## Answer

```markdown
**Result:** 5 of 8 cases work. Only some ran: name them.
**Fix first:** SIGNIN-5, what the user sees (`path/file:line` of the likely cause).
**Also broken:** the other failures, one line each, the same way.
**Not tested:** what, and why.
**Report:** the path.
```

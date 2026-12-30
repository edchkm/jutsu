// What test files import: Playwright's test, plus `expected` and `step`.
import { test as base, expect } from '@playwright/test'
import { recordLogs } from './logs.js'

export { expect }

export const test = base.extend({
  // Screenshots, timings and logs for one case. The reporter reads them.
  recorder: async ({ page }, use, testInfo) => {
    const startedAt = Date.now()
    const secondsIn = () => (Date.now() - startedAt) / 1000
    const logs = recordLogs(page, secondsIn)
    const story = { expected: '', steps: [], logs: logs.lines }

    await use({ ...logs, story, secondsIn })

    await page.waitForTimeout(600).catch(() => {}) // hold the last frame of the video
    await testInfo.attach('story', { body: JSON.stringify(story), contentType: 'application/json' })
  },

  expected: async ({ recorder }, use) => {
    await use((text) => { recorder.story.expected = text })
  },

  step: async ({ page, recorder }, use, testInfo) => {
    const { story, add, secondsIn } = recorder
    await use((title, action) => base.step(title, async () => {
      const entry = { title, at: secondsIn(), passed: false, screenshot: null }
      story.steps.push(entry)
      add('step', `${story.steps.length}. ${title}`)
      try {
        await action()
        entry.passed = true
      } finally {
        const path = testInfo.outputPath(`step-${story.steps.length}.png`)
        await page.screenshot({ path, timeout: 5000 }).then(() => { entry.screenshot = path }, () => {})
      }
    }))
  },
})

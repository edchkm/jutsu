// What test files import: Playwright's test, plus `expected` and `step`.
import { test as base, expect } from '@playwright/test'

export { expect }

export const test = base.extend({
  // Screenshots, timings and page errors for one case. The reporter reads them.
  story: async ({ page }, use, testInfo) => {
    const startedAt = Date.now()
    const story = { expected: '', steps: [], pageErrors: [] }
    story.secondsIn = () => (Date.now() - startedAt) / 1000
    page.on('pageerror', (error) => story.pageErrors.push(error.message))
    page.on('response', (response) => {
      if (response.status() >= 500) story.pageErrors.push(`${response.status()} from ${response.url()}`)
    })

    await use(story)

    await page.waitForTimeout(600).catch(() => {}) // hold the last frame of the video
    await testInfo.attach('story', { body: JSON.stringify(story), contentType: 'application/json' })
  },

  expected: async ({ story }, use) => {
    await use((text) => { story.expected = text })
  },

  step: async ({ page, story }, use, testInfo) => {
    await use((title, action) => base.step(title, async () => {
      const entry = { title, at: story.secondsIn(), passed: false, screenshot: null }
      story.steps.push(entry)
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

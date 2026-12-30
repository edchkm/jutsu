// Collects each case with its video and screenshots into report/, then builds the page.
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { printResults } from './console.js'
import { frameMedia } from './frame.js'
import { buildReport } from './report.js'

const NO_STORY = '{"expected":"","steps":[],"logs":[],"addresses":[],"keys":[],"requests":[]}'

const plainText = (text = '') => text.replace(/\u001b\[[0-9;]*m/g, '')

const hidePassword = (text) => {
  const password = process.env.TEST_PASSWORD
  if (!password) return text
  return text.replaceAll(password, '[password]').replaceAll(encodeURIComponent(password), '[password]')
}

const SHOWN_TEXT = ['expected', 'title', 'text', 'url', 'value', 'sent', 'received']
const readStory = (json) => JSON.parse(json, (key, value) => (SHOWN_TEXT.includes(key) ? hidePassword(value) : value))

export default class Reporter {
  cases = []

  // Mistakes in a test file, such as a typo, show up here and not as a failed case.
  onError(error) {
    console.error(hidePassword(plainText(error.message ?? error.value)))
  }

  onTestEnd(test, result) {
    const attachment = (name) => result.attachments.find((item) => item.name === name)
    const story = readStory(attachment('story')?.body?.toString() ?? NO_STORY)
    this.cases.push({
      file: test.location.file,
      line: test.location.line,
      title: test.title,
      group: test.parent.title.endsWith('.js') ? 'Cases' : test.parent.title,
      device: test.parent.project()?.name ?? '',
      status: result.status === 'passed' || result.status === 'skipped' ? result.status : 'failed',
      seconds: result.duration / 1000,
      error: hidePassword(plainText(result.error?.message)),
      viewport: test.parent.project()?.use.viewport,
      rawVideo: attachment('video')?.path ?? null,
      ...story,
    })
  }

  async onEnd() {
    if (!this.cases.length) return console.error('Nothing was tested. The last report was kept.')
    const dir = process.env.J_TEST_DIR
    this.cases.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
    const cases = this.cases.map(({ file, line, ...item }, index) => ({
      ...item,
      video: item.rawVideo && `media/case-${index + 1}.webm`,
      steps: item.steps.map((step, n) => ({
        ...step,
        screenshot: step.rawScreenshot && `media/case-${index + 1}-step-${n + 1}.png`,
      })),
    }))
    const results = { url: process.env.J_TEST_URL, testedAt: new Date().toISOString(), detailed: Boolean(process.env.J_TEST_DETAILED), cases }
    writeFileSync(join(dir, 'results.json'), JSON.stringify(results, null, 2))

    await frameMedia(dir, cases, process.env.J_TEST_SHOW ?? '')
    printResults(dir, cases)
    console.log(`\nReport: ${buildReport(dir)}`)
  }
}

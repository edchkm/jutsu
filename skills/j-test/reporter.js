// Collects each case with its video and screenshots into report/, then builds the page.
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from 'node:fs'
import { extname, join } from 'node:path'
import { buildReport } from './report.js'

const plainText = (text = '') => text.replace(/\u001b\[[0-9;]*m/g, '')

const hidePassword = (text) => {
  const password = process.env.TEST_PASSWORD
  if (!password) return text
  return text.replaceAll(password, '[password]').replaceAll(encodeURIComponent(password), '[password]')
}

const SHOWN_TEXT = ['expected', 'title', 'text']
const readStory = (json) => JSON.parse(json, (key, value) => (SHOWN_TEXT.includes(key) ? hidePassword(value) : value))

export default class Reporter {
  cases = []

  onTestEnd(test, result) {
    const attachment = (name) => result.attachments.find((item) => item.name === name)
    const story = readStory(attachment('story')?.body?.toString() ?? '{"expected":"","steps":[],"logs":[]}')
    this.cases.push({
      file: test.location.file,
      line: test.location.line,
      title: test.title,
      group: test.parent.title.endsWith('.js') ? 'Cases' : test.parent.title,
      device: test.parent.project()?.name ?? '',
      status: result.status === 'passed' || result.status === 'skipped' ? result.status : 'failed',
      seconds: result.duration / 1000,
      error: hidePassword(plainText(result.error?.message)),
      video: attachment('video')?.path ?? null,
      ...story,
    })
  }

  onEnd() {
    const dir = process.env.J_TEST_DIR
    const media = join(dir, 'report', 'media')
    rmSync(media, { recursive: true, force: true })
    mkdirSync(media, { recursive: true })

    const keep = (path, name) => {
      if (!path) return null
      const file = name + extname(path)
      copyFileSync(path, join(media, file))
      return `media/${file}`
    }

    this.cases.sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
    const cases = this.cases.map(({ file, line, ...item }, index) => ({
      ...item,
      video: keep(item.video, `case-${index + 1}`),
      steps: item.steps.map((step, n) => ({
        ...step,
        screenshot: keep(step.screenshot, `case-${index + 1}-step-${n + 1}`),
      })),
    }))
    const results = { url: process.env.J_TEST_URL, testedAt: new Date().toISOString(), cases }
    writeFileSync(join(dir, 'results.json'), JSON.stringify(results, null, 2))
    console.log(`\nReport: ${buildReport(dir)}`)
  }
}

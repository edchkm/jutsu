// Collects each case with its video and screenshots into report/, then builds the page.
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { readTitle, topicsOf } from './case.js'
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

// Folder name for the files of a case. Cases without a code use their title.
const keyOf = ({ code, title, device }) => code || `${title}-${device}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 80)

// Playwright empties its own folder on every run, so the originals move to a safe place.
const keepOriginals = (dir, item) => {
  const folder = join(dir, 'originals', item.key)
  rmSync(folder, { recursive: true, force: true })
  mkdirSync(folder, { recursive: true })
  const keep = (path, name) => {
    if (!path || !existsSync(path)) return null
    renameSync(path, join(folder, name))
    return join(folder, name)
  }
  const rawVideo = keep(item.rawVideo, 'video.webm')
  return {
    ...item,
    rawVideo,
    video: rawVideo && `media/${item.key}/video.webm`,
    steps: item.steps.map((step, n) => {
      const rawScreenshot = keep(step.rawScreenshot, `step-${n + 1}.png`)
      return { ...step, rawScreenshot, screenshot: rawScreenshot && `media/${item.key}/step-${n + 1}.png` }
    }),
  }
}

// When only some cases ran, the other ones stay in the report with their last result.
const casesFromBefore = (dir, ran) => {
  const path = join(dir, 'results.json')
  if (!process.env.J_TEST_SOME || !existsSync(path)) return []
  const last = JSON.parse(readFileSync(path, 'utf8'))
  return last.cases.filter((item) => item.key && !ran.some(({ key }) => key === item.key))
}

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
      ...readTitle(hidePassword(test.title)),
      topics: topicsOf(test.tags),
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
    const testedAt = new Date().toISOString()
    const detailed = Boolean(process.env.J_TEST_DETAILED)
    if (!process.env.J_TEST_SOME) {
      for (const folder of ['originals', 'report/media']) rmSync(join(dir, folder), { recursive: true, force: true })
    }

    const used = new Set()
    const ran = this.cases.map((item) => {
      let key = keyOf(item)
      if (used.has(key)) {
        console.warn(`Two cases are called ${key}. Give one a new code.`)
        while (used.has(key)) key += '-again'
      }
      used.add(key)
      return keepOriginals(dir, { ...item, key, testedAt, detailed })
    })
    const before = casesFromBefore(dir, ran)
    const cases = [...ran, ...before].sort((a, b) => a.file.localeCompare(b.file) || a.line - b.line)
    const results = { url: process.env.J_TEST_URL, testedAt, detailed: cases.some((item) => item.detailed), cases }
    writeFileSync(join(dir, 'results.json'), JSON.stringify(results, null, 2))

    await frameMedia(dir, ran, process.env.J_TEST_SHOW ?? '')
    printResults(dir, ran)
    if (before.length) console.log(`\nNot run now, kept from before: ${before.map(({ code, title, status }) => `${code || title} (${status})`).join(', ')}`)
    console.log(`\nReport: ${buildReport(dir)}`)
  }
}

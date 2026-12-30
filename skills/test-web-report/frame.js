// Puts every screenshot and video in a browser frame: the address bar, and optionally key
// presses and network requests. They sit around the page, so they never cover it.
import { copyFileSync, mkdirSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const ADDRESS_HEIGHT = 44
const KEYS_HEIGHT = 44
const NETWORK_HEIGHT = 172
const AT_THE_SAME_TIME = 3

const fileUrl = (path) => pathToFileURL(path).href

const frameCase = async (browser, item, reportDir, show) => {
  const size = {
    width: item.viewport.width,
    height: item.viewport.height + ADDRESS_HEIGHT
      + (show.includes('keys') ? KEYS_HEIGHT : 0) + (show.includes('network') ? NETWORK_HEIGHT : 0),
  }
  const page = await browser.newPage({ viewport: size })
  try {
    await page.goto(new URL('./frame.html', import.meta.url).href)
    await page.evaluate(([data, parts]) => window.setUp(data, parts), [item, show])

    for (const step of item.steps.filter((entry) => entry.screenshot)) {
      await page.evaluate(([entry, source]) => window.showStep(entry, source), [step, fileUrl(step.rawScreenshot)])
      await page.screenshot({ path: join(reportDir, step.screenshot) })
    }
    if (item.video) {
      await page.evaluate((source) => window.loadVideo(source), fileUrl(item.rawVideo))
      await page.screencast.start({ path: join(reportDir, item.video), size, quality: 100 })
      await page.evaluate(() => window.playVideo())
      await page.screencast.stop()
    }
  } finally {
    await page.close()
  }
}

// Without a frame the evidence is still useful, so a problem here must not lose it.
const copyUnframed = (item, reportDir) => {
  for (const step of item.steps) if (step.screenshot) copyFileSync(step.rawScreenshot, join(reportDir, step.screenshot))
  if (item.video) copyFileSync(item.rawVideo, join(reportDir, item.video))
}

export const frameMedia = async (dir, cases, show) => {
  const reportDir = join(dir, 'report')
  for (const item of cases) {
    if (item.key) rmSync(join(reportDir, 'media', item.key), { recursive: true, force: true })
    const files = [item.video, ...item.steps.map((step) => step.screenshot)].filter(Boolean)
    for (const file of files) mkdirSync(dirname(join(reportDir, file)), { recursive: true })
  }

  const browser = await chromium.launch()
  const waiting = [...cases]
  const work = async () => {
    for (let item = waiting.shift(); item; item = waiting.shift()) {
      await frameCase(browser, item, reportDir, show).catch((error) => {
        console.warn(`No address bar for "${item.title}": ${error.message}`)
        copyUnframed(item, reportDir)
      })
    }
  }
  await Promise.all(Array.from({ length: AT_THE_SAME_TIME }, work))
  await browser.close()
}

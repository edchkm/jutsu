// Builds report/index.html from results.json and notes.json.
import { existsSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { areRelated } from './case.js'
import { frameMedia } from './frame.js'

const readJson = (path, fallback) => (existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallback)

export const buildReport = (dir) => {
  const results = readJson(join(dir, 'results.json'))
  if (!results) throw new Error(`No results in ${dir}. Run the tests first.`)
  const notesPath = join(dir, 'notes.json')
  const notes = readJson(notesPath, {})
  const notesAreOld = existsSync(notesPath) && statSync(notesPath).mtime < new Date(results.testedAt)
  const unknown = Object.keys(notes.cases ?? {}).filter((name) => !results.cases.some((item) => item.code === name || item.title === name))
  if (unknown.length && !notesAreOld) console.warn(`notes.json has cases that were not run: ${unknown.join(', ')}`)

  const data = {
    ...results,
    title: notes.title ?? 'Test report',
    summary: notes.summary ?? '',
    notesAreOld,
    // The rest is already in the pictures, and raw paths would show the user's folders.
    cases: results.cases.map(({ rawVideo, viewport, addresses, keys, requests, file, line, key, ...item }) => ({
      ...item,
      fromBefore: Boolean(item.testedAt) && item.testedAt !== results.testedAt,
      related: item.code ? results.cases.filter((other) => other.code && other.code !== item.code && areRelated(item, other)).map(({ code }) => code) : [],
      steps: item.steps.map(({ rawScreenshot, ...step }) => step),
      note: notes.cases?.[item.code] ?? notes.cases?.[item.title] ?? '',
    })),
  }
  // Escaping "<" keeps page text from closing the script tag it is stored in.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  const template = readFileSync(new URL('./template.html', import.meta.url), 'utf8')
  const theme = readFileSync(new URL('../jutsu/theme.css', import.meta.url), 'utf8')
  const output = join(dir, 'report', 'index.html')
  writeFileSync(output, template.replace('__THEME__', () => theme).replace('__DATA__', () => json))
  return output
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const dir = process.argv[2]
  // Only when --show was given: redo the pictures from the last run, without testing again.
  if (process.env.J_TEST_SHOW !== undefined) {
    await frameMedia(dir, readJson(join(dir, 'results.json')).cases, process.env.J_TEST_SHOW)
  }
  console.log(`Report: ${buildReport(dir)}`)
}

// Builds report/index.html from results.json and notes.json.
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const readJson = (path, fallback) => (existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : fallback)

export const buildReport = (dir) => {
  const results = readJson(join(dir, 'results.json'))
  if (!results) throw new Error(`No results in ${dir}. Run the tests first.`)
  const notes = readJson(join(dir, 'notes.json'), {})
  const unknown = Object.keys(notes.cases ?? {}).filter((title) => !results.cases.some((item) => item.title === title))
  if (unknown.length) console.warn(`notes.json has cases that were not run: ${unknown.join(', ')}`)

  const data = {
    ...results,
    title: notes.title ?? 'Test report',
    summary: notes.summary ?? '',
    cases: results.cases.map((item) => ({ ...item, note: notes.cases?.[item.title] ?? '' })),
  }
  // Escaping "<" keeps page text from closing the script tag it is stored in.
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  const template = readFileSync(new URL('./template.html', import.meta.url), 'utf8')
  const output = join(dir, 'report', 'index.html')
  writeFileSync(output, template.replace('__DATA__', () => json))
  return output
}

if (process.argv[1] === fileURLToPath(import.meta.url)) console.log(`Report: ${buildReport(process.argv[2])}`)

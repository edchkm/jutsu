// Finds cases by code. Prints the list, or a pattern that runs only the chosen ones.
//   select.js list
//   select.js pick <CODE,CODE|failed> [related]
import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { areRelated, readTitle, topicsOf } from './case.js'

const stop = (message) => {
  console.error(message)
  process.exit(2)
}

const readCases = () => {
  const playwright = fileURLToPath(new URL('../../node_modules/.bin/playwright', import.meta.url))
  let output
  try {
    output = execFileSync(playwright, ['test', '--list', '--reporter=json', '--config', 'playwright.config.js'], { encoding: 'utf8', maxBuffer: 1e8 })
  } catch (error) {
    const errors = error.stdout ? JSON.parse(error.stdout).errors : [error]
    stop(`The test files could not be read:\n${errors.map(({ message }) => message).join('\n')}`)
  }
  const specsOf = (suite) => [...(suite.specs ?? []), ...(suite.suites ?? []).flatMap(specsOf)]
  return specsOf(JSON.parse(output)).map((spec) => ({ ...readTitle(spec.title), topics: topicsOf(spec.tags) }))
}

const failedCodes = () => {
  const path = join(process.env.J_TEST_DIR, 'results.json')
  if (!existsSync(path)) stop('Nothing was tested yet, so no case has failed.')
  const failed = JSON.parse(readFileSync(path, 'utf8')).cases.filter((item) => item.status === 'failed')
  if (!failed.length) stop('No case failed in the last results.')
  if (failed.some((item) => !item.code)) stop('Some failed cases have no code. Add codes to the titles and run all cases once.')
  return failed.map((item) => item.code)
}

const [action, wanted = '', related] = process.argv.slice(2)
const cases = readCases()

if (action === 'list') {
  for (const { code, title, topics } of cases) console.log(`${code || '(no code)'} ${title}${topics.length ? ` [${topics.join(', ')}]` : ''}`)
} else {
  const codes = wanted === 'failed' ? failedCodes() : wanted.toUpperCase().split(',')
  const unknown = codes.filter((code) => !cases.some((item) => item.code === code))
  if (unknown.length) stop(`No case called ${unknown.join(', ')}. There is: ${cases.map(({ code }) => code).filter(Boolean).join(', ') || 'no case with a code'}`)
  const chosen = cases.filter((item) => codes.includes(item.code))
  const others = related ? cases.filter((item) => item.code && !chosen.includes(item) && chosen.some((one) => areRelated(one, item))) : []
  const running = [...chosen, ...others].map(({ code }) => code)
  console.error(`Running ${running.join(', ')}${related && !others.length ? ' (no related cases found)' : ''}`)
  console.log(`\\b(${running.join('|')})\\b`)
}

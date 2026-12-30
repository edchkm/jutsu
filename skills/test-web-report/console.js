// Prints short results. Claude reads this output, so every extra line costs money.
const MAX_BODY = 300

const firstLines = (text) => text.split(/\n\s*Call log:/i)[0].split('\n').filter((line) => line.trim()).slice(0, 6).map((line) => line.trim()).join('\n    ')
const oneLine = (text) => text.replace(/\s+/g, ' ').slice(0, MAX_BODY)

const problemLines = (item) => [...new Set(item.logs.filter((line) => line.problem).map(({ kind, text, details }) => {
  const bodies = details ? `\n      sent: ${oneLine(details.sent) || 'nothing'}\n      came back: ${oneLine(details.received) || 'nothing'}` : ''
  return `${kind}: ${text}${bodies}`
}))]

export const printResults = (dir, cases) => {
  for (const item of cases) {
    console.log(`${item.status === 'failed' ? 'FAILED' : item.status} ${item.code ? `${item.code} ` : ''}${item.title} (${item.device}, ${item.seconds.toFixed(1)}s)`)
    if (item.status !== 'failed') continue
    const at = item.steps.findIndex((step) => !step.passed)
    if (at >= 0) console.log(`  stopped at step ${at + 1}: ${item.steps[at].title}`)
    if (item.error) console.log(`  error: ${firstLines(item.error)}`)
    for (const line of problemLines(item)) console.log(`  ${line}`)
    if (item.steps[at]?.screenshot) console.log(`  screenshot: ${dir}/report/${item.steps[at].screenshot}`)
  }
  const inPassing = new Set(cases.filter((item) => item.status === 'passed').flatMap(problemLines))
  if (inPassing.size) console.log(`\nProblems in the logs of passing cases:\n  ${[...inPassing].slice(0, 10).join('\n  ')}`)
}

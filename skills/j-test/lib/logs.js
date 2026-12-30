// Records what the page did during a case: console messages, crashes and server requests.
const MAX_LINES = 300
const MAX_LENGTH = 1000
const SECRET_PARAM = /token|key|secret|password|auth|session|signature|code/i

export const safeUrl = (address) => {
  if (!URL.canParse(address)) return address
  const url = new URL(address)
  for (const name of new Set(url.searchParams.keys())) {
    if (SECRET_PARAM.test(name)) url.searchParams.set(name, 'hidden')
  }
  url.username = ''
  url.password = ''
  url.hash = ''
  return url.href
}

// `describe` is only given for --detailed-request.
export const recordLogs = (page, secondsIn, describe) => {
  const lines = []
  const add = (kind, text, problem = false, details) => {
    if (lines.length < MAX_LINES) lines.push({ at: secondsIn(), kind, text: text.slice(0, MAX_LENGTH), problem, details })
    else if (lines.length === MAX_LINES) lines.push({ at: secondsIn(), kind: 'note', text: 'Too many lines, the rest was left out.', problem: false })
  }

  page.on('console', (message) => {
    // The browser repeats every failed request here. Those are already logged below.
    if (message.text().startsWith('Failed to load resource')) return
    const isError = message.type() === 'error'
    add(isError ? 'error' : message.type() === 'warning' ? 'warning' : 'console', message.text(), isError)
  })
  page.on('pageerror', (error) => add('crash', error.message, true))
  page.on('response', (response) => {
    const request = response.request()
    const failed = response.status() >= 400
    if (failed || ['document', 'xhr', 'fetch'].includes(request.resourceType())) {
      add('request', `${request.method()} ${safeUrl(response.url())} answered ${response.status()}`, failed, describe?.(request, response))
    }
  })
  page.on('requestfailed', (request) => {
    const reason = request.failure()?.errorText ?? 'unknown reason'
    if (reason === 'net::ERR_ABORTED') return // normal when the user leaves a page
    add('request', `${request.method()} ${safeUrl(request.url())} got no answer (${reason})`, true, describe?.(request))
  })

  return { lines, add }
}

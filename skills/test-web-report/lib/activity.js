// Records the address, key presses and server requests, so they can be shown around the page.
import { safeUrl } from './logs.js'

const SHOWN_REQUESTS = ['document', 'xhr', 'fetch']

// Runs inside the page. Reports keys and typed text, but never what goes into a secret field.
const watchTyping = () => {
  const isSecret = (field) => field?.type === 'password' || /^cc-|one-time-code|password/.test(field?.autocomplete ?? '')
  let keyIsTyping = false

  addEventListener('keydown', (event) => {
    keyIsTyping = event.key.length === 1
    if (['Control', 'Alt', 'Shift', 'Meta'].includes(event.key)) return
    const held = [event.ctrlKey && 'Ctrl', event.altKey && 'Alt', event.metaKey && 'Cmd'].filter(Boolean)
    const name = event.key === ' ' ? 'Space' : event.key.length === 1 && isSecret(event.target) ? '•' : event.key
    window.__jTestTyped([...held, name].join(' + '))
  }, true)

  // Text that is filled in at once comes without key presses.
  addEventListener('input', (event) => {
    const field = event.target
    if (!keyIsTyping && field.matches?.('textarea, input:not([type=checkbox], [type=radio], [type=file], [type=range])') && field.value) {
      window.__jTestTyped(isSecret(field) ? '•'.repeat(field.value.length) : field.value.slice(0, 60))
    }
    keyIsTyping = false
  }, true)
}

export const recordActivity = async (page, secondsIn) => {
  const activity = { addresses: [], keys: [], requests: [] }

  await page.exposeBinding('__jTestTyped', (_, text) => { activity.keys.push({ at: secondsIn(), text }) })
  await page.addInitScript(watchTyping)

  page.on('framenavigated', (frame) => {
    if (frame === page.mainFrame()) activity.addresses.push({ at: secondsIn(), url: safeUrl(frame.url()) })
  })

  const started = new Map()
  page.on('request', (request) => {
    if (SHOWN_REQUESTS.includes(request.resourceType())) {
      const entry = { at: secondsIn(), method: request.method(), url: safeUrl(request.url()), status: null, doneAt: null }
      started.set(request, entry)
      activity.requests.push(entry)
    }
  })
  const finish = (request, status) => {
    const entry = started.get(request)
    if (entry) Object.assign(entry, { status, doneAt: secondsIn() })
  }
  page.on('response', (response) => finish(response.request(), response.status()))
  page.on('requestfailed', (request) => finish(request, 'failed'))

  return activity
}

// Saves what a request sent and what came back, with secrets taken out first.
const MAX_BODY = 20_000
const SECRET_HEADER = /authorization|cookie|token|key|secret|session|signature/i
const SECRET_FIELD = /pass(word|wd|code)|secret|token|api.?key|authorization|session|cookie|cvv|cvc|card.?(number|no)|otp|^pin$/i
const HIDDEN = 'hidden'

// Secrets that can turn up in the middle of any text.
const cleanText = (text) => text
  .replace(/eyJ[\w-]+\.[\w-]+\.[\w-]*/g, HIDDEN)
  .replace(/(Bearer|Basic) [\w.~+/=-]+/gi, `$1 ${HIDDEN}`)
  .replace(/([?&][^=&\s"]*(?:token|key|secret|password|session|signature|code)[^=&\s"]*=)[^&\s"#]+/gi, `$1${HIDDEN}`)
  .replace(/(name="(?:_token|csrf-token)"[^>]*?(?:value|content)=")[^"]*/gi, `$1${HIDDEN}`)

const cleanFields = (key, value) => {
  if (SECRET_FIELD.test(key) && value !== null && value !== '') return HIDDEN
  return typeof value === 'string' ? cleanText(value) : value
}

const cleanBody = (text, type) => {
  try {
    return JSON.stringify(JSON.parse(text, cleanFields), null, 2)
  } catch {
    // Not JSON.
  }
  if (type.includes('x-www-form-urlencoded')) {
    return [...new URLSearchParams(text)].map(([name, value]) => `${name} = ${cleanFields(name, value)}`).join('\n')
  }
  if (type.includes('multipart')) {
    return cleanText(text.replace(/(name="([^"]+)"[^\r\n]*\r?\n(?:[^\r\n]+\r?\n)*\r?\n)([\s\S]*?)(?=\r?\n--)/g,
      (part, start, name) => (SECRET_FIELD.test(name) ? start + HIDDEN : part)))
  }
  return cleanText(text)
}

const shorten = (text) => (text.length > MAX_BODY ? `${text.slice(0, MAX_BODY)}\n\nCut off here. The full text is ${text.length} characters.` : text)

const headerList = (headers) => headers.map(({ name, value }) => ({
  name,
  value: SECRET_HEADER.test(name) ? HIDDEN : cleanText(value),
}))

const isText = (type) => /json|text|xml|javascript|urlencoded/.test(type)

const sentBody = (request) => {
  const type = request.headers()['content-type'] ?? ''
  const buffer = request.postDataBuffer()
  if (!buffer) return ''
  return shorten(cleanBody(buffer.toString(type.includes('multipart') ? 'latin1' : 'utf8'), type))
}

const receivedBody = async (request, response) => {
  const type = response.headers()['content-type'] ?? ''
  if (request.resourceType() === 'document' && response.ok()) return 'The page itself. Left out because it opened fine.'
  if (response.status() >= 300 && response.status() < 400) return ''
  const buffer = await response.body()
  if (!buffer.length) return ''
  if (type && !isText(type)) return `Not text (${type}, ${buffer.length} bytes).`
  return shorten(cleanBody(buffer.toString('utf8'), type))
}

export const recordDetails = () => {
  const running = []

  // Fills in `details` when the answer is complete. The case does not wait for it.
  const describe = (request, response) => {
    const details = { milliseconds: null, sent: '', received: '', sentHeaders: [], receivedHeaders: [] }
    const fill = async () => {
      details.sent = sentBody(request)
      details.sentHeaders = headerList(await request.headersArray())
      if (!response) return
      details.receivedHeaders = headerList(await response.headersArray())
      details.received = 'Still loading when the case ended.'
      await response.finished()
      details.milliseconds = Math.round(request.timing().responseEnd)
      details.received = await receivedBody(request, response)
    }
    running.push(fill().catch(() => { details.received ||= 'Could not be read, the page had already moved on.' }))
    return details
  }

  // Streams may never finish, so wait for a short time only.
  const settle = () => Promise.race([Promise.all(running), new Promise((resolve) => setTimeout(resolve, 2000))])

  return { describe, settle }
}

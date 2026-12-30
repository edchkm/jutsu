// Turns every document in ~/.jutsu/docs into one page, index.html, that works offline.
import { homedir } from 'node:os'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { basename, dirname, join } from 'node:path'
import { Marked } from 'marked'

const escapeHtml = (text) => text.replace(/[&<>"]/g, (sign) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[sign])

// Raw HTML is shown as text, and links only go to websites or other documents.
const marked = new Marked({
  renderer: {
    html: ({ text }) => escapeHtml(text),
    image: ({ text }) => escapeHtml(text),
    link({ href, tokens }) {
      const text = this.parser.parseInline(tokens)
      const document = href.match(/^(?:\.\/)?([a-z0-9-]+)\.md$/)
      if (document) return `<a href="#doc-${document[1]}">${text}</a>`
      if (/^https?:\/\//.test(href)) return `<a href="${escapeHtml(href)}" target="_blank" rel="noreferrer">${text}</a>`
      return text
    },
  },
})

const readHeader = (text) => {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!match) return { header: {}, body: text }
  const header = Object.fromEntries(match[1].split(/\r?\n/).filter((line) => line.includes(':')).map((line) => {
    const colon = line.indexOf(':')
    return [line.slice(0, colon).trim(), line.slice(colon + 1).trim().replace(/^(["'])(.*)\1$/, '$2')]
  }))
  return { header, body: text.slice(match[0].length) }
}

const isWebsite = (source) => /^https?:\/\//.test(source)

const listOf = (text = '') => text.split(/,\s+/).filter(Boolean)

// Where a source can be: "src/cart.js" in a project, or "shop/src/cart.js" when there are several.
const placesOf = (source, folders) => {
  const path = source.replace(/:\d+(-\d+)?$/, '')
  return folders.flatMap((folder) => [join(folder, path), ...(path.startsWith(`${basename(folder)}/`) ? [join(dirname(folder), path)] : [])])
}

// A document can be about no project, one or several. `projects` are their folders.
const readDocument = (docs, file) => {
  const path = join(docs, file)
  const { header, body } = readHeader(readFileSync(path, 'utf8'))
  const written = statSync(path).mtime
  const folders = listOf(header.projects).map((folder) => folder.replace(/^~(?=\/)/, homedir()).replace(/\/+$/, ''))
  const sources = listOf(header.sources)
  const onThisComputer = folders.filter((folder) => existsSync(folder))
  return {
    name: file.replace(/\.md$/, ''),
    title: header.title || file,
    summary: header.summary ?? '',
    written: written.toISOString(),
    sources,
    projects: folders.map((folder) => basename(folder)),
    changed: onThisComputer.length < folders.length ? [] : sources.filter((source) => !isWebsite(source)).filter((source) => {
      const found = placesOf(source, onThisComputer).find((path) => existsSync(path))
      return folders.length > 0 && (!found || statSync(found).mtime > written)
    }),
    html: marked.parse(body),
    text: body.replace(/[#*`>|_[\]]/g, ' ').replace(/\s+/g, ' '),
  }
}

const [docs, start = ''] = process.argv.slice(2)
const documents = readdirSync(docs).filter((file) => file.endsWith('.md')).map((file) => readDocument(docs, file))
documents.sort((a, b) => a.title.localeCompare(b.title))

// Escaping "<" keeps the text from closing the script tag it is stored in.
const json = JSON.stringify({ start, documents }).replace(/</g, '\\u003c')
const template = readFileSync(new URL('./template.html', import.meta.url), 'utf8')
const theme = readFileSync(new URL('../jutsu/theme.css', import.meta.url), 'utf8')
writeFileSync(join(docs, 'index.html'), template.replace('__THEME__', () => theme).replace('__DATA__', () => json))

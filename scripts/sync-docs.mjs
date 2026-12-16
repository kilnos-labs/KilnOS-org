// Copy the repository's docs/ into the site (site/docs/, not committed) and
// make them work as web pages:
// - docs/README.md becomes the docs index;
// - links to files outside docs/ point to the file on GitHub;
// - links to pages that aren't in the public repository ("private for
//   now") become plain text;
// - text outside code that Vue would read as a template ({{ }}, <name>)
//   is escaped;
// - the sidebar is made from docs/README.md's own groups
//   (site/.vitepress/sidebar.json).
// The docs stay the single source: nothing here is edited by hand.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const here = path.dirname(fileURLToPath(import.meta.url))
const site = path.resolve(here, '..')
// Kiln OS's repository: KILN_OS_DIR, else a checkout in ./kiln-os (the
// GitHub workflow puts one there), else the parent folder (the site in
// the kiln-os repository itself)
const repo = path.resolve(
  process.env.KILN_OS_DIR ||
    (fs.existsSync(path.join(site, 'kiln-os', 'docs')) ? path.join(site, 'kiln-os') : path.join(site, '..')),
)
if (!fs.existsSync(path.join(repo, 'docs', 'README.md'))) {
  console.error(`sync-docs: no Kiln OS docs in ${repo}. Clone them first:\n  git clone --depth 1 https://github.com/kilnos-labs/kiln-os kiln-os`)
  process.exit(1)
}
const src = path.join(repo, 'docs')
const out = path.join(site, 'docs')
const GITHUB = 'https://github.com/kilnos-labs/kiln-os'
const ref = process.env.KILN_OS_REF || 'main'

// HTML the docs may use on purpose; any other <word> in text is escaped
const HTML = new Set(['br', 'details', 'summary', 'kbd', 'sub', 'sup', 'img', 'a', 'b', 'i', 'em', 'strong', 'code', 'pre', 'table', 'thead', 'tbody', 'tr', 'td', 'th', 'p', 'div', 'span', 'ul', 'ol', 'li', 'picture', 'source'])

const pages = fs.readdirSync(src).filter((f) => f.endsWith('.md'))
const pageName = (f) => (f === 'README.md' ? 'index.md' : f)

function rewriteLink(target, from) {
  if (/^[a-z]+:/i.test(target) || target.startsWith('#')) return target
  const [file, hash = ''] = target.split('#')
  const abs = path.resolve(path.dirname(from), file)
  const anchor = hash ? '#' + hash : ''
  if (path.dirname(abs) === src && file.endsWith('.md')) {
    if (fs.existsSync(abs)) return './' + pageName(path.basename(abs)).replace(/\.md$/, '') + anchor
    return null // a page not in the public repository
  }
  const rel = path.relative(repo, abs)
  if (!rel.startsWith('..') && fs.existsSync(abs)) {
    const kind = fs.statSync(abs).isDirectory() ? 'tree' : 'blob'
    return `${GITHUB}/${kind}/${ref}/${rel.split(path.sep).join('/')}${anchor}`
  }
  return null
}

// Escape Vue template syntax in text, never inside code spans
function escapeText(s) {
  return s
    .replace(/\{\{/g, '&#123;&#123;')
    .replace(/\}\}/g, '&#125;&#125;')
    .replace(/<(\/?)([A-Za-z][\w.-]*)([^>]*)>/g, (m, slash, tag) =>
      HTML.has(tag.toLowerCase()) ? m : `&lt;${slash}${tag}${m.slice(1 + slash.length + tag.length)}`.replace(/>$/, '&gt;'))
}

function convert(text, from) {
  const lines = text.split('\n')
  let fence = null
  return lines.map((line) => {
    const f = line.match(/^\s*(```+|~~~+)/)
    if (f) {
      if (!fence) fence = f[1]
      else if (line.trim().startsWith(fence)) fence = null
      return line
    }
    if (fence) return line
    // split on inline code; only the text parts change. In a table row a
    // "|" inside code would still end the cell (GFM), and the rest of the
    // code would reach Vue as text: escape it
    const row = /^\s*\|/.test(line)
    return line.split(/(`+[^`]*`+)/).map((part, i) => {
      if (i % 2) return row ? part.replace(/(?<!\\)\|/g, '\\|') : part
      part = part.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g, (m, bang, label, target) => {
        const t = rewriteLink(target, from)
        if (t === null) return bang ? '' : label
        return `${bang}[${label}](${t})`
      })
      return escapeText(part)
    }).join('')
  }).join('\n')
}

fs.rmSync(out, { recursive: true, force: true })
fs.mkdirSync(out, { recursive: true })
for (const f of pages) {
  const from = path.join(src, f)
  fs.writeFileSync(path.join(out, pageName(f)), convert(fs.readFileSync(from, 'utf8'), from))
}

// Sidebar: the "## Group" headings of docs/README.md and their page links
const index = fs.readFileSync(path.join(src, 'README.md'), 'utf8')
const sidebar = []
let group = null
for (const line of index.split('\n')) {
  const h = line.match(/^## (.+)/)
  if (h) {
    group = { text: h[1].trim(), items: [] }
    sidebar.push(group)
    continue
  }
  const l = line.match(/^- \[([^\]]+)\]\(([^)#]+\.md)\)/)
  if (group && l && !l[2].includes('/') && fs.existsSync(path.join(src, l[2]))) {
    const file = l[2]
    const title = (fs.readFileSync(path.join(src, file), 'utf8').match(/^# (.+)/m) || [, file])[1]
    const link = '/docs/' + pageName(file).replace(/\.md$/, '')
    if (!group.items.some((i) => i.link === link)) group.items.push({ text: title.replace(/`/g, ''), link })
  }
}
const groups = sidebar.filter((g) => g.items.length && !/internal notes/i.test(g.text))
fs.writeFileSync(path.join(site, '.vitepress', 'sidebar.json'), JSON.stringify(groups, null, 2) + '\n')
console.log(`sync-docs: ${pages.length} pages from ${src}, ${groups.length} sidebar groups`)

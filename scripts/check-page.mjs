/**
 * Checks the prerendered page against the rules that matter most, using only
 * node builtins. Run after `npm run build`:  npm run check
 *
 * - every word of the copy in src/content/ is on the page, unchanged
 * - exactly one <h1>, no inline style attributes (the CSP forbids them)
 * - every in-page link (#id) lands on a real id
 * - the masthead and the contents list exist
 * - the Nocturne tokens are declared in both globals.css and tokens.ts, and
 *   the retired void/brass values are gone
 * - nothing under src/ is a client component
 */
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const read = (p) => readFileSync(join(ROOT, p), 'utf8')
const failures = []
const fail = (msg) => failures.push(msg)

const html = read('.next/server/app/index.html')
const text = html
  .replace(/<script[\s\S]*?<\/script>/g, ' ')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&')
  .replace(/&#x27;|&#39;/g, "'")
  .replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ')

/* --- copy ----------------------------------------------------------------- */

const copy = new Set()
for (const file of ['site', 'terms', 'discipline', 'witness', 'links']) {
  for (const [, s] of read(`src/content/${file}.ts`).matchAll(/'([^'\n]+)'/g)) {
    if (s.includes(' ') && !s.startsWith('http')) copy.add(s)
  }
}
copy.add(
  'Nothing is entered yet. The first claim goes in dated, and it stays there whatever it turns out to be — KEPT, LATE, or OPEN.'
)
copy.add('Sole witness')
copy.add('No committee')
for (const s of copy) {
  // A trailing arrow may be drawn as its own decorative glyph.
  const want = s.replace(/ →$/, '')
  if (!text.includes(want)) fail(`copy missing: "${s}"`)
}

/* --- structure ------------------------------------------------------------ */

const h1s = html.match(/<h1[\s>]/g) ?? []
if (h1s.length !== 1) fail(`expected one <h1>, found ${h1s.length}`)
if (/\sstyle="/.test(html)) fail('inline style attribute in the HTML')
for (const [, id] of html.matchAll(/href="#([^"]+)"/g)) {
  if (!new RegExp(`id="${id}"`).test(html)) fail(`#${id} has no target`)
}
if (!/<header[\s>]/.test(html)) fail('no <header> masthead')
if (!/<nav[^>]*aria-label="Contents"/.test(html)) fail('no contents <nav>')

/* --- tokens --------------------------------------------------------------- */

const TOKENS = [
  '#0e1424', '#131b30', '#26304a', '#e6e1d3', '#c9c5b8',
  '#9aa0b4', '#f0a070', '#b5562a', '#4a5270', '#c4bfb1',
]
const css = read('src/app/globals.css').toLowerCase()
const ts = read('src/lib/tokens.ts').toLowerCase()
for (const t of TOKENS) {
  if (!css.includes(t)) fail(`globals.css lacks ${t}`)
  if (!ts.includes(t)) fail(`tokens.ts lacks ${t}`)
}
for (const old of ['#050505', '#b4924c']) {
  if (css.includes(old) || ts.includes(old)) fail(`retired colour ${old} still declared`)
}

/* --- no client components ------------------------------------------------- */

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name)
    if (statSync(p).isDirectory()) walk(p)
    else if (/\.tsx?$/.test(name) && /^\s*['"]use client['"]/m.test(readFileSync(p, 'utf8')))
      fail(`client component: ${p}`)
  }
}
walk(join(ROOT, 'src'))

if (failures.length) {
  console.error(`✗ ${failures.length} check(s) failed:\n  - ${failures.join('\n  - ')}`)
  process.exit(1)
}
console.log(`✓ page checks passed (${copy.size} copy strings, ${TOKENS.length} tokens)`)

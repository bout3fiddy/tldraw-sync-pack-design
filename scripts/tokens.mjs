// Prints the app's own colours, type, radii and sizes, read from its stylesheet as it is today,
// so a design never works from a remembered or invented palette.
//
//   bun <pack>/scripts/tokens.mjs <the app's code folder>

import fs from 'node:fs'
import path from 'node:path'

const code = process.argv[2]

if (!code) {
  console.error('Usage: tokens.mjs <the app\'s code folder>')
  process.exit(2)
}

const file = path.join(code, 'src', 'client', 'styles.css')
const css = fs.readFileSync(file, 'utf8')
const root = /:root\s*\{([\s\S]*?)\n\}/u.exec(css)?.[1] ?? ''
const tokens = [...root.matchAll(/^\s*(--[\w-]+):\s*([^;]+);/gmu)].map(([, name, value]) => [
  name,
  value.replace(/\s+/gu, ' ').trim(),
])

if (tokens.length === 0) {
  console.error(`No tokens found in ${file}.`)
  process.exit(1)
}

const width = Math.max(...tokens.map(([name]) => name.length))
console.log(`From ${file}:`)

for (const [name, value] of tokens) console.log(`  ${name.padEnd(width)}  ${value}`)

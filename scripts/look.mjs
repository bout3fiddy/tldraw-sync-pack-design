// Photographs a running app as an iPad and a phone show it, and lists the words on its
// controls, so a design starts from what is really there.
//
//   bun <pack>/scripts/look.mjs --url http://127.0.0.1:50041/ --out /tmp/look
//       [--tap "Settings"] [--tap "Agents"]     taps, in order, before the picture
//       [--hold "Board name"]                   a long press, as opens a row's menu
//
// Run it from a folder whose node_modules has playwright (the app's code has). It writes
// ipad.png, ipad-upright.png, phone.png and words.txt into --out, and prints their paths.

import fs from 'node:fs'
import { createRequire } from 'node:module'
import path from 'node:path'
import { parseArgs } from 'node:util'

const sizes = [
  { name: 'ipad', width: 1180, height: 820, phone: false },
  { name: 'ipad-upright', width: 820, height: 1180, phone: false },
  { name: 'phone', width: 390, height: 844, phone: true },
]
const settle_ms = 1500
const step_timeout_ms = 8000
const words_max = 200

const { values } = parseArgs({
  options: {
    url: { type: 'string' },
    out: { type: 'string' },
    tap: { type: 'string', multiple: true },
    hold: { type: 'string', multiple: true },
  },
})

if (!values.url || !values.out) {
  console.error('Usage: look.mjs --url <address> --out <folder> [--tap <words>]… [--hold <words>]…')
  process.exit(2)
}

function playwright_load() {
  try {
    return createRequire(path.join(process.cwd(), 'look.js'))('playwright')
  } catch {
    console.error('No playwright here. Run this from the code folder of the app, where it is installed.')
    process.exit(2)
  }
}

// A control is found by the words a person reads or a screen reader says.
const named = (page, words) =>
  page.getByRole('button', { name: words, exact: true })
    .or(page.getByRole('link', { name: words, exact: true }))
    .or(page.getByRole('menuitem', { name: words, exact: true }))
    .or(page.getByText(words, { exact: true }))
    .first()

async function controls_words(page) {
  const words = await page.$$eval('button, a, [role=button], [role=menuitem], [role=tab]', (found) =>
    found
      .filter((element) => element.getClientRects().length > 0)
      .map((element) => (element.getAttribute('aria-label') || element.textContent || '').trim()),
  )
  return [...new Set(words.filter(Boolean))].slice(0, words_max)
}

const { chromium } = playwright_load()
const out = path.resolve(values.out)
fs.mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const said = []

try {
  for (const size of sizes) {
    const context = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: 2,
      hasTouch: true,
      isMobile: size.phone,
    })
    const page = await context.newPage()
    await page.goto(values.url, { waitUntil: 'load' })
    await page.waitForTimeout(settle_ms)

    for (const words of values.tap ?? []) {
      await named(page, words).click({ timeout: step_timeout_ms })
      await page.waitForTimeout(settle_ms / 3)
    }

    for (const words of values.hold ?? []) {
      await named(page, words).click({ button: 'right', timeout: step_timeout_ms })
      await page.waitForTimeout(settle_ms / 3)
    }

    const file = path.join(out, `${size.name}.png`)
    await page.screenshot({ path: file })
    said.push(`## ${size.name} (${size.width} by ${size.height})`, ...(await controls_words(page)), '')
    console.log(file)
    await context.close()
  }
} finally {
  await browser.close()
}

const words_file = path.join(out, 'words.txt')
fs.writeFileSync(words_file, `${said.join('\n')}\n`)
console.log(words_file)

// Releases this pack: writes the version into pack.json, commits, tags v<version>, pushes both.
//
//   bun release.mjs <version> "<what changed>"

import { execFileSync } from 'node:child_process'
import fs from 'node:fs'

const [version, changed] = process.argv.slice(2)
const git = (...argv) => execFileSync('git', argv, { encoding: 'utf8' }).trim()

if (!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version ?? '') || !changed) {
  console.error('Usage: bun release.mjs <version> "<what changed>", as in 0.2.0 "Phone rules"')
  process.exit(2)
}

if (git('tag', '--list', `v${version}`) !== '') {
  console.error(`${version} is already released.`)
  process.exit(1)
}

const pack = JSON.parse(fs.readFileSync('pack.json', 'utf8'))
fs.writeFileSync('pack.json', `${JSON.stringify({ ...pack, version }, null, 2)}\n`)
git('add', '--all')
git('commit', '--message', `${version}: ${changed}`)
git('tag', `v${version}`)
git('push', 'origin', 'HEAD', `v${version}`)
console.log(`Released ${pack.name} ${version}.`)

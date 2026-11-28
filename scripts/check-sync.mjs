// Compares each copied design system file in src/design-system/ with the
// SHA-256 recorded in src/design-system/SYNC.md, and, when the source repo
// is on this machine, with the source file. Reads the source repo only.
//   npm run check:sync           report drift, exit 1 on any difference
// Set DS_SOURCE to point at another checkout of the source repo.
import { createHash } from "node:crypto"
import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

const root = new URL("..", import.meta.url).pathname
const source = process.env.DS_SOURCE || join(process.env.HOME || "", "Developer/Portfolio-framer")
// Without the source repo (any other machine or clone), only the SYNC.md
// hashes are checked and the source comparison is skipped.
const hasSource = existsSync(source)
if (!hasSource) console.log(`check:sync: source repo not found at ${source}; checking SYNC.md hashes only.`)
const sync = readFileSync(join(root, "src/design-system/SYNC.md"), "utf8")
const sha = (path) => createHash("sha256").update(readFileSync(path)).digest("hex")

// Table rows: | `local` | `source` | date | `sha256` |
const rows = [...sync.matchAll(/^\|\s*`([^`]+)`\s*\|\s*`([^`]+)`\s*\|\s*([^|]+?)\s*\|\s*`([0-9a-f]{64})`\s*\|/gm)]
if (!rows.length) {
  console.error("check:sync: no file rows found in SYNC.md")
  process.exit(1)
}
let problems = 0
for (const [, local, src, , recorded] of rows) {
  const localPath = join(root, local)
  if (!existsSync(localPath)) {
    console.error(`missing   ${local}`)
    problems++
    continue
  }
  const localHash = sha(localPath)
  if (localHash !== recorded) {
    console.error(`edited    ${local} (no longer matches the copy recorded in SYNC.md; copied files are never edited)`)
    problems++
  }
  if (!hasSource) continue
  const srcPath = join(source, src)
  if (!existsSync(srcPath)) {
    console.warn(`no source ${src} (source repo not found at ${source}, or the file moved)`)
    continue
  }
  if (sha(srcPath) !== localHash) {
    console.warn(`behind    ${local} (the source changed since the copy; recopy it and update SYNC.md)`)
    problems++
  }
}
if (problems) process.exit(1)
console.log(`check:sync passed. ${rows.length} files match SYNC.md${hasSource ? " and the source repo" : ""}.`)

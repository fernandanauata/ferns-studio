// Fails when a hex colour appears in src outside src/design-system (the
// copied design system) and src/data (content). Colours come from tokens.
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative } from "node:path"

const root = new URL("..", import.meta.url).pathname
const src = join(root, "src")
const allowed = ["src/design-system", "src/data"]
const exts = /\.(astro|tsx?|jsx?|mjs|css|html|svg|md)$/
const hex = /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])/g

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const problems = []
for (const file of walk(src)) {
  const rel = relative(root, file)
  if (allowed.some((dir) => rel === dir || rel.startsWith(dir + "/"))) continue
  if (!exts.test(file)) continue
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      for (const match of line.matchAll(hex)) problems.push(`${rel}:${i + 1}  ${match[0]}`)
    })
}

if (problems.length) {
  console.error(`check:tokens failed. Hex colours outside src/design-system and src/data:\n${problems.join("\n")}`)
  process.exit(1)
}
console.log("check:tokens passed. No hex colours outside src/design-system and src/data.")

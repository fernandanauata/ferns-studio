// Fails the production build while the built HTML still has placeholder
// content: the "Placeholder" badge, "$XXX" or "$X,XXX" prices, or any image
// slot whose src is null (data-empty-slot, or the empty-image-slot meta for
// og-image and favicon), incomplete project details, and any
// "TODO(Fernanda)" copy still to write.
// Set ALLOW_PLACEHOLDERS=1 to report without failing.
// Checks dist/ by default; scripts/build.mjs passes its temporary folder.
//   node scripts/check-placeholders.mjs [folder]
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs"
import { join, relative, resolve } from "node:path"

const root = new URL("..", import.meta.url).pathname
const dist = process.argv[2] ? resolve(process.argv[2]) : join(root, "dist")
if (!existsSync(dist)) {
  console.error(`check:placeholders: ${relative(root, dist) || dist} not found. Run astro build first.`)
  process.exit(1)
}

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name)
    return statSync(path).isDirectory() ? walk(path) : [path]
  })
}

const checks = [
  ["Placeholder badge", /Placeholder/g],
  ["$XXX price", /\$XXX/g],
  ["$X,XXX price", /\$X,XXX/g],
  ["TODO(Fernanda) copy", /TODO\(Fernanda\)[^<"]*/g],
  ["incomplete project details", /data-incomplete-project="([^"]+)"/g],
  ["project text over its length limit", /data-project-too-long="([^"]+)"/g],
  ["Sample content badge", /Sample content/g],
  ["draft copy not approved", /data-draft-copy="([^"]+)"/g],
  ["empty image slot", /data-empty-slot="([^"]+)"/g],
  ["empty image slot", /name="empty-image-slot" content="([^"]+)"/g],
]

const found = []
for (const file of walk(dist).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(file, "utf8")
  for (const [label, pattern] of checks) {
    for (const match of html.matchAll(pattern)) found.push(`${relative(root, file)}  ${label}${match[1] ? `: ${match[1]}` : match[0].startsWith("TODO") ? `: ${match[0]}` : ""}`)
  }
}

if (!found.length) {
  console.log("check:placeholders passed. No placeholders in the built HTML.")
  process.exit(0)
}
const summary = `${found.length} placeholder(s) in the built HTML:\n  ${found.join("\n  ")}`
if (process.env.ALLOW_PLACEHOLDERS === "1") {
  console.warn(`check:placeholders: ALLOW_PLACEHOLDERS=1, not failing.\n${summary}`)
  process.exit(0)
}
console.error(`check:placeholders failed. ${summary}\nReplace them, or build a preview with npm run build:preview.`)
process.exit(1)

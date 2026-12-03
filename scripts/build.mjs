// npm run build. Builds into a temporary folder, runs check:placeholders on
// it, and only then replaces dist/. When the check fails, the temporary
// folder and any older dist/ are both removed, so no deployable dist/ is left
// behind. ALLOW_PLACEHOLDERS=1 makes the check report without failing, so
// the build still moves to dist/ (that is what build:preview sets).
import { spawnSync } from "node:child_process"
import { existsSync, renameSync, rmSync } from "node:fs"
import { join } from "node:path"
import { exportBirdPhoto } from "./landing-photo.mjs"

const root = new URL("..", import.meta.url).pathname
const dist = join(root, "dist")
const tmp = join(root, ".dist-tmp")
const astro = join(root, "node_modules/.bin/astro")

const run = (command, args) => spawnSync(command, args, { cwd: root, stdio: "inherit" }).status ?? 1
const remove = (path) => rmSync(path, { recursive: true, force: true })

function fail(message, code) {
  remove(tmp)
  if (existsSync(dist)) {
    remove(dist)
    message += " Removed the old dist/ too, so nothing stale gets deployed."
  }
  console.error(`\nbuild: ${message}`)
  process.exit(code || 1)
}

remove(tmp)

const built = run(astro, ["build", "--outDir", tmp])
if (built !== 0) fail("astro build failed. dist/ was not written.", built)

// Astro copies public/ as is. Strip source artwork and repository notes from
// the output before the preview or production build can be published.
for (const file of ["images/README.md", "images/.gitkeep", "images/hero-studio-source.png", "images/hero-studio-source-v2.png"]) {
  remove(join(tmp, file))
}

try {
  await exportBirdPhoto(root, tmp)
} catch (error) {
  console.error(error)
  fail("could not optimize the bird photo. dist/ was not written.", 1)
}

const checked = run(process.execPath, [join(root, "scripts/check-placeholders.mjs"), tmp])
if (checked !== 0) fail("placeholders remain. dist/ was not written.", checked)

remove(dist)
renameSync(tmp, dist)
console.log("\nbuild: moved the checked build to dist/.")

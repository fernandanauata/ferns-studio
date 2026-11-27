// Exports the project dialog images listed in src/data/gallery.ts:
// image-sources/DONE/<source> to public/images/work/<project>-<n>.webp
// (1200 × 900) and <project>-<n>-thumb.webp (320 × 240). The sources are
// 4:3, so the resize keeps the composition; anything else stops the script.
// Quality starts at 82 and steps down until the file is under 150 KB.
//
//   node --import ./scripts/ts-loader-register.mjs scripts/export-gallery.mjs

import { existsSync, mkdirSync } from "node:fs"
import { join } from "node:path"
import sharp from "sharp"
import { galleries, galleryImage, galleryThumb, galleryPaths } from "../src/data/gallery.ts"

const sourceDir = "image-sources/DONE"
const publicDir = "public"
const maxBytes = 150 * 1024
mkdirSync(join(publicDir, "images/work"), { recursive: true })

async function write(input, size, out) {
  for (let quality = 82; quality >= 50; quality -= 6) {
    const info = await sharp(input).resize(size.width, size.height, { fit: "fill" }).webp({ quality, effort: 6 }).toFile(out)
    if (info.size < maxBytes) return { quality, kb: Math.round(info.size / 1024) }
  }
  throw new Error(`${out} is still over 150 KB at quality 50`)
}

let failed = false
for (const [project, entries] of Object.entries(galleries)) {
  for (const [n, entry] of entries.entries()) {
    const input = join(sourceDir, entry.source)
    if (!existsSync(input)) {
      console.error(`missing source: ${input}`)
      failed = true
      continue
    }
    const { width, height } = await sharp(input).metadata()
    if (width * 3 !== height * 4) {
      console.error(`not 4:3 (${width} × ${height}): ${input}`)
      failed = true
      continue
    }
    const paths = galleryPaths(project, n)
    const full = await write(input, galleryImage, join(publicDir, paths.src))
    const thumb = await write(input, galleryThumb, join(publicDir, paths.thumb))
    console.log(`${paths.src}  ${full.kb} KB (q${full.quality}), thumb ${thumb.kb} KB`)
  }
}
if (failed) process.exit(1)

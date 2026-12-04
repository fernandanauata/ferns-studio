// Run from the repo root: node scripts/landing-photo.mjs
// Publish only the optimized variants, as with the project gallery.
import { existsSync } from "node:fs"
import { join } from "node:path"
import { fileURLToPath } from "node:url"
import sharp from "sharp"

const stem = "/images/jonny-jiraiya"
// 1x and 2x of the popover's spacing[64] maximum.
const widths = [256, 512]

function variant(width, format) {
  return `${stem}-${width}.${format}`
}

export async function readBirdPhoto(root) {
  const publicDir = join(root, "public")
  const formats = ["webp", "avif"].filter((format) =>
    widths.every((width) => existsSync(join(publicDir, variant(width, format)))),
  )
  if (!formats.includes("webp")) return null

  const src = variant(widths[0], "webp")
  const { width, height } = await sharp(join(publicDir, src)).metadata()
  const srcset = (format) => widths.map((size) => `${variant(size, format)} ${size}w`).join(", ")

  return {
    src,
    width,
    height,
    webp: srcset("webp"),
    avif: formats.includes("avif") ? srcset("avif") : undefined,
  }
}

async function exportBirdPhoto() {
  const source = "image-sources/jonny-n-jiraiya.png"
  const { autoOrient } = await sharp(source).metadata()
  if (autoOrient.width < widths[1]) throw new Error("The bird photo must be at least 512px wide.")

  for (const width of widths) {
    const resized = sharp(source).autoOrient().resize({ width, withoutEnlargement: true })
    await Promise.all([
      resized.clone().webp({ quality: 80 }).toFile(join("public", variant(width, "webp"))),
      resized.clone().avif({ quality: 55 }).toFile(join("public", variant(width, "avif"))),
    ])
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await exportBirdPhoto()

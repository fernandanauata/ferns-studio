import { existsSync } from "node:fs"
import { writeFile } from "node:fs/promises"
import { join } from "node:path"
import sharp from "sharp"

export const birdPhotoPath = "/images/jonny-jiraiya.jpg"

// 1x and 2x of the popover's spacing[64] maximum. Never enlarge the source.
export async function readBirdPhoto(root) {
  const source = join(root, "public", birdPhotoPath)
  if (!existsSync(source)) return null
  const { autoOrient } = await sharp(source).metadata()
  const { width, height } = autoOrient
  const widths = [...new Set([Math.min(256, width), Math.min(512, width)])]
  const heightAt = (target) => Math.max(1, Math.round(target * height / width))
  const srcset = (format) => widths.map((target) => `/images/jonny-jiraiya-${target}.${format} ${target}w`).join(", ")

  return {
    source,
    src: birdPhotoPath,
    widths,
    width: widths[0],
    height: heightAt(widths[0]),
    webp: srcset("webp"),
    avif: srcset("avif"),
  }
}

export async function exportBirdPhoto(root, output) {
  const photo = await readBirdPhoto(root)
  if (!photo) return
  for (const width of photo.widths) {
    const resized = () => sharp(photo.source).autoOrient().resize({ width, withoutEnlargement: true })
    const target = join(output, "images", `jonny-jiraiya-${width}`)
    await Promise.all([
      resized().webp({ quality: 80 }).toFile(`${target}.webp`),
      resized().avif({ quality: 55 }).toFile(`${target}.avif`),
    ])
    if (width === photo.width) {
      await writeFile(join(output, birdPhotoPath), await resized().jpeg({ quality: 82 }).toBuffer())
    }
  }
}

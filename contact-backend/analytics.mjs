import { DurableObject } from "cloudflare:workers"
import { isPackageId } from "../src/data/package-ids.mjs"

export const ID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/
const RETRY_WINDOW_MS = 24 * 60 * 60 * 1000

function writeEvent(dataset, name, packageId) {
  dataset.writeDataPoint({
    blobs: [name, packageId, "/", packageId ? "packages" : "", "contact-form"],
  })
}

export function recordEvent(ctx, env, name, id, packageId) {
  if (!env.SITE_ANALYTICS) return
  ctx.waitUntil((async () => {
    const selected = isPackageId(packageId) ? packageId : ""
    try {
      if (typeof id === "string" && ID_PATTERN.test(id)) {
        await env.ANALYTICS_DEDUP.getByName(`${name}:${id}`).record(name, selected)
      } else {
        writeEvent(env.SITE_ANALYTICS, name, selected)
      }
    } catch {
      // Analytics is best effort and must never affect inquiry delivery.
    }
  })())
}

export class AnalyticsDedup extends DurableObject {
  async record(name, packageId) {
    const storage = this.ctx.storage
    await this.ctx.blockConcurrencyWhile(async () => {
      if (await storage.get("recorded")) return
      await storage.setAlarm(Date.now() + RETRY_WINDOW_MS)
      // Persist the marker first. A crash or failed write can lose a
      // metric, but an uncertain write is never repeated on retry.
      await storage.put("recorded", true)
      writeEvent(this.env.SITE_ANALYTICS, name, packageId)
    })
  }

  async alarm() {
    await this.ctx.storage.deleteAll()
  }
}

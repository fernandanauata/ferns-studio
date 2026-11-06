// @ts-check
import { defineConfig } from "astro/config"
import react from "@astrojs/react"
import sitemap from "@astrojs/sitemap"

// SITE_URL is the canonical address, such as https://example.ca. When it is
// not set, the build skips the canonical tag, absolute Open Graph URLs and
// the sitemap.
const site = process.env.SITE_URL || undefined

export default defineConfig({
  site,
  output: "static",
  integrations: [react(), ...(site ? [sitemap()] : [])],
})

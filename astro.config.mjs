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
  // Pages build to name.html (dist/privacy.html), and links and the sitemap
  // use /privacy with no trailing slash, so Cloudflare serves it with no
  // redirect and the canonical, sitemap and served address all match.
  build: { format: "file" },
  trailingSlash: "never",
  integrations: [react(), ...(site ? [sitemap()] : [])],
})

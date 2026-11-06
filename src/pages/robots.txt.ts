import type { APIRoute } from "astro"

// Written to dist/robots.txt at build time (static output). The sitemap
// line needs an absolute address, so it appears only when SITE_URL is set.
export const GET: APIRoute = ({ site }) => {
  const lines = ["User-agent: *", "Allow: /"]
  if (site) lines.push("", `Sitemap: ${new URL("sitemap-index.xml", site).href}`)
  return new Response(lines.join("\n") + "\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}

const MAX_BODY_BYTES = 32 * 1024
const ID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function result(status) {
  return Response.json({ saved: status === 200 }, {
    status,
    headers: { "Cache-Control": "no-store" },
  })
}

async function readInquiry(request) {
  const reader = request.body?.getReader()
  if (!reader) return null

  const decoder = new TextDecoder("utf-8", { fatal: true })
  let size = 0
  let text = ""
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > MAX_BODY_BYTES) {
      await reader.cancel()
      return null
    }
    text += decoder.decode(value, { stream: true })
  }
  return JSON.parse(text + decoder.decode())
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname !== "/api/contact") return env.ASSETS.fetch(request)
    if (request.method !== "POST") return result(405)
    if (request.headers.get("Origin") !== url.origin) return result(403)
    if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") return result(415)
    if (!env.CONTACT_SCRIPT_URL || !env.CONTACT_SHARED_SECRET) return result(503)

    const ip = request.headers.get("CF-Connecting-IP") || "unknown"
    const limit = await env.CONTACT_RATE_LIMIT.limit({ key: ip })
    if (!limit.success) return result(429)

    let inquiry
    try {
      inquiry = await readInquiry(request)
    } catch {
      return result(400)
    }
    const { id, name, email, message, plan } = inquiry ?? {}
    if (
      typeof id !== "string" || !ID_PATTERN.test(id) ||
      typeof name !== "string" || !name.trim() || name.length > 150 ||
      typeof email !== "string" || email.length > 254 || !EMAIL_PATTERN.test(email) ||
      typeof message !== "string" || !message.trim() || message.length > 5000 ||
      typeof plan !== "string" || plan.length > 150
    ) return result(400)

    try {
      const script = new URL(env.CONTACT_SCRIPT_URL)
      if (script.origin !== "https://script.google.com" || !/^\/macros\/s\/[\w-]+\/exec$/.test(script.pathname)) return result(503)
      let response = await fetch(script, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name, email, message, plan, secret: env.CONTACT_SHARED_SECRET }),
        redirect: "manual",
      })
      // Apps Script serves JSON through a one-time Google URL. Follow it with
      // a GET so the original request body and secret are never forwarded.
      if (response.status === 302 || response.status === 303) {
        const location = response.headers.get("Location")
        if (!location) return result(502)
        const redirect = new URL(location)
        if (redirect.origin !== "https://script.googleusercontent.com") return result(502)
        // "manual" rather than "error": "error" needs a compatibility flag in
        // Workers. A further redirect is not ok, so it is still refused below.
        response = await fetch(redirect, { redirect: "manual" })
      }
      return result(response.ok && (await response.json()).saved === true ? 200 : 502)
    } catch {
      return result(502)
    }
  },
}

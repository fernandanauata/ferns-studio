import { isPackageId } from "../src/data/package-ids.mjs"
import { ID_PATTERN, recordEvent } from "./analytics.mjs"
export { AnalyticsDedup } from "./analytics.mjs"

const MAX_BODY_BYTES = 32 * 1024
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
// No person fills in name, email and message this fast. The form sends how
// long it was open; a bot posting straight here can fake that, which is why
// the Turnstile check below is the real guard.
const MIN_FILL_MS = 3000
const MAX_TOKEN_LENGTH = 2048
const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"

function result(status) {
  return Response.json({ saved: status === 200 }, {
    status,
    headers: { "Cache-Control": "no-store" },
  })
}

async function readJson(request, maxBytes = MAX_BODY_BYTES) {
  const reader = request.body?.getReader()
  if (!reader) return null

  const decoder = new TextDecoder("utf-8", { fatal: true })
  let size = 0
  let text = ""
  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    size += value.byteLength
    if (size > maxBytes) {
      await reader.cancel()
      return null
    }
    text += decoder.decode(value, { stream: true })
  }
  return JSON.parse(text + decoder.decode())
}

// Asks Cloudflare whether the form's Turnstile token is genuine. A token
// works once and expires after five minutes.
async function passedTurnstile(token, ip, env) {
  const body = new FormData()
  body.append("secret", env.TURNSTILE_SECRET_KEY)
  body.append("response", token)
  if (ip) body.append("remoteip", ip)
  try {
    const response = await fetch(SITEVERIFY_URL, { method: "POST", body })
    return response.ok && (await response.json()).success === true
  } catch {
    return false
  }
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url)
    // One address per site: www goes to the bare domain, path and query kept.
    if (url.hostname.startsWith("www.")) {
      url.hostname = url.hostname.slice(4)
      return Response.redirect(url.toString(), 301)
    }
    const response = url.pathname === "/api/contact"
      ? await handleContact(request, env, url, ctx)
      : url.pathname === "/api/package-inquiry"
        ? await handlePackageClick(request, env, url, ctx)
        : await env.ASSETS.fetch(request)
    if (url.hostname !== "ferns-studio.ferns-studio.workers.dev") return response

    const headers = new Headers(response.headers)
    headers.set("X-Robots-Tag", "noindex")
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    })
  },
}

function jsonStatus(request, url) {
  if (request.headers.get("Origin") !== url.origin) return 403
  if (request.headers.get("Content-Type")?.split(";")[0] !== "application/json") return 415
  return 200
}

async function handlePackageClick(request, env, url, ctx) {
  if (request.method !== "POST") return result(405)
  const status = jsonStatus(request, url)
  if (status !== 200) return result(status)
  const click = await readJson(request, 256).catch(() => null)
  if (!click || Object.keys(click).length !== 2 ||
    typeof click.id !== "string" || !ID_PATTERN.test(click.id) || !isPackageId(click.packageId)
  ) return result(400)
  recordEvent(ctx, env, "package_inquiry_click", click.id, click.packageId)
  return new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } })
}

async function handleContact(request, env, url, ctx) {
  if (request.method !== "POST") return result(405)
  const status = jsonStatus(request, url)
  const ip = request.headers.get("CF-Connecting-IP")
  let inquiry
  let response = result(status)
  if (status === 200) {
    let limitStatus = 503
    if (env.CONTACT_SCRIPT_URL && env.CONTACT_SHARED_SECRET && env.TURNSTILE_SECRET_KEY) {
      const limit = await env.CONTACT_RATE_LIMIT.limit({ key: ip || "unknown" }).catch(() => null)
      if (limit) limitStatus = limit.success ? 200 : 429
    }
    inquiry = await readJson(request).catch(() => null)
    response = limitStatus === 200
      ? await saveContact(inquiry, ip, env)
      : result(limitStatus)
  }
  if (!response.ok) recordEvent(ctx, env, "form_submit_error", inquiry?.id, inquiry?.packageId)
  return response
}

async function saveContact(inquiry, ip, env) {
  const { id, name, email, message, plan, packageId = "", website, elapsed, token } = inquiry ?? {}
  if (
    typeof id !== "string" || !ID_PATTERN.test(id) ||
    typeof name !== "string" || !name.trim() || name.length > 150 ||
    typeof email !== "string" || email.length > 254 || !EMAIL_PATTERN.test(email) ||
    typeof message !== "string" || !message.trim() || message.length > 5000 ||
    typeof plan !== "string" || plan.length > 150 ||
    (packageId !== "" && !isPackageId(packageId)) ||
    typeof token !== "string" || !token || token.length > MAX_TOKEN_LENGTH
  ) return result(400)
  // The hidden "website" field is empty for people. The form never sends
  // when it is filled, so a filled one here was posted by a bot.
  if (website !== "" || typeof elapsed !== "number" || !(elapsed >= MIN_FILL_MS)) return result(400)
  if (!(await passedTurnstile(token, ip, env))) return result(403)

  try {
    const script = new URL(env.CONTACT_SCRIPT_URL)
    if (script.origin !== "https://script.google.com" || !/^\/macros\/s\/[\w-]+\/exec$/.test(script.pathname)) return result(503)
    let response = await fetch(script, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, name, email, message, plan, packageId, secret: env.CONTACT_SHARED_SECRET }),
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
}

// Contrast, measured with calculateContrastRatio from the copied Tokens.tsx.
// Text needs 4.5:1 (3:1 for large text: 24px and up); non text UI (borders,
// focus rings, icons that carry meaning) needs 3:1 (WCAG 2.2, 1.4.3 and
// 1.4.11).
//
// Two groups:
//   1. Pairs the page uses, with where each one is used. These must all pass;
//      the script exits 1 if one does not. If a token needs a fix, add it to
//      src/data/tokenOverrides.ts with the smallest change that passes.
//   2. Pairs the page does not use: the rest of the token matrix (every text
//      token on every background token of its family, and the input and
//      ghost button borders on every light background). Information only, so
//      nobody reaches for a failing pair in a later section. Failures here do
//      not fail the check.
//
// Run: npm run check:contrast.
// node ... check-contrast.mjs --markdown prints the failing pairs of group 2
// as a markdown table, for the changelog.
import { tokenOverrides } from "../src/data/tokenOverrides.ts"
import { theme, calculateContrastRatio, getSemanticTokens } from "../src/design-system/DesignSystem/Tokens.tsx"
import { heroGradientStops } from "../src/styles/heroGradient.ts"
import { serviceTokens } from "../src/data/serviceTokens.ts"

const c = theme.colors
const p = c.brand.primary
const s = c.surfaces.light
const action = getSemanticTokens().action
// tone.focus is a CSS variable; its sage value is focus.default, which
// TokenPrimitives sets to brand.primary[700]. Measured with that hex.
const focusSage = p[700]

// Cards on the page use four tones, three per row of cards: Services
// sage, cream, sky; Recent work cream, sage, sky; Plans cream, sage, blush.
// Every card pair below is measured on all four.
const surfaces = {
  "surfaces.light.sage": s.sage,
  "surfaces.light.cream": s.cream,
  "surfaces.light.sky": s.sky,
  "surfaces.light.blush": s.blush,
}
const lightBackgrounds = {
  "background.default": c.background.default,
  "background.subtle": c.background.subtle,
  "brand.primary[100]": p[100],
  ...surfaces,
}

/** [where, fg name, fg, bg name, bg, kind] kind: text | large | ui */
const pairs = []
const add = (where, fgName, fg, bgName, bg, kind = "text") => pairs.push({ where, fgName, fg, bgName, bg, kind })

// Body and headings
add("Body text, page", "text.primary", c.text.primary, "background.default", c.background.default)
add("Body text, alternate sections", "text.primary", c.text.primary, "background.subtle", c.background.subtle)
add("Headings, page", "text.secondary", c.text.secondary, "background.default", c.background.default)
add("Headings, alternate sections", "text.secondary", c.text.secondary, "background.subtle", c.background.subtle)
add("Headings, tint sections", "text.secondary", c.text.secondary, "brand.primary[100]", p[100])
add("Body text, process and product", "text.primary", c.text.primary, "brand.primary[100]", p[100])
add("Image placeholder label (12px)", "text.onTint", c.text.onTint, "brand.primary[100]", p[100])
for (const [name, bg] of Object.entries(surfaces)) {
  add("Card body text", "text.primary", c.text.primary, name, bg)
  add("Card headings, quotes, prices", "text.secondary", c.text.secondary, name, bg)
}
// Eyebrow, step numbers, links, nav, secondary buttons
add("Eyebrow", "brand.primary[700]", p[700], "background.default", c.background.default)
add("Inline link, page", "brand.primary[700]", p[700], "background.default", c.background.default)
add("Inline link hover, page", "brand.primary[900]", p[900], "background.default", c.background.default)
add("Header nav link", "text.secondary", c.text.secondary, "background.default", c.background.default)
add("Skip link", "brand.primary[700]", p[700], "background.default", c.background.default)
for (const [name, bg] of Object.entries({ "background.default": c.background.default, "brand.primary[100]": p[100], ...surfaces })) {
  add("Secondary button label", "brand.primary[700]", p[700], name, bg)
}
// Recent work: the "View project" cue on its card, and the preview dialog.
for (const [name, bg] of Object.entries({ "surfaces.light.cream": s.cream, "surfaces.light.sage": s.sage, "surfaces.light.sky": s.sky })) {
  add("Recent work card cue", "brand.primary[700]", p[700], name, bg)
  add("Recent work card cue, hover", "brand.primary[900]", p[900], name, bg)
}
add("Preview dialog headings", "text.secondary", c.text.secondary, "background.default", c.background.default)
add("Preview dialog text", "text.primary", c.text.primary, "background.default", c.background.default)
add("Preview dialog check marks", "brand.primary[700]", p[700], "background.default", c.background.default, "ui")
add("Secondary button label, hover", "brand.primary[700]", p[700], "brand.primary[100]", p[100])
add("Secondary button label, pressed", "brand.primary[700]", p[700], "brand.primary[200]", p[200])
// Hero text over the drifting gradient (heroGradient.ts). Each solid stop is
// measured at full strength, the worst case wherever the drift moves it.
const stopName = (hex) => Object.entries({ ...p, "background.subtle": c.background.subtle, "background.default": c.background.default }).find(([, v]) => v.toLowerCase() === hex.toLowerCase())?.[0] ?? hex
for (const stop of heroGradientStops) {
  const bgName = `hero gradient ${/^\d+$/.test(stopName(stop)) ? `primary[${stopName(stop)}]` : stopName(stop)}`
  add("Hero heading", "text.secondary", c.text.secondary, bgName, stop)
  add("Hero lede and note", "text.primary", c.text.primary, bgName, stop)
  add("Hero eyebrow", "brand.primary[700]", p[700], bgName, stop)
  add("Hero secondary button label", "brand.primary[700]", p[700], bgName, stop)
  add("Hero secondary button border", "border.strong", c.border.strong, bgName, stop, "ui")
  add("Hero primary button edge", "action.primary", action.primary, bgName, stop, "ui")
  add("Hero focus ring", "tone.focus (primary[700])", focusSage, bgName, stop, "ui")
}
// Primary button
add("Primary button label", "text.onSemantic", c.text.onSemantic, "action.primary", action.primary)
add("Primary button label, hover", "text.onSemantic", c.text.onSemantic, "action.primaryHover", action.primaryHover)
add("Primary button label, pressed", "text.onSemantic", c.text.onSemantic, "action.primaryPressed", action.primaryPressed)
// Badges (neutral tone: text.primary on background.subtle)
add("Badge text (neutral)", "text.primary", c.text.primary, "background.subtle", c.background.subtle)
// Dark sections
add("Contact and footer text", "text.onDark", c.text.onDark, "background.inverseBrand", c.background.inverseBrand)
add("Contact and footer links", "text.onDark", c.text.onDark, "background.inverseBrand", c.background.inverseBrand)
// Form (on a background.default Surface)
add("Form label", "text.secondary", c.text.secondary, "background.default", c.background.default)
add("Form label (required)", "text.muted", c.text.muted, "background.default", c.background.default)
add("Helper text", "text.muted", c.text.muted, "background.default", c.background.default)
add("Input text", "text.secondary", c.text.secondary, "background.subtle", c.background.subtle)
add("Input placeholder", "text.muted", c.text.muted, "background.subtle", c.background.subtle)
add("Error text", "semantic.error.strong", c.semantic.error.strong, "background.default", c.background.default)
add("Send failed message", "semantic.error.strong", c.semantic.error.strong, "semantic.error.soft", c.semantic.error.soft)
add("Message sent box", "text.secondary", c.text.secondary, "semantic.success.soft", c.semantic.success.soft)
add("Message sent check mark", "semantic.success.strong", c.semantic.success.strong, "semantic.success.soft", c.semantic.success.soft, "ui")
// Testimonial card: this page's own lavender surface (src/data/serviceTokens.ts).
const lavender = serviceTokens.surfaces.lavender
add("Testimonial quote, name and quote mark", "text.secondary", c.text.secondary, "services.surfaces.lavender", lavender)
add("Testimonial project type and counter", "text.primary", c.text.primary, "services.surfaces.lavender", lavender)
add("Testimonial arrow button edge", "border.control", c.border.control, "services.surfaces.lavender", lavender, "ui")
add("Testimonial arrow icon on its fill", "text.primary", c.text.primary, "background.default", c.background.default, "ui")
add("Testimonial arrow, hover edge", "brand.primary[800]", p[800], "services.surfaces.lavender", lavender, "ui")
add("Focus ring on the testimonial card", "tone.focus (primary[700])", focusSage, "services.surfaces.lavender", lavender, "ui")
add("FAQ question", "text.secondary", c.text.secondary, "background.default", c.background.default)
add("FAQ question, hover", "text.secondary", c.text.secondary, "brand.primary[100]", p[100])
add("FAQ question, pressed", "text.secondary", c.text.secondary, "brand.primary[200]", p[200])
add("FAQ answer", "text.primary", c.text.primary, "background.default", c.background.default)

// Non text UI, 3:1
add("Input, select, textarea border", "border.control", c.border.control, "background.subtle", c.background.subtle, "ui")
add("Input border against the card", "border.control", c.border.control, "background.default", c.background.default, "ui")
add("Invalid field edge", "semantic.error.strong", c.semantic.error.strong, "background.subtle", c.background.subtle, "ui")
for (const [name, bg] of Object.entries(lightBackgrounds)) add("Focus ring (sage)", "tone.focus (primary[700])", focusSage, name, bg, "ui")
add("Focus ring on dark", "text.onDark", c.text.onDark, "background.inverseBrand", c.background.inverseBrand, "ui")
for (const [name, bg] of Object.entries({ "background.default": c.background.default, "background.subtle": c.background.subtle, "brand.primary[100]": p[100], ...surfaces })) {
  add("Secondary button border", "border.strong", c.border.strong, name, bg, "ui")
}
for (const [name, bg] of Object.entries(surfaces)) add("Most chosen plan border (flag on)", "border.strong", c.border.strong, name, bg, "ui")
for (const [name, bg] of Object.entries({ "background.default": c.background.default, "background.subtle": c.background.subtle, "brand.primary[100]": p[100] }))
  add("Call to action line link", "brand.primary[700]", p[700], name, bg)
add("Sticky bar button edge", "action.primary", action.primary, "background.default", c.background.default, "ui")
add("Product skill chips", "text.primary", c.text.primary, "background.subtle", c.background.subtle)
add("Radio card label", "text.secondary", c.text.secondary, "background.subtle", c.background.subtle)
add("Radio card label, checked", "text.secondary", c.text.secondary, "brand.primary[100]", p[100])
add("Radio card border", "border.control", c.border.control, "background.subtle", c.background.subtle, "ui")
add("Radio card border against the form", "border.control", c.border.control, "background.default", c.background.default, "ui")
add("Radio card checked edge", "border.strong", c.border.strong, "brand.primary[100]", p[100], "ui")
add("Radio card check icon", "brand.primary[700]", p[700], "brand.primary[100]", p[100], "ui")
add("Radio card helper text", "text.muted", c.text.muted, "background.default", c.background.default)
add("Step number, tint section", "brand.primary[700]", p[700], "brand.primary[100]", p[100])
add("Step line (decorative), tint", "border.strong", c.border.strong, "brand.primary[100]", p[100], "ui")
for (const [name, bg] of Object.entries(surfaces)) add("Check icons", "brand.primary[700]", p[700], name, bg, "ui")
add("FAQ chevron", "text.secondary", c.text.secondary, "background.default", c.background.default, "ui")
add("FAQ chevron, hover", "text.secondary", c.text.secondary, "brand.primary[100]", p[100], "ui")
add("FAQ chevron, pressed", "text.secondary", c.text.secondary, "brand.primary[200]", p[200], "ui")

const min = { text: 4.5, large: 3, ui: 3 }

const pad = (str, n) => String(str).padEnd(n)
const fmt = (ratio) => (ratio === null ? "N/A" : ratio.toFixed(2) + ":1")

// ---- 1. Pairs the page uses ----------------------------------------------
const rows = pairs.map((pair) => {
  const ratio = calculateContrastRatio(pair.fg, pair.bg)
  return { ...pair, ratio, ok: ratio !== null && ratio >= min[pair.kind] }
})
const pageFailed = rows.filter((r) => !r.ok)

// ---- 2. Pairs the page does not use --------------------------------------
const tokenEntry = (path, value) => ({ path, value })
const lightBgs = [
  ...["default", "subtle"].map((k) => tokenEntry(`background.${k}`, c.background[k])),
  ...Object.keys(s).map((k) => tokenEntry(`surfaces.light.${k}`, s[k])),
  tokenEntry("brand.primary[100]", p[100]),
  tokenEntry("brand.primary[200]", p[200]),
  ...Object.keys(c.semantic).map((k) => tokenEntry(`semantic.${k}.soft`, c.semantic[k].soft)),
]
const darkBgs = [
  tokenEntry("background.inverse", c.background.inverse),
  tokenEntry("background.inverseBrand", c.background.inverseBrand),
  tokenEntry("action.primary", action.primary),
  tokenEntry("action.primaryHover", action.primaryHover),
  tokenEntry("action.primaryPressed", action.primaryPressed),
]
const lightText = [
  ...["primary", "secondary", "muted", "onTint"].map((k) => tokenEntry(`text.${k}`, c.text[k])),
  tokenEntry("brand.primary[700]", p[700]),
  ...Object.keys(c.semantic).map((k) => tokenEntry(`semantic.${k}.strong`, c.semantic[k].strong)),
]
const darkText = ["onDark", "onSemantic"].map((k) => tokenEntry(`text.${k}`, c.text[k]))
const controlBorders = [tokenEntry("border.control", c.border.control), tokenEntry("border.strong", c.border.strong)]

// A matrix pair counts as used when the page has the same two tokens. Page
// pair names carry a note in brackets for some foregrounds, such as
// "tone.focus (primary[700])"; those are not text tokens of the matrix.
const used = new Set(rows.map((r) => `${r.fgName}|${r.bgName}`))
const matrix = []
for (const fg of lightText) for (const bg of lightBgs) matrix.push({ fg, bg, kind: "text" })
for (const fg of darkText) for (const bg of darkBgs) matrix.push({ fg, bg, kind: "text" })
for (const fg of controlBorders) for (const bg of lightBgs) matrix.push({ fg, bg, kind: "ui" })
const unused = matrix
  .filter((m) => !used.has(`${m.fg.path}|${m.bg.path}`))
  .map((m) => {
    const ratio = calculateContrastRatio(m.fg.value, m.bg.value)
    return { ...m, ratio, ok: ratio !== null && ratio >= min[m.kind] }
  })
const unusedFailed = unused.filter((r) => !r.ok)

if (process.argv.includes("--markdown")) {
  console.log("| Text token | Value | On (not used on this page) | Value | Ratio |")
  console.log("|---|---|---|---|---|")
  for (const r of unusedFailed)
    console.log(`| \`${r.fg.path}\` | ${r.fg.value} | \`${r.bg.path}\` | ${r.bg.value} | ${fmt(r.ratio)} |`)
  process.exit(0)
}

console.log(`1. Pairs the page uses: ${rows.length}. These must all pass.\n`)
console.log(pad("Where", 38) + pad("Foreground", 28) + pad("Background", 36) + pad("Kind", 6) + "Ratio   Result")
for (const r of rows) console.log(pad(r.where, 38) + pad(r.fgName, 28) + pad(r.bgName, 36) + pad(r.kind, 6) + pad(fmt(r.ratio), 8) + (r.ok ? "pass" : "FAIL"))
const tight = rows.filter((r) => r.ratio !== null && r.ratio < min[r.kind] * 1.05)
console.log(`\n${pageFailed.length} below their minimum. Within 5% of the minimum (watch these if a token changes):`)
for (const r of tight) console.log(`  ${r.where}: ${r.fgName} on ${r.bgName}, ${fmt(r.ratio)} (minimum ${min[r.kind]}:1)`)
const overriddenNow = tokenOverrides.map((o) => o.path)
console.log(`Local token overrides in use: ${overriddenNow.length ? overriddenNow.join(", ") : "none"}.`)

console.log(`\n2. Pairs the page does not use: ${unused.length} of the ${matrix.length} pair token matrix (${lightText.length} light text tokens on ${lightBgs.length} light backgrounds, ${darkText.length} on ${darkBgs.length} dark fills, ${controlBorders.length} control borders on ${lightBgs.length} light backgrounds). Information only.`)
console.log(`   ${unusedFailed.length} below minimum. Avoid these pairs in new sections:`)
for (const r of unusedFailed) console.log(`  ${r.fg.path} on ${r.bg.path}: ${fmt(r.ratio)} (minimum ${min[r.kind]}:1)`)
console.log("   Not measured: text.disabled (disabled controls are exempt), border.default (decorative card edges, not a control border).")

process.exit(pageFailed.length ? 1 : 0)

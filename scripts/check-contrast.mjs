// Contrast, measured with calculateContrastRatio from the copied Tokens.tsx.
// Text needs 4.5:1 (3:1 for large text: 24px and up); non text UI (borders,
// focus rings, icons that carry meaning) needs 3:1 (WCAG 2.2, 1.4.3 and
// 1.4.11).
//
// Two parts:
//   1. The token matrix: every text token on every background token of the
//      same family (light text on light backgrounds and surfaces, light text
//      on dark fills), and the borders used on inputs and ghost buttons on
//      every light background. Each pair shows the value before and after
//      src/data/tokenOverrides.ts.
//   2. Every pair the page actually ships, where it is used.
//
// Run: npm run check:contrast. Exits 1 if any pair is below its minimum.
// node ... check-contrast.mjs --markdown prints the before and after table of
// the pairs the overrides changed, for the changelog.
import { tokenOverrides } from "../src/data/tokenOverrides.ts"
import { theme, calculateContrastRatio, getSemanticTokens } from "../src/design-system/DesignSystem/Tokens.tsx"
import { heroGradientStops } from "../src/styles/heroGradient.ts"

const c = theme.colors
const p = c.brand.primary
const s = c.surfaces.light
const action = getSemanticTokens().action
// tone.focus is a CSS variable; its sage value is focus.default, which
// TokenPrimitives sets to brand.primary[700]. Measured with that hex.
const focusSage = p[700]

// Cards on the page use the sage and cream tones only.
const surfaces = { "surfaces.light.sage": s.sage, "surfaces.light.cream": s.cream }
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
add("Body text, tint sections", "text.onTint", c.text.onTint, "brand.primary[100]", p[100])
add("Image placeholder label (12px)", "text.onTint", c.text.onTint, "brand.primary[100]", p[100])
for (const [name, bg] of Object.entries(surfaces)) {
  add("Card body text", "text.primary", c.text.primary, name, bg)
  add("Card headings, quotes, prices", "text.secondary", c.text.secondary, name, bg)
}
// Eyebrow, step numbers, links, nav, secondary buttons
add("Eyebrow and step number", "brand.primary[700]", p[700], "background.default", c.background.default)
add("Inline link, page", "brand.primary[700]", p[700], "background.default", c.background.default)
add("Inline link hover, page", "brand.primary[900]", p[900], "background.default", c.background.default)
add("Header nav link", "text.secondary", c.text.secondary, "background.default", c.background.default)
add("Skip link", "brand.primary[700]", p[700], "background.default", c.background.default)
for (const [name, bg] of Object.entries({ "background.default": c.background.default, "brand.primary[100]": p[100], ...surfaces })) {
  add("Secondary button label", "brand.primary[700]", p[700], name, bg)
}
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
add("FAQ question and answer", "text.secondary", c.text.secondary, "background.default", c.background.default)

// Non text UI, 3:1
add("Input, select, textarea border", "border.control", c.border.control, "background.subtle", c.background.subtle, "ui")
add("Input border against the card", "border.control", c.border.control, "background.default", c.background.default, "ui")
add("Invalid field edge", "semantic.error.strong", c.semantic.error.strong, "background.subtle", c.background.subtle, "ui")
for (const [name, bg] of Object.entries(lightBackgrounds)) add("Focus ring (sage)", "tone.focus (primary[700])", focusSage, name, bg, "ui")
add("Focus ring on dark", "text.onDark", c.text.onDark, "background.inverseBrand", c.background.inverseBrand, "ui")
for (const [name, bg] of Object.entries({ "background.default": c.background.default, "background.subtle": c.background.subtle, "brand.primary[100]": p[100], ...surfaces })) {
  add("Secondary button border", "border.strong", c.border.strong, name, bg, "ui")
}
for (const [name, bg] of Object.entries(surfaces)) add("Work card \"See the project\" label", "brand.primary[700]", p[700], name, bg)
for (const [name, bg] of Object.entries(surfaces)) add("Work card label, hover", "brand.primary[900]", p[900], name, bg)
add("Work card focus ring", "tone.focus (primary[700])", focusSage, "background.default", c.background.default, "ui")
for (const [name, bg] of Object.entries(surfaces)) add("Most chosen plan border (flag on)", "border.strong", c.border.strong, name, bg, "ui")
for (const [name, bg] of Object.entries({ "background.default": c.background.default, "background.subtle": c.background.subtle, "brand.primary[100]": p[100] }))
  add("Call to action line link", "brand.primary[700]", p[700], name, bg)
add("Sticky bar button edge", "action.primary", action.primary, "background.default", c.background.default, "ui")
add("Product skill tags", "text.secondary", c.text.secondary, "brand.primary[100]", p[100])
add("Radio card label", "text.secondary", c.text.secondary, "background.subtle", c.background.subtle)
add("Radio card label, checked", "text.secondary", c.text.secondary, "brand.primary[100]", p[100])
add("Radio card border", "border.control", c.border.control, "background.subtle", c.background.subtle, "ui")
add("Radio card border against the form", "border.control", c.border.control, "background.default", c.background.default, "ui")
add("Radio card checked edge", "border.strong", c.border.strong, "brand.primary[100]", p[100], "ui")
add("Radio card check icon", "brand.primary[700]", p[700], "brand.primary[100]", p[100], "ui")
add("Radio card helper text", "text.muted", c.text.muted, "background.default", c.background.default)
add("Step connector line (decorative)", "border.strong", c.border.strong, "background.default", c.background.default, "ui")
for (const [name, bg] of Object.entries(surfaces)) add("Star and check icons", "brand.primary[700]", p[700], name, bg, "ui")
add("FAQ chevron", "text.secondary", c.text.secondary, "background.default", c.background.default, "ui")

const min = { text: 4.5, large: 3, ui: 3 }

// ---- 1. Token matrix ------------------------------------------------------
const before = Object.fromEntries(tokenOverrides.map((o) => [o.path, o.from]))
const tokenEntry = (path, value) => ({ path, value, was: before[path] ?? value })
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

const matrix = []
for (const fg of lightText) for (const bg of lightBgs) matrix.push({ fg, bg, kind: "text" })
for (const fg of darkText) for (const bg of darkBgs) matrix.push({ fg, bg, kind: "text" })
for (const fg of controlBorders) for (const bg of lightBgs) matrix.push({ fg, bg, kind: "ui" })
const matrixRows = matrix.map((m) => {
  const now = calculateContrastRatio(m.fg.value, m.bg.value)
  const was = calculateContrastRatio(m.fg.was, m.bg.was)
  return { ...m, now, was, ok: now !== null && now >= min[m.kind], wasOk: was !== null && was >= min[m.kind] }
})
const matrixFailed = matrixRows.filter((r) => !r.ok)
const changed = matrixRows.filter((r) => r.fg.was !== r.fg.value || r.bg.was !== r.bg.value)

if (process.argv.includes("--markdown")) {
  console.log("| Token | Before | After | On | Before | After | Minimum |")
  console.log("|---|---|---|---|---|---|---|")
  for (const r of changed)
    console.log(`| \`${r.fg.path}\` | ${r.fg.was} | ${r.fg.value} | \`${r.bg.path}\` | ${r.was.toFixed(2)}:1${r.wasOk ? "" : " fail"} | ${r.now.toFixed(2)}:1${r.ok ? "" : " fail"} | ${min[r.kind]}:1 |`)
  process.exit(0)
}

console.log(`Token matrix: ${matrixRows.length} pairs (${lightText.length} light text tokens on ${lightBgs.length} light backgrounds, ${darkText.length} on ${darkBgs.length} dark fills, ${controlBorders.length} control borders on ${lightBgs.length} light backgrounds).`)
console.log(`  Before the overrides: ${matrixRows.filter((r) => !r.wasOk).length} below minimum. Now: ${matrixFailed.length}.`)
for (const r of matrixRows.filter((r) => !r.wasOk || !r.ok))
  console.log(`  ${r.fg.path} on ${r.bg.path}: ${r.was.toFixed(2)}:1 before, ${r.now.toFixed(2)}:1 now (${r.ok ? "pass" : "FAIL"})`)
console.log("  Not measured: text.disabled (disabled controls are exempt), border.default (decorative card edges, not a control border).\n")

// ---- 2. Pairs the page ships ---------------------------------------------
let failed = matrixFailed.length
const rows = pairs.map((pair) => {
  const ratio = calculateContrastRatio(pair.fg, pair.bg)
  const ok = ratio !== null && ratio >= min[pair.kind]
  const under45 = ratio !== null && ratio < 4.5
  if (!ok) failed++
  return { ...pair, ratio, ok, under45 }
})

const pad = (str, n) => String(str).padEnd(n)
console.log(pad("Where", 38) + pad("Foreground", 28) + pad("Background", 36) + pad("Kind", 6) + "Ratio   Result")
for (const r of rows) {
  const ratio = r.ratio === null ? "N/A" : r.ratio.toFixed(2) + ":1"
  console.log(pad(r.where, 38) + pad(r.fgName, 28) + pad(r.bgName, 36) + pad(r.kind, 6) + pad(ratio, 8) + (r.ok ? "pass" : "FAIL"))
}
const below = rows.filter((r) => r.under45)
console.log(`\n${rows.length} pairs. ${failed} below their minimum. ${below.length} under 4.5:1 (non text pairs only need 3:1):`)
for (const r of below) console.log(`  ${r.where}: ${r.fgName} on ${r.bgName}, ${r.ratio.toFixed(2)}:1 (${r.kind}, minimum ${min[r.kind]}:1)`)
process.exit(failed ? 1 : 0)

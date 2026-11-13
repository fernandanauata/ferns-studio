// CSS custom properties for :root, built at build time.
//
// allCSSVars comes straight from Tokens.tsx. It has no fonts, typography or
// semantic spacing, so those are added here with the same naming rule
// (full category names, kebab case). No new values: every value is read
// from Tokens.tsx. Tone variables stay out, so the tone is the sage
// fallback built into tone.* on every page.

import { allCSSVars, theme, semanticSpacing } from "../design-system/DesignSystem/Tokens.tsx"
import { assertTokenOverrides } from "../data/tokenOverrides.ts"
import { serviceTokens } from "../data/serviceTokens.ts"

// The :root variables are computed when Tokens.tsx loads. If that happened
// before src/data/tokenOverrides.ts ran, they hold the old values: fail.
assertTokenOverrides((path) => allCSSVars[`--color-${path.replaceAll(".", "-")}`])

function kebab(key: string): string {
  return key.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
}

function flatten(obj: Record<string, unknown>, prefix: string): Record<string, string> {
  const out: Record<string, string> = {}
  for (const [key, value] of Object.entries(obj)) {
    const name = `${prefix}-${kebab(key)}`
    if (typeof value === "string" || typeof value === "number") out[name] = String(value)
    else if (value && typeof value === "object") Object.assign(out, flatten(value as Record<string, unknown>, name))
  }
  return out
}

const typographyVars: Record<string, string> = {}
for (const [role, spec] of Object.entries(theme.typography)) {
  const name = `--typography-${kebab(role)}`
  typographyVars[`${name}-size`] = spec.size
  typographyVars[`${name}-weight`] = String(spec.weight)
  typographyVars[`${name}-line`] = String(spec.line)
  typographyVars[`${name}-font`] = theme.fonts[spec.font as keyof typeof theme.fonts]
}

export const localCSSVars: Record<string, string> = {
  ...flatten(theme.fonts, "--fonts"),
  ...typographyVars,
  ...flatten(semanticSpacing, "--semantic-spacing"),
  // This page's own tokens (src/data/serviceTokens.ts), not Nest Atlas.
  ...flatten(serviceTokens, "--services"),
}

export const rootCSS =
  ":root{" +
  Object.entries({ ...allCSSVars, ...localCSSVars })
    .map(([name, value]) => `${name}:${value};`)
    .join("") +
  "}"

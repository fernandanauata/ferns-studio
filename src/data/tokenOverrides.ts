// Token value fixes that are waiting to land in the design system.
//
// src/design-system/ is a read only copy of ~/Developer/Portfolio-framer, so
// a token cannot be changed there. Instead this module changes the primitive
// value itself, once, before Tokens.tsx is evaluated. Every consumer then
// sees the new value: theme.colors, allCSSVars (the :root variables), the
// atoms' CSS, and the contrast check. No element sets its own colour.
//
// Import it FIRST, before anything that imports Tokens.tsx: index.astro (the
// page) and ContactForm.tsx (the only island, bundled on its own for the
// browser) both do. tokenVars.ts calls assertTokenOverrides() at build time,
// so a wrong import order fails the build instead of shipping old colours.
//
// To retire this file: copy the "to" values into
// tokens/primitives.tokens.json in Portfolio-framer, run its tokens:build,
// sync the copy here (README, "Syncing with the design system"), then delete
// this file and its two imports.

import { primitives } from "../design-system/DesignSystem/TokenPrimitives.ts"

export interface TokenOverride {
  /** Path inside primitives.color, such as "text.muted". */
  path: string
  from: string
  to: string
  why: string
}

// Empty on purpose. Only add an override when a text and background pair the
// page actually uses fails its minimum (npm run check:contrast, first group),
// and change the value by the smallest step that passes. Pairs the page does
// not use are reported for information only and are not a reason to change
// the palette here.
//
// On 2026-11-07 six colours were darkened so they passed on every light
// surface. The page never used a failing pair, so all six went back to the
// design system's values (CHANGELOG.md, "Token overrides back to the design
// system values").
export const tokenOverrides: TokenOverride[] = []

type ColorTree = { [key: string]: string | ColorTree }

function locate(path: string): { parent: ColorTree; key: string } {
  const keys = path.split(".")
  const key = keys.pop() as string
  let parent = primitives.color as unknown as ColorTree
  for (const k of keys) parent = parent[k] as ColorTree
  return { parent, key }
}

for (const override of tokenOverrides) {
  const { parent, key } = locate(override.path)
  // Only replace the value this fix was measured against. If the design
  // system already changed it, leave the new value alone and say so.
  if (parent[key] === override.from) parent[key] = override.to
  else if (parent[key] !== override.to)
    throw new Error(
      `tokenOverrides: ${override.path} is ${String(parent[key])}, not ${override.from}. The design system changed it; check the value and remove this override.`,
    )
}

/** Throws when a consumer was evaluated before the overrides were applied. */
export function assertTokenOverrides(read: (path: string) => string | undefined) {
  for (const override of tokenOverrides) {
    const value = read(override.path)
    if (value !== override.to)
      throw new Error(
        `tokenOverrides: ${override.path} reads ${String(value)}, expected ${override.to}. Import src/data/tokenOverrides.ts before Tokens.tsx.`,
      )
  }
}

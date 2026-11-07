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

export const tokenOverrides: TokenOverride[] = [
  {
    path: "text.muted",
    from: "#6E6E6E",
    to: "#656565",
    why: "3.99:1 on surfaces.light.stone and 4.11:1 on sage; now 4.5:1 or more on every light background and surface.",
  },
  {
    path: "text.onTint",
    from: "#57745B",
    to: "#516C55",
    why: "4.05:1 on stone and 4.17:1 on sage; now 4.5:1 or more on every light background and surface.",
  },
  {
    path: "semantic.error.strong",
    from: "#A94F4F",
    to: "#A14B4B",
    why: "4.19:1 on stone and 4.32:1 on sage; now 4.5:1 or more on every light background and surface.",
  },
  {
    path: "semantic.info.strong",
    from: "#4C6F8F",
    to: "#486987",
    why: "4.13:1 on stone and 4.25:1 on sage; now 4.5:1 or more on every light background and surface.",
  },
  {
    path: "semantic.success.strong",
    from: "#427859",
    to: "#3E7053",
    why: "4.04:1 on stone and 4.16:1 on sage; now 4.5:1 or more on every light background and surface.",
  },
  {
    path: "semantic.warning.strong",
    from: "#896829",
    to: "#7F6126",
    why: "4.03:1 on stone and 4.15:1 on sage; now 4.5:1 or more on every light background and surface.",
  },
]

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

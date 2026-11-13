// Tokens that belong to the Design Services page only. Nest Atlas (the
// copied design system in src/design-system) is not changed by anything
// here, and these values are not token overrides.
//
// surfaces.lavender (Fernanda, 2026-11-12): the testimonial card. The value
// is the same as Nest Atlas brand.accent.subtle today, written out here so
// this page does not follow that token if the portfolio changes it. Nest
// Atlas keeps its accent for personal project pages; this page uses
// lavender as a card surface. If product themes or a lavender surface are
// added to Nest Atlas later, replace this with that token.
//
// Measured on it (npm run check:contrast): text.secondary 11.46:1 and
// text.primary 5.74:1 pass. Do not put text.muted (3.36:1), text.onTint or
// the sage link colour brand.primary[700] (3.89:1) on it as text. Sage
// borders and the focus ring pass the 3:1 needed for controls.

export const serviceTokens = {
  surfaces: {
    lavender: "#D8CEE0",
  },
} as const

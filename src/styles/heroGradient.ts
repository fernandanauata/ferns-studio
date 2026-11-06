// The hero background: gradients.organic.sageCream from Tokens.tsx with its
// two strongest stops calmed. At full strength, primary[400] and
// primary[600] sit behind hero text and fail contrast (text.primary 4.37:1
// and 1.81:1, the eyebrow 2.96:1 and 1.23:1). primary[200] is the darkest
// sage stop where every hero text pair still passes 4.5:1, so both become
// primary[200]. The text colour tokens stay as they are.
//
// This module imports Tokens.tsx only, so npm run check:contrast can import
// it with plain Node and measure the real stops.

import { gradients, theme } from "../design-system/DesignSystem/Tokens.tsx"

const p = theme.colors.brand.primary

const calmerStops: [from: string, to: string][] = [
  [p[400], p[200]],
  [p[600], p[200]],
]

function calm(gradient: string): string {
  return calmerStops.reduce((out, [from, to]) => {
    // Fail loudly if the token changes, instead of shipping an uncalmed stop.
    if (!out.includes(from)) throw new Error(`heroGradient: sageCream no longer has the stop ${from}`)
    return out.split(from).join(to)
  }, gradient)
}

export const heroGradient = calm(gradients.organic.sageCream)

/** Every solid colour in heroGradient, for the contrast check. */
export const heroGradientStops: string[] = [...new Set(heroGradient.match(/#[0-9a-f]{3,8}\b/gi) ?? [])]

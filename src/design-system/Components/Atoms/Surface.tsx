import * as React from "react"
import { theme, semanticSpacing } from "../../DesignSystem/Tokens.tsx"

// A card frame: background, edge, radius and padding from tokens.
//   flat   radius.container, 1px edge, padding semanticSpacing.inset.card.
//          The edge is border.default on page and transparent tones and
//          invisible on filled tones (InfoCard and DetailCard today).
//   raised radius.outer, elevation.card, no edge, padding spacing[10]
//          (SummaryCard today).
// Tones are plain color tokens; gradients stay out of Surface. Surface sets
// the base text color for its tone (text.primary on light, text.onDark on
// inverse); content can override it.

export type SurfaceTone = "page" | "transparent" | "subtle" | "sage" | "cream" | "blush" | "sky" | "stone" | "inverse"

const light = theme.colors.surfaces.light
const FILL: Record<SurfaceTone, string> = {
    page: theme.colors.background.default,
    transparent: "transparent",
    subtle: theme.colors.background.subtle,
    sage: light.sage,
    cream: light.cream,
    blush: light.blush,
    sky: light.sky,
    stone: light.stone,
    inverse: theme.colors.background.inverseBrand,
}

/**
 * Surface: the frame of a card.
 *
 * Do: put a card's content inside; pick the tone from the section it sits
 * in so it stands apart (subtle on a page section, page on a subtle one).
 * Don't: nest raised surfaces, or use it for page sections; it is a card.
 * Don't: put text.muted on sage, cream, blush, sky or stone: below 4.5:1.
 */
export interface SurfaceProps {
    /** Card content. Required. */
    children: React.ReactNode
    /** "flat" (default): bordered card frame. "raised": shadowed card frame. */
    elevation?: "flat" | "raised"
    /** Background color token. Default "page". */
    tone?: SurfaceTone
    /** HTML element. Default "div"; use "article" or "li" when the content calls for it. */
    as?: "div" | "section" | "article" | "li" | "aside"
}

export function Surface(props: SurfaceProps) {
    const { children, elevation = "flat", tone = "page", as = "div" } = props
    const Element = as as React.ElementType
    const edged = elevation === "flat" && (tone === "page" || tone === "transparent")
    return (
        <Element
            className="ds-surface"
            data-elevation={elevation}
            data-tone={tone}
            style={{
                boxSizing: "border-box",
                margin: 0,
                backgroundColor: FILL[tone],
                color: tone === "inverse" ? theme.colors.text.onDark : theme.colors.text.primary,
                borderRadius: elevation === "flat" ? theme.radius.container : theme.radius.outer,
                border: elevation === "flat" ? `${theme.borderWidth.hairline} solid ${edged ? theme.colors.border.default : "transparent"}` : "none",
                boxShadow: elevation === "raised" ? theme.elevation.card : "none",
                padding: elevation === "flat" ? semanticSpacing.inset.card : theme.spacing[10],
            }}
        >
            {children}
        </Element>
    )
}

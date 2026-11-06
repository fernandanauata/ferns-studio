import * as React from "react"
import { theme, semanticSpacing } from "../../DesignSystem/Tokens.tsx"

// A short label above a heading, led by a short rule: typography.eyebrow,
// letterSpacing.eyebrowWide, uppercase through CSS (the source text stays
// in sentence case), brand.primary[700] for text and rule on every page.
// No eyebrow is purple today, so it does not follow the page tone.
//
// The rule is a top border on an aria-hidden span, so it stays visible in
// forced colors mode and says nothing to assistive technology.

/**
 * Eyebrow: names the section or page type above a heading, such as
 * "Case study" or "About me".
 *
 * Do: one to three words, sentence case in the source.
 * Don't: use it as the heading; the heading comes right after it.
 */
export interface EyebrowProps {
    /** The label. Required. */
    children: React.ReactNode
    /** HTML element. Default "p". */
    as?: "p" | "span" | "div"
}

export function Eyebrow(props: EyebrowProps) {
    const { children, as = "p" } = props
    const Element = as as React.ElementType
    const color = theme.colors.brand.primary[700]
    return (
        <Element
            className="ds-eyebrow"
            style={{
                display: "flex",
                alignItems: "center",
                gap: semanticSpacing.inline.sm,
                margin: 0,
                fontFamily: theme.fonts.body,
                fontSize: theme.typography.eyebrow.size,
                fontWeight: theme.typography.eyebrow.weight,
                lineHeight: theme.typography.eyebrow.line,
                letterSpacing: theme.letterSpacing.eyebrowWide,
                textTransform: "uppercase",
                color,
            }}
        >
            <span
                className="ds-eyebrow__rule"
                aria-hidden="true"
                style={{ flex: "none", width: theme.size.eyebrowRule, borderTop: `${theme.borderWidth.hairline} solid ${color}` }}
            />
            <span>{children}</span>
        </Element>
    )
}

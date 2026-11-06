import * as React from "react"
import { theme } from "../../DesignSystem/Tokens.tsx"

// Text in one of the typography roles. variant picks the role (size,
// weight, line height, font) from theme.typography; as picks the HTML
// element, so heading level is independent of the visual role. Color is
// limited to the text tokens; omit it to inherit. No margin or layout
// props: margins are reset to 0 and spacing belongs to the parent.
//
// h1 to h4 sizes use cqw inside clamp(). cqw is 1% of the nearest
// ancestor with container-type set; with none, CSS falls back to the small
// viewport width (svw). Text never sets container-type itself.

export type TextVariant = keyof typeof theme.typography
export type TextColor = "primary" | "secondary" | "muted" | "onDark" | "disabled"
type TextElement = "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div" | "strong" | "em" | "small" | "figcaption" | "blockquote" | "dt" | "dd" | "li"

// Default element per role, when as is not given.
const DEFAULT_ELEMENT: Partial<Record<TextVariant, TextElement>> = {
    h1: "h1",
    h2: "h2",
    h3: "h3",
    h4: "h4",
    subheading: "p",
    sub: "p",
    bodyS: "p",
    bodyXS: "p",
    emphasis: "p",
    emphasisLarge: "p",
    stat: "p",
}

/**
 * Text: any text in a typography role.
 *
 * Do: pick the variant for how it looks and as for what it is: a section
 * title that looks like h3 but is the page's second level is
 * variant="h3" as="h2".
 * Don't: skip heading levels with as to get a size; use variant for size.
 * Don't: add margins here; space it from its parent.
 */
export interface TextProps {
    /** The text. Required. */
    children: React.ReactNode
    /** Typography role from theme.typography, such as "h2", "sub" or "bodyS". Default "sub". */
    variant?: TextVariant
    /** HTML element. Default: h1 to h4 for the heading roles, p for body roles, span for the rest. */
    as?: TextElement
    /** A text color token. Omit to inherit from the parent. */
    color?: TextColor
    /** Id, for aria-labelledby or links to a heading. */
    id?: string
}

export function Text(props: TextProps) {
    const { children, variant = "sub", as, color, id } = props
    const role = theme.typography[variant]
    const Element = (as ?? DEFAULT_ELEMENT[variant] ?? "span") as React.ElementType
    return (
        <Element
            id={id}
            className="ds-text"
            data-variant={variant}
            style={{
                margin: 0,
                fontFamily: theme.fonts[role.font as keyof typeof theme.fonts],
                fontSize: role.size,
                fontWeight: role.weight,
                lineHeight: role.line,
                color: color ? theme.colors.text[color] : undefined,
            }}
        >
            {children}
        </Element>
    )
}

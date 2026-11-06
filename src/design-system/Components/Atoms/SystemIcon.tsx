import * as React from "react"
import { theme, iconSizes, iconStroke, px } from "../../DesignSystem/Tokens.tsx"

// Sizes and labels an icon. The icon itself comes in as children: one SVG
// element from a published icon library (lucide-react today), passed by the
// caller. No atom imports an icon package, and no icon paths are ever drawn
// here. CSS on the child svg sets its size and stroke, so any SVG icon works.
//
// The box is iconSizes[size] square. iconBoundingBoxInset is not applied:
// lucide glyphs already sit inside that inset on their own grid.
//
// Decorative by default (aria-hidden). With a label it becomes an image
// with that name. Disabled icons fade with effects.opacity.disabled, never
// with a color change.
//
// The CSS goes to the document head once on the client. A control that can
// render an icon on the server includes systemIconCSS in its own style block.

const ICON_CLASS = "ds-icon"

export const systemIconCSS = `
.${ICON_CLASS} {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    color: inherit;
    line-height: 0;
}
.${ICON_CLASS}[data-size="sm"] { width: ${px(iconSizes.sm)}; height: ${px(iconSizes.sm)}; }
.${ICON_CLASS}[data-size="md"] { width: ${px(iconSizes.md)}; height: ${px(iconSizes.md)}; }
.${ICON_CLASS}[data-size="lg"] { width: ${px(iconSizes.lg)}; height: ${px(iconSizes.lg)}; }
.${ICON_CLASS} > svg {
    display: block;
    width: 100%;
    height: 100%;
    stroke-width: ${iconStroke.default};
}
.${ICON_CLASS}[data-disabled="true"] { opacity: ${theme.effects.opacity.disabled}; }
`

/**
 * SystemIcon: one icon at a system size.
 *
 * Do: pass one SVG element from lucide-react, such as <ArrowRight />.
 * Do: give it a label when the icon is the only thing that carries meaning
 * and it is not inside a labelled control.
 * Don't: draw icon paths; if an icon is missing from the library, ask.
 * Don't: label icons inside a Button or IconButton; the control has the name.
 */
export interface SystemIconProps {
    /** One SVG element, such as a lucide-react icon. Required. */
    children: React.ReactElement
    /** "sm" 16px, "md" 20px (default), "lg" 24px, from iconSizes. */
    size?: "sm" | "md" | "lg"
    /** Makes the icon meaningful: role img with this name. Omit for decorative icons. */
    label?: string
    /** Fades the icon with effects.opacity.disabled. */
    disabled?: boolean
}

const STYLE_ID = "ds-icon-css"

export function SystemIcon(props: SystemIconProps) {
    const { children, size = "md", label, disabled = false } = props
    React.useInsertionEffect(() => {
        if (document.getElementById(STYLE_ID)) return
        const style = document.createElement("style")
        style.id = STYLE_ID
        style.textContent = systemIconCSS
        document.head.appendChild(style)
    }, [])
    const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true as const }
    return (
        <span className={ICON_CLASS} data-size={size} data-disabled={disabled ? "true" : undefined} {...a11y}>
            {React.Children.only(children)}
        </span>
    )
}

import * as React from "react"
import { theme, transitionOf } from "../../DesignSystem/Tokens.tsx"
import { SystemIcon, systemIconCSS } from "./SystemIcon.tsx"

// A round button with only an icon, such as a carousel arrow. Native
// <button>. label is required: it is the accessible name, because the icon
// says nothing to assistive technology. Size is size.touchTarget (44px) for
// both the look and the hit area. Two variants:
//   overMedia (default) over photos and video: fill colors.overlay.control,
//            edge colors.border.onMedia, icon text.secondary, focus ring
//            inside the button (outline.focusOffsetInset), on the fill.
//   onPage   on a page background, below content: fill background.default,
//            edge colors.border.control, icon text.primary; hover fill
//            primary[100] and edge primary[800]; focus ring outside
//            (outline.focusOffset).
//
// Disabled fades only the icon (effects.opacity.disabled); the fill keeps
// its color, so color and opacity are never combined.

const CLASS = "ds-icon-button"
const s = `.${CLASS}`
const live = `${s}:not(:disabled)`

const css = `
${s} {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    flex: none;
    width: ${theme.size.touchTarget};
    height: ${theme.size.touchTarget};
    margin: 0;
    padding: 0;
    border: ${theme.borderWidth.hairline} solid ${theme.colors.border.onMedia};
    border-radius: ${theme.radius.full};
    background-color: ${theme.colors.overlay.control};
    color: ${theme.colors.text.secondary};
    cursor: pointer;
    color-scheme: light;
    -webkit-appearance: none;
    appearance: none;
    transition: ${transitionOf(["box-shadow", "transform", "background-color", "border-color"])};
}
${live}:hover, ${s}[data-force-state="hover"] { box-shadow: ${theme.elevation.card}; }
${live}:active, ${s}[data-force-state="pressed"] { transform: scale(${theme.effects.scale.pressed}); }
${s}[data-variant="onPage"] {
    border-color: ${theme.colors.border.control};
    background-color: ${theme.colors.background.default};
    color: ${theme.colors.text.primary};
}
${live}[data-variant="onPage"]:hover, ${s}[data-variant="onPage"][data-force-state="hover"] {
    background-color: ${theme.colors.brand.primary[100]};
    border-color: ${theme.colors.brand.primary[800]};
    box-shadow: none;
}
${s}:focus { outline: none; }
${s}:focus-visible, ${s}[data-force-state="focus"] {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffsetInset};
}
${s}[data-variant="onPage"]:focus-visible, ${s}[data-variant="onPage"][data-force-state="focus"] {
    outline-offset: ${theme.outline.focusOffset};
}
${s}:disabled { cursor: not-allowed; }
@media (prefers-reduced-motion: reduce) {
    ${s} { transition: none; }
    ${live}:active, ${s}[data-force-state="pressed"] { transform: none; }
}
`

/**
 * IconButton: an icon only action, such as Next slide: over media, or on
 * the page below content (variant onPage).
 *
 * Do: write the label as the action: "Next slide", "Previous testimonial".
 * Don't: use it where a text label fits; use Button.
 * Do: use variant onPage when the button sits on a page background, not on
 * a photo.
 */
export interface IconButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type" | "onClick" | "disabled" | "children" | "style" | "className" | "aria-label"> {
    /** One SVG element from lucide-react, such as <ChevronRight />. Required. Decorative. */
    children: React.ReactElement
    /** The accessible name, as an action: "Next slide". Required; becomes aria-label. */
    label: string
    /** Called on click, Enter and Space. */
    onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
    /** Native disabled. The icon fades; the fill stays. */
    disabled?: boolean
    /** Native button type. Default "button". */
    type?: "button" | "submit" | "reset"
    /** "overMedia" (default) over photos and video; "onPage" on a page background. */
    variant?: "overMedia" | "onPage"
}

export function IconButton(props: IconButtonProps) {
    const { children, label, onClick, disabled = false, type = "button", variant = "overMedia", ...rest } = props
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css + systemIconCSS }} />
            <button {...rest} type={type} className={CLASS} data-variant={variant} aria-label={label} disabled={disabled} onClick={onClick}>
                <SystemIcon size="md" disabled={disabled}>
                    {children}
                </SystemIcon>
            </button>
        </>
    )
}

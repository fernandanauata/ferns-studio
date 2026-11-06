import * as React from "react"
import { theme, getSemanticTokens, getOnFillText, breakpoints, below, transitionOf } from "../../DesignSystem/Tokens.tsx"
import { Spinner, spinnerCSS } from "./Spinner.tsx"
import { SystemIcon, systemIconCSS } from "./SystemIcon.tsx"

// The one button. Native <button> for actions; with href it renders an <a>
// with the same look, for links that should read as buttons. Two variants,
// one size, an optional trailing icon.
//
// Styles live in a <style> block next to the element, because hover, press
// and focus need CSS selectors. Every value comes from tokens. fullWidth
// "mobile" uses a plain media query built from breakpoints.phone.
//
// data-force-state="hover" | "focus" | "pressed" renders a state without
// interaction, for the preview page and screenshots. It passes through like
// any data attribute.

const BUTTON_CLASS = "ds-button"

const semanticTokens = getSemanticTokens()
const b = `.${BUTTON_CLASS}`
// Interaction states apply only to a button that can act.
const live = `${b}:not(:disabled):not([aria-busy="true"])`

const css = `
${b} {
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-width: ${theme.size.button.minWidth};
    margin: 0;
    padding: ${theme.spacing[3]} ${theme.spacing[8]};
    border: ${theme.borderWidth.hairline} solid transparent;
    border-radius: ${theme.radius.control};
    font-family: ${theme.fonts.display};
    font-size: ${theme.typography.button.size};
    font-weight: ${theme.typography.button.weight};
    line-height: ${theme.typography.button.line};
    white-space: nowrap;
    text-decoration: none;
    cursor: pointer;
    color-scheme: light;
    -webkit-appearance: none;
    appearance: none;
    transition: ${transitionOf(["color", "background-color", "border-color", "box-shadow", "transform"])};
}
${b}[data-variant="primary"], ${b}[data-variant="primary"]:visited {
    background-color: ${semanticTokens.action.primary};
    color: ${getOnFillText()};
}
${b}[data-variant="secondary"], ${b}[data-variant="secondary"]:visited {
    background-color: transparent;
    color: ${theme.colors.brand.primary[700]};
    border-color: ${theme.colors.border.strong};
}
${live}:hover, ${b}[data-force-state="hover"] {
    box-shadow: ${theme.elevation.card};
}
${live}[data-variant="primary"]:hover, ${b}[data-variant="primary"][data-force-state="hover"] {
    background-color: ${semanticTokens.action.primaryHover};
}
${live}[data-variant="secondary"]:hover, ${b}[data-variant="secondary"][data-force-state="hover"] {
    background-color: ${theme.colors.brand.primary[100]};
    border-color: ${theme.colors.brand.primary[700]};
}
${live}:active, ${b}[data-force-state="pressed"] {
    transform: scale(${theme.effects.scale.pressed});
}
${live}[data-variant="primary"]:active, ${b}[data-variant="primary"][data-force-state="pressed"] {
    background-color: ${semanticTokens.action.primaryPressed};
}
${live}[data-variant="secondary"]:active, ${b}[data-variant="secondary"][data-force-state="pressed"] {
    background-color: ${theme.colors.brand.primary[200]};
}
${b}:focus { outline: none; }
${b}:focus-visible, ${b}[data-force-state="focus"] {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffset};
}
${b}[data-on-dark="true"]:focus-visible, ${b}[data-on-dark="true"][data-force-state="focus"] {
    outline: ${theme.outline.focusRingOnDark};
}
${b}:disabled {
    background-color: ${semanticTokens.action.disabled};
    color: ${theme.colors.text.disabled};
    border-color: transparent;
    box-shadow: none;
    cursor: not-allowed;
}
${b}[aria-busy="true"] { cursor: progress; }
${b} .${BUTTON_CLASS}__content {
    display: inline-flex;
    align-items: center;
    gap: ${theme.spacing[2]};
}
${b}[aria-busy="true"] .${BUTTON_CLASS}__content { opacity: 0; }
${b} .${BUTTON_CLASS}__spinner {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
}
${b}[data-full-width="always"] { width: 100%; }
@media ${below(breakpoints.phone)} {
    ${b} { min-height: ${theme.size.touchTarget}; }
    ${b}[data-full-width="mobile"] { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
    ${b} { transition: none; }
    ${live}:active, ${b}[data-force-state="pressed"] { transform: none; }
}
`

/**
 * Button: starts an action on this page, such as sending a form. With href,
 * it is a link that looks like a button, such as "Get in touch".
 *
 * Use Link instead for links inside text and in navigation.
 * Do: name the outcome with a verb, such as "Send message".
 * Don't: use two primary buttons side by side; pair primary with secondary.
 * Stacking two buttons on narrow screens is the parent's job: give the
 * parent a column layout below breakpoints.phone with
 * semanticSpacing.stack.default between them.
 */
export interface ButtonProps extends Omit<React.HTMLAttributes<HTMLElement>, "onClick" | "children" | "style" | "className"> {
    /** The label. Plain text, sentence case, starting with a verb. Required. It is the accessible name. */
    children: React.ReactNode
    /** "primary" (default) for the main action, "secondary" for the others. */
    variant?: "primary" | "secondary"
    /** Native button type. Default "button", so it never submits a form by accident. Not allowed with href. */
    type?: "button" | "submit" | "reset"
    /** Called on click, Enter and Space. Not called while disabled or loading. */
    onClick?: (event: React.MouseEvent<HTMLElement>) => void
    /** Native disabled: not focusable, not clickable. Not allowed with href. */
    disabled?: boolean
    /** Spinner over the label, aria-busy set, width kept. Not allowed with href. */
    loading?: boolean
    /**
     * "mobile" (default): fills its container below breakpoints.phone (480).
     * "always": always fills. "never": always fits its label.
     */
    fullWidth?: "never" | "mobile" | "always"
    /** Set when the button sits on a dark surface: the focus ring turns white (outline.focusRingOnDark). */
    isOnDark?: boolean
    /** Renders an <a> to this address with the same look. Use for navigation, never for actions. */
    href?: string
    /** With href: opens in a new tab and tells assistive technology so. */
    openInNewTab?: boolean
    /** Optional trailing icon: one SVG element from lucide-react, such as <ArrowRight />. Decorative. */
    icon?: React.ReactElement
}

type Shared = Omit<ButtonProps, "href" | "openInNewTab" | "loading" | "disabled" | "type">
/** A native button: an action on this page. */
export type ButtonAsAction = Shared & { href?: undefined; openInNewTab?: undefined; loading?: boolean; disabled?: boolean; type?: "button" | "submit" | "reset" }
/** An anchor with button styling. loading, disabled and type are not allowed with href. */
export type ButtonAsLink = Shared & { href: string; openInNewTab?: boolean; loading?: never; disabled?: never; type?: never }

const NEW_TAB_HINT = "Opens in a new tab"

export function Button(props: ButtonAsAction | ButtonAsLink) {
    const { children, variant = "primary", type = "button", onClick, disabled = false, loading = false, fullWidth = "mobile", isOnDark = false, href, openInNewTab = false, icon, ...rest } = props as ButtonProps
    const hintId = React.useId()

    const content = (
        <span className={`${BUTTON_CLASS}__content`}>
            <span>{children}</span>
            {icon ? <SystemIcon size="md">{icon}</SystemIcon> : null}
        </span>
    )
    const shared = {
        ...rest,
        className: BUTTON_CLASS,
        "data-variant": variant,
        "data-full-width": fullWidth,
        "data-on-dark": isOnDark ? "true" : undefined,
    }
    // dangerouslySetInnerHTML: React escapes quotes in style text on the
    // server, which breaks attribute selectors and font names.
    const style = <style dangerouslySetInnerHTML={{ __html: css + spinnerCSS + systemIconCSS }} />

    if (href !== undefined) {
        return (
            <>
                {style}
                <a
                    {...shared}
                    href={href}
                    target={openInNewTab ? "_blank" : undefined}
                    rel={openInNewTab ? "noopener noreferrer" : undefined}
                    aria-describedby={openInNewTab ? hintId : undefined}
                    onClick={onClick}
                >
                    {content}
                </a>
                {openInNewTab ? (
                    <span id={hintId} hidden>
                        {NEW_TAB_HINT}
                    </span>
                ) : null}
            </>
        )
    }

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        if (loading) {
            event.preventDefault()
            return
        }
        onClick?.(event)
    }

    return (
        <>
            {style}
            <button {...shared} type={type} disabled={disabled} aria-busy={loading ? true : undefined} onClick={handleClick}>
                {content}
                {loading ? (
                    <span className={`${BUTTON_CLASS}__spinner`}>
                        <Spinner track={variant === "primary" ? "fill" : "surface"} />
                    </span>
                ) : null}
            </button>
        </>
    )
}

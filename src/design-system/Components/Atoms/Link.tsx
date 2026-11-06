import * as React from "react"
import { theme, transitionOf } from "../../DesignSystem/Tokens.tsx"

// Text links. Native <a>. Two variants:
//   inline  inside running text. Always underlined, so it never relies on
//           color alone. Rest brand.primary[700] with a 1px underline;
//           hover brand.primary[900] with a 2px underline. 900, not 800:
//           700 against 800 is 1.36:1, too close to read as a change.
//           primary[700], not primary[600]: 600 is 4.39:1 on
//           background.subtle and fails 4.5:1.
//   nav     in navigation lists. text.secondary at rest; hover adds a 1px
//           brand.primary[700] underline; the current page (current prop,
//           aria-current="page") keeps the underline and turns primary[700].
//
// Underlines are text-decoration, which forced colors mode keeps.
// openInNewTab sets target and rel and tells assistive technology through
// a hidden description, so the visible text stays as written.
// Links that should look like buttons use Button with href.

const CLASS = "ds-link"
const l = `.${CLASS}`

const css = `
${l} {
    font: inherit;
    text-decoration-line: underline;
    text-decoration-thickness: ${theme.borderWidth.hairline};
    text-underline-offset: ${theme.textDecoration.offset};
    text-decoration-color: currentColor;
    border-radius: ${theme.radius.small};
    transition: ${transitionOf(["color", "text-decoration-color", "text-decoration-thickness"])};
}
${l}[data-variant="inline"], ${l}[data-variant="inline"]:visited { color: ${theme.colors.brand.primary[700]}; }
${l}[data-variant="inline"]:hover, ${l}[data-variant="inline"][data-force-state="hover"] {
    color: ${theme.colors.brand.primary[900]};
    text-decoration-thickness: ${theme.borderWidth.strong};
}
${l}[data-variant="nav"], ${l}[data-variant="nav"]:visited {
    color: ${theme.colors.text.secondary};
    text-decoration-line: none;
}
${l}[data-variant="nav"]:hover, ${l}[data-variant="nav"][data-force-state="hover"] {
    text-decoration-line: underline;
    text-decoration-color: ${theme.colors.brand.primary[700]};
}
${l}[data-variant="nav"][aria-current="page"] {
    color: ${theme.colors.brand.primary[700]};
    text-decoration-line: underline;
}
${l}:focus { outline: none; }
${l}:focus-visible, ${l}[data-force-state="focus"] {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffset};
}
@media (prefers-reduced-motion: reduce) {
    ${l} { transition: none; }
}
`

/**
 * Link: goes to another page or address.
 *
 * Do: write text that says where it goes: "Read the ProtoPie case study".
 * Don't: use "click here" or a bare "read more".
 * Don't: use it for actions on this page; use Button. For a link that
 * should look like a button, use Button with href.
 */
export interface LinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "target" | "rel" | "children" | "style" | "className"> {
    /** Link text. Required; it is the accessible name. */
    children: React.ReactNode
    /** Destination. Relative paths for this site, such as "/work". Required. */
    href: string
    /** "inline" (default) inside text, "nav" in navigation lists. */
    variant?: "inline" | "nav"
    /** nav only: marks the current page with aria-current="page". */
    current?: boolean
    /** Opens in a new tab and tells assistive technology so. */
    openInNewTab?: boolean
}

const NEW_TAB_HINT = "Opens in a new tab"

export function Link(props: LinkProps) {
    const { children, href, variant = "inline", current = false, openInNewTab = false, ...rest } = props
    const hintId = React.useId()
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <a
                {...rest}
                href={href}
                className={CLASS}
                data-variant={variant}
                aria-current={current ? "page" : undefined}
                target={openInNewTab ? "_blank" : undefined}
                rel={openInNewTab ? "noopener noreferrer" : undefined}
                aria-describedby={openInNewTab ? hintId : undefined}
            >
                {children}
            </a>
            {openInNewTab ? (
                <span id={hintId} hidden>
                    {NEW_TAB_HINT}
                </span>
            ) : null}
        </>
    )
}

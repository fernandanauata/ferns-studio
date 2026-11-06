import * as React from "react"
import { theme } from "../../DesignSystem/Tokens.tsx"
import { SystemIcon, systemIconCSS } from "./SystemIcon.tsx"

// The error message under a field: what went wrong and how to fix it, in
// semantic.error.strong with an icon, so it never relies on color alone.
// The input points to it with aria-describedby and sets aria-invalid.
//
// announce (default false) adds role="alert", so screen readers speak the
// message as soon as it appears. The parent decides: set it when the error
// appears after the person acts, such as on submit or on leaving the field.
// Leave it off for errors present when the page loads, and when several
// errors appear at once (only the first should announce), because alerts
// interrupt each other.

const CLASS = "ds-error"

const css = `
.${CLASS} {
    display: flex;
    align-items: flex-start;
    gap: ${theme.spacing[1]};
    margin: 0;
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.bodyS.size};
    font-weight: ${theme.typography.bodyS.weight};
    line-height: ${theme.typography.bodyS.line};
    color: ${theme.colors.semantic.error.strong};
}
`

/**
 * ErrorText: says what went wrong with a field and how to fix it.
 *
 * Do: "Enter an email address, like name@example.com".
 * Don't: "Invalid input", or blame the person.
 */
export interface ErrorTextProps extends Omit<React.HTMLAttributes<HTMLParagraphElement>, "style" | "className" | "children" | "role"> {
    /** The message. Required. */
    children: React.ReactNode
    /** The id the input's aria-describedby points to. */
    id?: string
    /** role="alert": speak it as soon as it appears. Default false; see the notes above. */
    announce?: boolean
    /** Error icon: one SVG element from lucide-react, such as <CircleAlert />. Decorative. */
    icon?: React.ReactElement
}

export function ErrorText(props: ErrorTextProps) {
    const { children, id, announce = false, icon, ...rest } = props
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css + systemIconCSS }} />
            <p {...rest} id={id} className={CLASS} role={announce ? "alert" : undefined}>
                {icon ? <SystemIcon size="sm">{icon}</SystemIcon> : null}
                <span>{children}</span>
            </p>
        </>
    )
}

import * as React from "react"
import { theme } from "../../DesignSystem/Tokens.tsx"

// Instructions under a field: what to enter and in what format. The input
// points to it with aria-describedby, so it is read after the label.
// FormField wires the ids.

const CLASS = "ds-helper"

const css = `
.${CLASS} {
    margin: 0;
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.bodyS.size};
    font-weight: ${theme.typography.bodyS.weight};
    line-height: ${theme.typography.bodyS.line};
    color: ${theme.colors.text.muted};
}
.${CLASS}[data-disabled="true"] { color: ${theme.colors.text.disabled}; }
`

/**
 * HelperText: one line of guidance under a field.
 *
 * Do: say what to enter before the person types: "We only use it to reply to you."
 * Don't: repeat the label, or put error messages here; use ErrorText.
 */
export interface HelperTextProps extends Omit<React.HTMLAttributes<HTMLParagraphElement>, "style" | "className" | "children"> {
    /** The guidance. Required. */
    children: React.ReactNode
    /** The id the input's aria-describedby points to. */
    id?: string
    /** Matches a disabled field: text.disabled. */
    disabled?: boolean
}

export function HelperText(props: HelperTextProps) {
    const { children, id, disabled = false, ...rest } = props
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <p {...rest} id={id} className={CLASS} data-disabled={disabled ? "true" : undefined}>
                {children}
            </p>
        </>
    )
}

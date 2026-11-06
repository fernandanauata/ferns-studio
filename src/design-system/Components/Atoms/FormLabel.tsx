import * as React from "react"
import { theme } from "../../DesignSystem/Tokens.tsx"

// The visible label of a form field. Native <label> tied to its input by
// htmlFor, so clicking it focuses the input and it names the input for
// assistive technology. Required fields show "(required)" in text.muted
// after the label text. That text is aria-hidden: the input's native
// required state tells assistive technology, so it is not said twice. FormField wires it up; use it alone only when
// building a field by hand.

const CLASS = "ds-label"

const css = `
.${CLASS} {
    display: inline-block;
    margin: 0;
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.bodyS.size};
    font-weight: ${theme.typography.bodyS.weight};
    line-height: ${theme.typography.bodyS.line};
    color: ${theme.colors.text.secondary};
}
.${CLASS}__required { color: ${theme.colors.text.muted}; }
`

/**
 * FormLabel: names one input.
 *
 * Do: write the label as the thing asked for: "Email", "Message".
 * Don't: use a placeholder instead of a label, or end the label with a colon.
 */
export interface FormLabelProps {
    /** Label text. Required; it becomes the input's accessible name. */
    children: React.ReactNode
    /** The id of the input it names. Required. */
    htmlFor: string
    /** Shows "(required)" after the label text, hidden from assistive technology. Pair with required on the input, which announces it. */
    required?: boolean
}

export function FormLabel(props: FormLabelProps) {
    const { children, htmlFor, required = false } = props
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <label htmlFor={htmlFor} className={CLASS}>
                {children}
                {required ? (
                    <span className={`${CLASS}__required`} aria-hidden="true">
                        {" "}
                        (required)
                    </span>
                ) : null}
            </label>
        </>
    )
}

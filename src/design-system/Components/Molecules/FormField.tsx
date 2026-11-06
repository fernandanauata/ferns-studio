import * as React from "react"
import { CircleAlert } from "lucide-react"
import { theme } from "../../DesignSystem/Tokens.tsx"
import { FormLabel } from "../Atoms/FormLabel.tsx"
import { TextInput, type TextInputProps } from "../Atoms/TextInput.tsx"
import { HelperText } from "../Atoms/HelperText.tsx"
import { ErrorText } from "../Atoms/ErrorText.tsx"

// A labelled text field with optional helper and error text. It generates
// the ids and wires htmlFor, aria-describedby, aria-invalid and required,
// so a consumer cannot get them wrong.
//
// Helper and error both stay visible: the helper first, the error below it
// with its icon. aria-describedby lists them in the same order. An error
// adds lines under the field, so content below moves down; the input itself
// never moves or resizes (the error edge is drawn inside the border).
//
// Forms that show these errors set noValidate on the <form>, so the browser
// does not add its own error bubbles: one error UI.

const CLASS = "ds-field"

const css = `
.${CLASS} {
    display: grid;
    gap: ${theme.spacing[2]};
    min-width: 0;
}
`

/**
 * FormField: the one way to ask for a line of text in a form.
 *
 * Do: give every field a label; add helper text when the format is not
 * obvious; write errors that say how to fix the value.
 * Don't: put instructions in the placeholder.
 */
export interface FormFieldProps extends Omit<TextInputProps, "id" | "invalid" | "aria-describedby" | "aria-invalid"> {
    /** The label. Required. */
    label: string
    /** Guidance under the field, read after the label. */
    helper?: React.ReactNode
    /** Error message: what went wrong and how to fix it. When set, the field is invalid and the message shows under the helper. */
    error?: React.ReactNode
    /** Speak the error as soon as it appears (ErrorText announce). Set it for errors that appear after the person acts. */
    announceError?: boolean
    /** Use this id for the input instead of a generated one. */
    id?: string
}

export function FormField(props: FormFieldProps) {
    const { label, helper, error, announceError = false, id, required = false, disabled = false, ...inputProps } = props
    const generated = React.useId()
    const inputId = id ?? `${generated}-input`
    const helperId = `${generated}-helper`
    const errorId = `${generated}-error`
    const hasError = error !== undefined && error !== null && error !== false && error !== ""
    const describedBy = [helper ? helperId : null, hasError ? errorId : null].filter(Boolean).join(" ") || undefined
    return (
        <div className={CLASS}>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <FormLabel htmlFor={inputId} required={required}>
                {label}
            </FormLabel>
            <TextInput {...inputProps} id={inputId} required={required} disabled={disabled} invalid={hasError} aria-describedby={describedBy} />
            {helper ? (
                <HelperText id={helperId} disabled={disabled}>
                    {helper}
                </HelperText>
            ) : null}
            {hasError ? (
                <ErrorText id={errorId} announce={announceError} icon={<CircleAlert />}>
                    {error}
                </ErrorText>
            ) : null}
        </div>
    )
}

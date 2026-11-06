import * as React from "react"
import { CircleAlert } from "lucide-react"
import { theme, transitionOf } from "../design-system/DesignSystem/Tokens.tsx"
import { FormLabel } from "../design-system/Components/Atoms/FormLabel.tsx"
import { HelperText } from "../design-system/Components/Atoms/HelperText.tsx"
import { ErrorText } from "../design-system/Components/Atoms/ErrorText.tsx"

// Local multi line field, not part of the design system yet (candidate to
// add; docs/deferred-atoms.json lists Textarea with this trigger). Matches
// TextInput: border.control, radius.control, padding, typography.sub, fill
// and text set inline with colorScheme "light" so a dark OS cannot change
// the fill, scrollbars or the resize handle, the same hover, focus ring and
// 2px invalid edge. Resizes vertically only.
//
// TextareaField wires FormLabel, HelperText and ErrorText like FormField.

const CLASS = "ln-textarea"
const t = `.${CLASS}`

const css = `
${t} {
    box-sizing: border-box;
    display: block;
    width: 100%;
    min-height: ${theme.size.touchTarget};
    margin: 0;
    padding: ${theme.spacing[3]} ${theme.spacing[4]};
    border: ${theme.borderWidth.hairline} solid ${theme.colors.border.control};
    border-radius: ${theme.radius.control};
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.sub.size};
    font-weight: ${theme.typography.sub.weight};
    line-height: ${theme.typography.sub.line};
    resize: vertical;
    -webkit-appearance: none;
    appearance: none;
    transition: ${transitionOf(["border-color", "box-shadow"])};
}
${t}::placeholder { color: ${theme.colors.text.muted}; opacity: 1; }
${t}:hover:not(:disabled):not([readonly]) { border-color: ${theme.colors.brand.primary[800]}; }
${t}:focus { outline: none; }
${t}:focus-visible {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffset};
}
${t}[aria-invalid="true"], ${t}[aria-invalid="true"]:hover:not(:disabled) {
    border-color: ${theme.colors.semantic.error.strong};
    box-shadow: inset 0 0 0 ${theme.borderWidth.hairline} ${theme.colors.semantic.error.strong};
}
.ln-field { display: grid; gap: ${theme.spacing[2]}; min-width: 0; }
@media (prefers-reduced-motion: reduce) {
    ${t} { transition: none; }
}
`

export interface TextareaProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "style" | "className"> {
  invalid?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(props, ref) {
  const { invalid = false, rows = 5, ...rest } = props
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <textarea
        {...rest}
        ref={ref}
        rows={rows}
        className={CLASS}
        aria-invalid={invalid ? true : rest["aria-invalid"]}
        style={{
          colorScheme: "light",
          backgroundColor: theme.colors.background.subtle,
          color: theme.colors.text.secondary,
        }}
      />
    </>
  )
})

export interface TextareaFieldProps extends Omit<TextareaProps, "id" | "invalid" | "aria-describedby" | "aria-invalid"> {
  label: string
  helper?: React.ReactNode
  error?: React.ReactNode
  announceError?: boolean
  id?: string
}

export const TextareaField = React.forwardRef<HTMLTextAreaElement, TextareaFieldProps>(function TextareaField(props, ref) {
  const { label, helper, error, announceError = false, id, required = false, ...areaProps } = props
  const generated = React.useId()
  const inputId = id ?? `${generated}-input`
  const helperId = `${generated}-helper`
  const errorId = `${generated}-error`
  const hasError = error !== undefined && error !== null && error !== false && error !== ""
  const describedBy = [helper ? helperId : null, hasError ? errorId : null].filter(Boolean).join(" ") || undefined
  return (
    <div className="ln-field">
      <FormLabel htmlFor={inputId} required={required}>
        {label}
      </FormLabel>
      <Textarea {...areaProps} ref={ref} id={inputId} required={required} invalid={hasError} aria-describedby={describedBy} />
      {helper ? <HelperText id={helperId}>{helper}</HelperText> : null}
      {hasError ? (
        <ErrorText id={errorId} announce={announceError} icon={<CircleAlert />}>
          {error}
        </ErrorText>
      ) : null}
    </div>
  )
})

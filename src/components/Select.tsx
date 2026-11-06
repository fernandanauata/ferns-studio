import * as React from "react"
import { ChevronDown, CircleAlert } from "lucide-react"
import { theme, transitionOf } from "../design-system/DesignSystem/Tokens.tsx"
import { FormLabel } from "../design-system/Components/Atoms/FormLabel.tsx"
import { HelperText } from "../design-system/Components/Atoms/HelperText.tsx"
import { ErrorText } from "../design-system/Components/Atoms/ErrorText.tsx"
import { SystemIcon } from "../design-system/Components/Atoms/SystemIcon.tsx"

// Local select, not part of the design system yet (candidate to add).
// Matches TextInput: same border (border.control), radius.control, padding,
// typography.sub, fill (background.subtle) and text (text.secondary) set
// inline with colorScheme "light", the same hover, focus ring
// (outline.focusRing) and the same 2px invalid edge drawn inside the border.
// The chevron is a lucide-react icon through SystemIcon.
//
// SelectField wires FormLabel, HelperText and ErrorText the way FormField
// does: generated ids, htmlFor, aria-describedby, aria-invalid, required.

const CLASS = "ln-select"
const s = `.${CLASS}`

const css = `
${s}-wrap { position: relative; display: block; }
${s} {
    box-sizing: border-box;
    width: 100%;
    min-height: ${theme.size.touchTarget};
    margin: 0;
    padding: ${theme.spacing[3]} ${theme.spacing[10]} ${theme.spacing[3]} ${theme.spacing[4]};
    border: ${theme.borderWidth.hairline} solid ${theme.colors.border.control};
    border-radius: ${theme.radius.control};
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.sub.size};
    font-weight: ${theme.typography.sub.weight};
    line-height: ${theme.typography.sub.line};
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
    transition: ${transitionOf(["border-color", "box-shadow"])};
}
${s}:hover:not(:disabled) { border-color: ${theme.colors.brand.primary[800]}; }
${s}:focus { outline: none; }
${s}:focus-visible {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffset};
}
${s}[aria-invalid="true"], ${s}[aria-invalid="true"]:hover:not(:disabled) {
    border-color: ${theme.colors.semantic.error.strong};
    box-shadow: inset 0 0 0 ${theme.borderWidth.hairline} ${theme.colors.semantic.error.strong};
}
${s}-chevron {
    position: absolute;
    top: 50%;
    right: ${theme.spacing[3]};
    transform: translateY(-50%);
    pointer-events: none;
    color: ${theme.colors.text.secondary};
}
.ln-field { display: grid; gap: ${theme.spacing[2]}; min-width: 0; }
@media (prefers-reduced-motion: reduce) {
    ${s} { transition: none; }
}
`

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "style" | "className"> {
  invalid?: boolean
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(function Select(props, ref) {
  const { invalid = false, children, ...rest } = props
  return (
    <span className={`${CLASS}-wrap`}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <select
        {...rest}
        ref={ref}
        className={CLASS}
        aria-invalid={invalid ? true : rest["aria-invalid"]}
        style={{
          colorScheme: "light",
          backgroundColor: theme.colors.background.subtle,
          color: theme.colors.text.secondary,
        }}
      >
        {children}
      </select>
      <span className={`${CLASS}-chevron`}>
        <SystemIcon size="md">
          <ChevronDown />
        </SystemIcon>
      </span>
    </span>
  )
})

export interface SelectFieldProps extends Omit<SelectProps, "id" | "invalid" | "aria-describedby" | "aria-invalid"> {
  label: string
  helper?: React.ReactNode
  error?: React.ReactNode
  announceError?: boolean
  id?: string
}

export const SelectField = React.forwardRef<HTMLSelectElement, SelectFieldProps>(function SelectField(props, ref) {
  const { label, helper, error, announceError = false, id, required = false, ...selectProps } = props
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
      <Select {...selectProps} ref={ref} id={inputId} required={required} invalid={hasError} aria-describedby={describedBy} />
      {helper ? <HelperText id={helperId}>{helper}</HelperText> : null}
      {hasError ? (
        <ErrorText id={errorId} announce={announceError} icon={<CircleAlert />}>
          {error}
        </ErrorText>
      ) : null}
    </div>
  )
})

import * as React from "react"
import { theme, transitionOf } from "../../DesignSystem/Tokens.tsx"

// A single line text field. Native <input>; every native attribute passes
// through (type, autoComplete, name, inputMode, required, enterKeyHint,
// value, onChange and the rest).
//
// colorScheme "light" and the fill and text colors are set inline, so a
// dark OS or browser cannot change the fill, autofill, caret or scrollbars.
// Text is typography.sub (16px), so iOS does not zoom the page on focus.
//
// invalid sets aria-invalid and draws a 2px semantic.error.strong edge: a
// 1px border plus a 1px inset shadow, so the box never changes size. The
// focus ring is outline.focusRing and follows the page tone.
//
// data-force-state="hover" | "focus" renders a state without interaction,
// for the preview page.

const CLASS = "ds-input"
const i = `.${CLASS}`

const css = `
${i} {
    box-sizing: border-box;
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
    -webkit-appearance: none;
    appearance: none;
    transition: ${transitionOf(["border-color", "box-shadow"])};
}
${i}::placeholder { color: ${theme.colors.text.muted}; opacity: 1; }
${i}:hover:not(:disabled), ${i}[data-force-state="hover"] { border-color: ${theme.colors.brand.primary[800]}; }
${i}:focus { outline: none; }
${i}:focus-visible, ${i}[data-force-state="focus"] {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffset};
}
${i}[aria-invalid="true"], ${i}[aria-invalid="true"]:hover:not(:disabled) {
    border-color: ${theme.colors.semantic.error.strong};
    box-shadow: inset 0 0 0 ${theme.borderWidth.hairline} ${theme.colors.semantic.error.strong};
}
${i}:disabled {
    border-color: ${theme.colors.border.default};
    cursor: not-allowed;
    opacity: 1;
    -webkit-text-fill-color: currentColor;
}
@media (prefers-reduced-motion: reduce) {
    ${i} { transition: none; }
}
`

/**
 * TextInput: one line of text, such as an email or a password.
 *
 * Use FormField instead: it adds the label, helper and error and wires the
 * ids. Use TextInput alone only when building a field by hand, and then give
 * it a FormLabel.
 * Do: set type and autoComplete so browsers and assistive technology know
 * what is asked for (type="email", autoComplete="email").
 * Don't: rely on the placeholder as the label.
 */
export interface TextInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "style" | "className" | "size"> {
    /** Marks the value as wrong: aria-invalid and the error edge. Pair with ErrorText through aria-describedby. */
    invalid?: boolean
}

export function TextInput(props: TextInputProps) {
    const { invalid = false, disabled = false, ...rest } = props
    return (
        <>
            <style dangerouslySetInnerHTML={{ __html: css }} />
            <input
                {...rest}
                disabled={disabled}
                className={CLASS}
                aria-invalid={invalid ? true : rest["aria-invalid"]}
                style={{
                    colorScheme: "light",
                    backgroundColor: disabled ? theme.colors.background.default : theme.colors.background.subtle,
                    color: disabled ? theme.colors.text.disabled : theme.colors.text.secondary,
                }}
            />
        </>
    )
}

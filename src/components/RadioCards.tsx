import * as React from "react"
import { Check } from "lucide-react"
import { below, breakpoints, theme, transitionOf } from "../design-system/DesignSystem/Tokens.tsx"
import { HelperText } from "../design-system/Components/Atoms/HelperText.tsx"
import { SystemIcon } from "../design-system/Components/Atoms/SystemIcon.tsx"
import { bindFeedback, markMotionReady, pressedScale } from "../scripts/motionKit.ts"

// Local radio cards, not part of the design system yet (candidate to add).
//
// Native radio inputs in a fieldset with a legend, so the browser gives the
// group one tab stop, arrow keys move and select, and screen readers announce
// "radio, 2 of 6" with the legend as the group name. Each input covers its
// whole card (transparent, not hidden), so a tap anywhere on the card selects
// it and the card is the 44px target.
//
// Look: TextInput's border (border.control), radius.control and fill
// (background.subtle). Checked: 2px border.strong edge drawn inside the
// border, a brand.primary[100] fill and a check. Focus: the sage focus ring
// (outline.focusRing) around the card that holds the focused input.
// Motion: the check scales in (transform and opacity only). The card presses
// in on tap, Enter or Space: Motion's press on the input (never on the label,
// which press would make a second tab stop), with a CSS :active fallback
// until Motion has loaded.
//
// Layout: two columns when the group is at least breakpoints.phone wide, one
// column below that, so every label stays on one line ("App or product
// design" is the longest). It follows the group's own width, not the
// screen's, because the form column is narrower at 768px than at 600px.

const CLASS = "ln-radio-cards"
const s = `.${CLASS}`

const css = `
${s} { margin: 0; padding: 0; border: 0; min-width: 0; display: grid; gap: ${theme.spacing[2]}; }
${s}__legend {
    padding: 0;
    margin-bottom: ${theme.spacing[2]};
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.bodyS.size};
    font-weight: ${theme.typography.bodyS.weight};
    line-height: ${theme.typography.bodyS.line};
    color: ${theme.colors.text.secondary};
}
${s}__frame { container-type: inline-size; }
${s}__options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: ${theme.spacing[2]}; }
@container ${below(breakpoints.phone)} {
    ${s}__options { grid-template-columns: minmax(0, 1fr); }
}
${s}__option {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${theme.spacing[2]};
    min-height: ${theme.size.touchTarget};
    padding: ${theme.spacing[3]} ${theme.spacing[4]};
    border: ${theme.borderWidth.hairline} solid ${theme.colors.border.control};
    border-radius: ${theme.radius.control};
    background-color: ${theme.colors.background.subtle};
    color: ${theme.colors.text.secondary};
    font-family: ${theme.fonts.body};
    font-size: ${theme.typography.sub.size};
    line-height: ${theme.typography.sub.line};
    cursor: pointer;
}
${s}__input {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    opacity: 0;
    /* A plain box, so the whole card hits the input: the native radio's hit
       area is round and missed the card's corners. */
    -webkit-appearance: none;
    appearance: none;
    border-radius: 0;
    cursor: pointer;
}
${s}__option:hover { border-color: ${theme.colors.brand.primary[800]}; }
${s}__option:has(${s}__input:checked) {
    border-color: ${theme.colors.border.strong};
    box-shadow: inset 0 0 0 ${theme.borderWidth.hairline} ${theme.colors.border.strong};
    background-color: ${theme.colors.brand.primary[100]};
}
${s}__option:has(${s}__input:focus-visible) {
    outline: ${theme.outline.focusRing};
    outline-offset: ${theme.outline.focusOffset};
}
${s}__check { display: inline-flex; color: ${theme.colors.brand.primary[700]}; opacity: 0; transform: scale(0); }
${s}__option:has(${s}__input:checked) ${s}__check { opacity: 1; transform: none; }
@media (prefers-reduced-motion: no-preference) {
    ${s}__option { transition: ${transitionOf(["transform"])}; }
    ${s}__check { transition: ${transitionOf(["opacity", "transform"])}; }
    :root:not([data-motion]) ${s}__option:active { transform: scale(${theme.effects.scale.pressed}); }
}
`

export interface RadioCardsProps<T extends string> {
  name: string
  legend: string
  helper?: string
  options: readonly T[]
  value: T | ""
  onChange: (value: T) => void
  idPrefix: string
}

export function RadioCards<T extends string>(props: RadioCardsProps<T>) {
  const helperId = props.helper ? `${props.idPrefix}-helper` : undefined
  const optionsRef = React.useRef<HTMLDivElement>(null)

  // Press feedback with Motion. The card is the target, the input is where
  // the press is detected.
  React.useEffect(() => {
    markMotionReady()
    optionsRef.current?.querySelectorAll<HTMLInputElement>(`.${CLASS}__input`).forEach((input) => {
      const card = input.closest<HTMLElement>(`.${CLASS}__option`)
      if (card) bindFeedback(input, { target: card, rest: { scale: 1 }, press: { scale: pressedScale() } })
    })
  }, [])

  return (
    <fieldset className={CLASS} aria-describedby={helperId}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <legend className={`${CLASS}__legend`}>{props.legend}</legend>
      <div className={`${CLASS}__frame`}>
        <div className={`${CLASS}__options`} ref={optionsRef}>
          {props.options.map((option, index) => {
            const id = `${props.idPrefix}-${index + 1}`
            return (
              <label key={option} className={`${CLASS}__option`} htmlFor={id}>
                <input
                  className={`${CLASS}__input`}
                  type="radio"
                  id={id}
                  name={props.name}
                  value={option}
                  checked={props.value === option}
                  onChange={() => props.onChange(option)}
                />
                <span>{option}</span>
                <span className={`${CLASS}__check`} aria-hidden="true">
                  <SystemIcon size="sm">
                    <Check />
                  </SystemIcon>
                </span>
              </label>
            )
          })}
        </div>
      </div>
      {props.helper ? <HelperText id={helperId}>{props.helper}</HelperText> : null}
    </fieldset>
  )
}

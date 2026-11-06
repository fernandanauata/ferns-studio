import * as React from "react"
import { theme } from "../../DesignSystem/Tokens.tsx"

// A small rotating ring that shows work in progress inside a control.
//
// The arc takes currentColor, so it matches the label color of whatever
// holds it. The track is colors.spinner.trackOnFill on a filled control and
// colors.spinner.trackOnSurface on a light surface (track prop). The spinner is always hidden from assistive technology: the
// control that holds it sets aria-busy. A standalone mode with its own label
// waits for a consumer.
//
// Under prefers-reduced-motion the ring stays still.
//
// The CSS is exported as spinnerCSS. Spinner adds it to the document head
// once on the client, because a <style> element cannot sit inside a
// button. A control that can render a spinner on the server (Button) also
// includes spinnerCSS in its own style block.

const SPINNER_CLASS = "ds-spinner"

export const spinnerCSS = `
.${SPINNER_CLASS} {
    display: inline-block;
    box-sizing: border-box;
    flex: none;
    width: ${theme.size.spinner};
    height: ${theme.size.spinner};
    border-radius: ${theme.radius.full};
    border: ${theme.borderWidth.strong} solid ${theme.colors.spinner.trackOnFill};
    border-top-color: currentColor;
    animation: ds-spinner-turn ${theme.motion.duration.loop} linear infinite;
}
.${SPINNER_CLASS}[data-track="surface"] {
    border-color: ${theme.colors.spinner.trackOnSurface};
    border-top-color: currentColor;
}
@keyframes ds-spinner-turn {
    to { transform: rotate(1turn); }
}
@media (prefers-reduced-motion: reduce) {
    .${SPINNER_CLASS} { animation: none; }
}
`

/**
 * Spinner: a loading ring for use inside a control, such as a Button in
 * its loading state.
 *
 * It takes no props. Size, stroke and timing come from tokens; color comes
 * from the parent's text color.
 *
 * Do: place it inside a control that sets aria-busy="true".
 * Don't: use it alone to announce loading; it is hidden from assistive
 * technology and says nothing on its own.
 */
export interface SpinnerProps {
    /** "fill" (default) on a filled control, "surface" on a light surface. Sets the decorative track color. */
    track?: "fill" | "surface"
}

const STYLE_ID = "ds-spinner-css"

export function Spinner(props: SpinnerProps) {
    const { track = "fill" } = props
    React.useInsertionEffect(() => {
        if (document.getElementById(STYLE_ID)) return
        const style = document.createElement("style")
        style.id = STYLE_ID
        style.textContent = spinnerCSS
        document.head.appendChild(style)
    }, [])
    return <span className={SPINNER_CLASS} data-track={track} aria-hidden="true" />
}

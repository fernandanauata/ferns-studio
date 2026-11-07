// Page motion with Motion (motion.dev). Loaded by the small script at the
// end of index.astro, only when reduced motion is off, once the browser is
// idle. Nothing here is needed to read or use the page: every element is
// visible and works before this runs, and if it never runs.
//
// The contact form island binds its own buttons and radio cards with the
// same helpers (motionKit.ts).

import { bindButton, bindFeedback, lift, markMotionReady, motionOK, pressedScale } from "./motionKit.ts"

function interactive() {
  // Buttons outside the form island. Plan buttons are left out: pressing one
  // presses its whole card instead (below), so the two never stack.
  document.querySelectorAll(".ds-button:not([data-plan])").forEach((button) => {
    if (!button.closest("astro-island")) bindButton(button)
  })

  // Recent work: each card is one link. Rise on hover, press in on tap.
  document.querySelectorAll<HTMLElement>(".project-card").forEach((card) => {
    bindFeedback(card, {
      rest: { translate: "0 0", scale: 1 },
      hover: { translate: lift("--space-1"), scale: 1 },
      press: { translate: "0 0", scale: pressedScale() },
    })
  })

  // Plans: the card rises on hover. The card is not a link, so only its
  // button presses it in (press is never put on the card itself, which would
  // make it a tab stop).
  document.querySelectorAll<HTMLElement>(".plan-card").forEach((card) => {
    const button = card.querySelector(".ds-button")
    if (!button) return
    bindFeedback(card, {
      pressOn: button,
      rest: { translate: "0 0", scale: 1 },
      hover: { translate: lift("--space-1"), scale: 1 },
      press: { translate: "0 0", scale: pressedScale() },
    })
  })
}

export function start() {
  if (!motionOK()) return
  markMotionReady()
  interactive()
}

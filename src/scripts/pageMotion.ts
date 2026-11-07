// Page motion with Motion (motion.dev). Loaded by the small script at the
// end of index.astro, only when reduced motion is off, once the browser is
// idle. Nothing here is needed to read or use the page: every element is
// visible and works before this runs, and if it never runs.
//
// The contact form island binds its own buttons and radio cards with the
// same helpers (motionKit.ts).

import {
  animate,
  bindButton,
  bindFeedback,
  calmSpring,
  clearStyles,
  exit,
  fadeOut,
  lift,
  markMotionReady,
  motionOK,
  pressedScale,
  slideFrom,
} from "./motionKit.ts"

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

// Questions: the answer fades and slides in on open and out on close, and
// the questions under it glide to their new place. Height never animates
// (transform and opacity only): the answer takes its full height at once and
// the items below slide from where they were. Each item stays a native
// details element, so it opens with a tap, Enter or Space before this runs,
// and find in page still opens it.
function accordion() {
  const faq = document.querySelector(".faq")
  if (!faq) return
  const items = [...faq.querySelectorAll("details")]
  const cta = faq.parentElement?.querySelector<HTMLElement>(".section__cta")

  items.forEach((details, index) => {
    const summary = details.querySelector("summary")
    const answer = details.querySelector<HTMLElement>(".faq__answer")
    if (!summary || !answer) return
    const below = [...items.slice(index + 1), ...(cta ? [cta] : [])] as HTMLElement[]
    const tops = () => below.map((el) => el.getBoundingClientRect().top)
    // Each tap bumps the turn, so a close that a later tap overrides never
    // finishes. closing: the answer is fading out but the item is still open.
    let turn = 0
    let closing = false

    const show = () => {
      const mine = ++turn
      animate(answer, { opacity: 1, translate: "0 0" }, calmSpring()).then(() => {
        if (mine === turn) clearStyles(answer, "opacity", "translate")
      })
    }

    summary.addEventListener("click", (event) => {
      if (!motionOK()) return
      event.preventDefault()
      if (!details.open) {
        const before = tops()
        details.open = true
        answer.style.opacity = "0"
        answer.style.translate = lift("--space-2")
        slideFrom(below, before)
        show()
        return
      }
      if (closing) {
        // Tapped again while closing: open it back up.
        closing = false
        show()
        return
      }
      closing = true
      const mine = ++turn
      exit(answer, { opacity: 0, translate: lift("--space-2") }).then(() => {
        if (mine !== turn) return
        closing = false
        const before = tops()
        details.open = false
        clearStyles(answer, "opacity", "translate")
        slideFrom(below, before)
      })
    })
  })
}

// Phones: the sticky "Tell me about your business" bar. index.astro sets
// data-hidden while the form or the hero's button is on screen, and the CSS
// hides it then (unless it holds focus). This only animates each change:
// in on the text spring, out with a short fade, then hands back to the CSS.
function stickyBar() {
  const bar = document.querySelector<HTMLElement>("[data-sticky-cta]")
  if (!bar) return
  const shown = () => !bar.hasAttribute("data-hidden") || bar.matches(":focus-within")
  let was = shown()
  let turn = 0
  const update = () => {
    const now = shown()
    if (now === was) return
    was = now
    if (!motionOK() || getComputedStyle(bar).position !== "fixed") return
    const mine = ++turn
    const hidden = { translate: "0 100%", opacity: 0 }
    const visible = { translate: "0 0", opacity: 1 }
    const run = now
      ? animate(bar, { translate: [hidden.translate, visible.translate], opacity: [0, 1] }, calmSpring())
      : animate(bar, { translate: [visible.translate, hidden.translate], opacity: [1, 0] }, fadeOut())
    run.then(() => {
      if (mine === turn) clearStyles(bar, "translate", "opacity")
    })
  }
  new MutationObserver(update).observe(bar, { attributes: true, attributeFilter: ["data-hidden"] })
  bar.addEventListener("focusin", update)
  bar.addEventListener("focusout", () => requestAnimationFrame(update))
}

export function start() {
  if (!motionOK()) return
  markMotionReady()
  interactive()
  accordion()
  stickyBar()
}

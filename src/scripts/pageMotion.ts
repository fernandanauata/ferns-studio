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
  easing,
  lift,
  markMotionReady,
  motionOK,
  pressedScale,
  seconds,
  slideFrom,
} from "./motionKit.ts"
import { inView, stagger } from "motion"

/** Whether an element is below the bottom of the screen right now. */
const belowScreen = (el: Element) => el.getBoundingClientRect().top > window.innerHeight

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
    // The chevron turns at the tap, not when the answer has finished fading.
    const chevron = summary.querySelector<HTMLElement>(".ds-icon")
    let chevronOpen = details.open
    if (chevron && chevronOpen) chevron.style.rotate = "180deg"
    const turnChevron = (open: boolean) => {
      if (!chevron || open === chevronOpen) return
      chevronOpen = open
      if (motionOK()) animate(chevron, { rotate: open ? "180deg" : "0deg" }, calmSpring())
      else chevron.style.rotate = open ? "180deg" : "0deg"
    }
    // Opened another way, such as find in page.
    details.addEventListener("toggle", () => {
      if (!closing) turnChevron(details.open)
    })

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
        turnChevron(true)
        show()
        return
      }
      if (closing) {
        // Tapped again while closing: open it back up.
        closing = false
        turnChevron(true)
        show()
        return
      }
      closing = true
      turnChevron(false)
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

// How it works, desktop: the line between each step and the next draws
// across (scale from its left end) the first time the steps come on screen,
// a little after the steps themselves. Only lines still below the screen
// when this runs are hidden first, so nothing on screen ever disappears.
function connectors() {
  const steps = document.querySelector(".steps")
  const lines = [...document.querySelectorAll<SVGElement>(".step__line")].filter(
    (line) => getComputedStyle(line).display !== "none",
  )
  if (!steps || !lines.length || !belowScreen(steps)) return
  lines.forEach((line) => (line.style.scale = "0 1"))
  inView(
    steps,
    () => {
      if (!motionOK()) {
        lines.forEach((line) => (line.style.scale = ""))
        return
      }
      animate(lines, { scale: ["0 1", "1 1"] }, {
        duration: seconds("--motion-duration-slow"),
        ease: easing("--motion-easing-ease-in-out"),
        delay: stagger(seconds("--motion-duration-fast") / 2, { startDelay: seconds("--motion-duration-fast") }),
      })
    },
    { margin: "0px 0px -10% 0px" },
  )
}

// Service cards, steps and testimonials: each fades and rises 12px into
// place the first time it comes on screen. Cards that arrive together are
// staggered 50ms apart (at most 150ms in all), so a row reads as one
// movement and nothing waits long. Only cards still below the screen when
// this runs are hidden first: anything already on screen, or scrolled past,
// is never touched. No scroll linked motion and no parallax.
function reveals() {
  const items = [
    ...document.querySelectorAll<HTMLElement>("#services .service-grid > li, .steps > .step, .testimonial-grid > li"),
  ].filter(belowScreen)
  if (!items.length) return
  const gap = seconds("--motion-duration-fast") / 2
  const offset = lift("--space-3", 1)
  let batch: HTMLElement[] = []
  const flush = () => {
    const group = batch.sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
    batch = []
    const done = () => group.forEach((el) => clearStyles(el, "opacity", "translate"))
    if (!motionOK()) return done()
    const step = group.length > 1 ? (Math.min(group.length - 1, 3) * gap) / (group.length - 1) : 0
    animate(group, { opacity: [0, 1], translate: [offset, "0 0"] }, { ...calmSpring(), delay: stagger(step) }).then(done)
  }
  items.forEach((el) => {
    el.style.opacity = "0"
    el.style.translate = offset
    const stop = inView(
      el,
      () => {
        stop()
        if (!batch.length) requestAnimationFrame(flush)
        batch.push(el)
      },
      { margin: "0px 0px -10% 0px" },
    )
  })
}

export function start() {
  if (!motionOK()) return
  markMotionReady()
  interactive()
  accordion()
  stickyBar()
  connectors()
  reveals()
}

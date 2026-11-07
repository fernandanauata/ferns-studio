// Shared Motion helpers for the page script (pageMotion.ts) and the contact
// form island. Motion (motion.dev) only: animate from "motion/mini" (the
// Web Animations API build), plus hover, press, inView, stagger and spring.
//
// Rules every effect here follows:
// - Only transform (the translate, scale and rotate properties) and opacity
//   animate.
// - Every value comes from the design tokens, read from the CSS variables
//   tokenVars.ts puts on :root, so nothing is hardcoded and the page
//   script does not have to bundle Tokens.tsx.
// - Nothing runs when the visitor asks for reduced motion. motionOK() is
//   checked before every effect, so turning the setting on mid visit stops
//   new motion at once.
// - Motion's animate does not check prefers-reduced-motion on its own, and
//   its press gesture gives tabindex="0" to elements that are not focusable,
//   so press is only ever attached to links, buttons and inputs.

import { animate } from "motion/mini"
import { hover, press, spring } from "motion"
import { SPRINGS } from "./springs.ts"

export { animate }

const reduceQuery = typeof window === "undefined" ? null : window.matchMedia("(prefers-reduced-motion: reduce)")
export const motionOK = () => Boolean(reduceQuery && !reduceQuery.matches)

// True on devices with a real pointer that hovers. Motion's hover already
// ignores the fake hover a tap sends; this also skips binding on phones.
export const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches

// data-motion on <html> tells the CSS that Motion now owns an effect, so
// the CSS fallback for it stands down. Without JavaScript, or with reduced
// motion, the attribute is never set and the CSS rules stay in charge.
export function markMotionReady() {
  if (motionOK()) document.documentElement.setAttribute("data-motion", "")
}

let cachedStyle: CSSStyleDeclaration | null = null
export function token(name: string): string {
  cachedStyle ??= getComputedStyle(document.documentElement)
  return cachedStyle.getPropertyValue(name).trim()
}
/** A motion.duration token in seconds ("200ms" becomes 0.2). */
export const seconds = (name: string) => parseFloat(token(name)) / 1000
export const numberToken = (name: string) => parseFloat(token(name))
/** A cubic-bezier() easing token as Motion's [x1, y1, x2, y2]. */
export function easing(name: string): [number, number, number, number] {
  const values = token(name).match(/-?[\d.]+/g)?.map(Number) ?? []
  return values.length === 4 ? (values as [number, number, number, number]) : [0, 0, 0.2, 1]
}

/** No bounce. For anything that holds text. */
export const calmSpring = () => ({ type: spring, bounce: SPRINGS.text.bounce, visualDuration: seconds(SPRINGS.text.durationToken) })
/** A small bounce. Only for shapes and icons with no text in them. */
export const softSpring = () => ({ type: spring, bounce: SPRINGS.shape.bounce, visualDuration: seconds(SPRINGS.shape.durationToken) })
/** A short ease out, for exits and fades. */
export const fadeOut = () => ({ duration: seconds("--motion-duration-normal"), ease: easing("--motion-easing-ease-in") })
export const fadeIn = () => ({ duration: seconds("--motion-duration-normal"), ease: easing("--motion-easing-ease-out") })

export const pressedScale = () => numberToken("--effects-scale-pressed")
export const activeScale = () => numberToken("--effects-scale-active")
/** "0 <space>" for the translate property, from a spacing token. */
export const lift = (spaceToken: string, sign = -1) => `0 calc(${sign} * var(${spaceToken}))`

// Hover and press on one element share one target state, so pressing while
// hovered and then releasing goes back to the hover state, not to rest.
type State = { hovered: boolean; pressed: boolean }
type Look = Record<string, string | number>
export interface Feedback {
  /** What moves. Defaults to the trigger. A function is read on each change. */
  target?: HTMLElement | (() => Element[])
  /** Where the press is detected, when not the trigger (a card pressed by its button). */
  pressOn?: Element
  rest: Look
  hover?: Look
  press?: Look
}

const bound = new WeakSet<Element>()

export function bindFeedback(trigger: Element, feedback: Feedback) {
  if (bound.has(trigger)) return
  bound.add(trigger)
  const targets = () =>
    typeof feedback.target === "function" ? feedback.target() : [feedback.target ?? (trigger as HTMLElement)]
  const state: State = { hovered: false, pressed: false }
  const update = () => {
    if (!motionOK()) return
    const look = state.pressed && feedback.press ? feedback.press : state.hovered && feedback.hover ? feedback.hover : feedback.rest
    animate(targets(), look, calmSpring())
  }
  if (feedback.hover && canHover()) {
    hover(trigger, () => {
      state.hovered = true
      update()
      return () => {
        state.hovered = false
        update()
      }
    })
  }
  if (feedback.press) {
    press(feedback.pressOn ?? trigger, () => {
      state.pressed = true
      update()
      return () => {
        state.pressed = false
        update()
      }
    })
  }
}

/** Buttons: lift a little on hover, press in on tap, Enter or Space. */
export function bindButton(button: Element) {
  bindFeedback(button, {
    rest: { scale: 1 },
    hover: { scale: activeScale() },
    press: { scale: pressedScale() },
  })
}

/**
 * Animate in. Starts from `from` and settles on `to`; with reduced motion it
 * just shows the end state.
 */
export function enter(el: Element, from: Look, to: Look, options: object = calmSpring()) {
  if (!motionOK()) return Promise.resolve()
  return animate(el, mapKeyframes(from, to), options)
}

/** Animate out and resolve when done; instant with reduced motion. */
export function exit(el: Element, to: Look, options: object = fadeOut()) {
  if (!motionOK()) return Promise.resolve()
  return animate(el, to, options)
}

function mapKeyframes(from: Look, to: Look) {
  const out: Record<string, (string | number)[]> = {}
  for (const key of Object.keys(to)) out[key] = [from[key], to[key]]
  return out
}

/**
 * Slide elements from where they were (tops measured before a layout change)
 * to where they are now, with translate only. Inline styles are removed
 * once they settle.
 */
export function slideFrom(elements: HTMLElement[], beforeTops: number[]) {
  if (!motionOK()) return
  elements.forEach((el, i) => {
    const dy = beforeTops[i] - el.getBoundingClientRect().top
    if (Math.abs(dy) < 1) return
    animate(el, { translate: [`0 ${dy}px`, "0 0"] }, calmSpring()).then(() => clearStyles(el, "translate"))
  })
}

/** Remove the inline styles an animation left behind, so CSS is in charge again. */
export function clearStyles(el: HTMLElement, ...properties: string[]) {
  for (const name of properties) el.style.removeProperty(name)
}

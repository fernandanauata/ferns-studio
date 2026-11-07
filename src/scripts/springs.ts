// The page's two springs. visualDuration comes from a motion.duration token.
// npm run check:springs measures each one and fails if it takes longer
// than 400ms to settle, or if the text spring bounces at all.
//
// text: no bounce. For buttons, cards, panels, messages: anything that
//       holds text, so words never wobble.
// shape: a small bounce. Only for shapes and icons with no text: the radio
//        card selection ring and the check marks.
export const SPRINGS = {
  text: { bounce: 0, durationToken: "--motion-duration-normal" },
  shape: { bounce: 0.15, durationToken: "--motion-duration-normal" },
} as const

/** The longest a spring may take to settle, in milliseconds. */
export const SPRING_SETTLE_LIMIT_MS = 400

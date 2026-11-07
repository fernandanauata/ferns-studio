// npm run check:springs. Runs each spring in src/scripts/springs.ts through
// Motion's own spring generator, with the motion.duration token it names,
// and fails when:
// - it takes longer than SPRING_SETTLE_LIMIT_MS (400ms) to finish, which is
//   when Motion ends the animation, or
// - the text spring overshoots its target at all (no bounce on text).
// It also prints when each one is visually settled (within 0.5%).
import { spring } from "motion"
import { theme } from "../src/design-system/DesignSystem/Tokens.tsx"
import { SPRINGS, SPRING_SETTLE_LIMIT_MS } from "../src/scripts/springs.ts"

const tokenMs = (cssVar) => {
  // "--motion-duration-normal" -> theme.motion.duration.normal
  const key = cssVar.replace("--motion-duration-", "").replace(/-([a-z])/g, (_, c) => c.toUpperCase())
  const value = theme.motion.duration[key]
  if (!value) throw new Error(`check:springs: no token for ${cssVar}`)
  return parseFloat(value)
}

let failed = false
for (const [name, preset] of Object.entries(SPRINGS)) {
  const visualDuration = tokenMs(preset.durationToken) / 1000
  const generator = spring({ keyframes: [0, 1], visualDuration, bounce: preset.bounce })
  let finished = null
  let settled = 0
  let peak = 0
  for (let t = 0; t <= 3000; t++) {
    const state = generator.next(t)
    if (Math.abs(state.value - 1) > 0.005) settled = t
    peak = Math.max(peak, state.value)
    if (state.done) {
      finished = t
      break
    }
  }
  const overshoot = Math.max(0, peak - 1) * 100
  const problems = []
  if (finished === null || finished > SPRING_SETTLE_LIMIT_MS) problems.push(`finishes at ${finished ?? "over 3000"}ms, limit ${SPRING_SETTLE_LIMIT_MS}ms`)
  if (name === "text" && overshoot > 0) problems.push(`overshoots ${overshoot.toFixed(2)}%, text must not bounce`)
  console.log(
    `${name.padEnd(6)} bounce ${String(preset.bounce).padEnd(4)} visualDuration ${visualDuration}s  settled ${settled}ms  finished ${finished}ms  overshoot ${overshoot.toFixed(2)}%  ${problems.length ? "FAIL: " + problems.join("; ") : "pass"}`,
  )
  if (problems.length) failed = true
}
if (failed) process.exit(1)
console.log("check:springs passed.")

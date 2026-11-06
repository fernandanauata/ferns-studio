import * as React from "react"
import { Link, type LinkProps } from "../design-system/Components/Atoms/Link.tsx"

// Link from the design system, for dark surfaces (background.inverseBrand).
// Link has no on dark style, so the "on-dark" wrapper turns the text to
// text.onDark and the focus ring to outline.focusRingOnDark (rules in
// src/styles/site.ts). Link itself is unchanged. Candidate for an isOnDark
// prop on Link in the design system.

export function DarkLink(props: LinkProps) {
  return (
    <span className="on-dark">
      <Link {...props} />
    </span>
  )
}

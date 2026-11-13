// PROTOTYPE ONLY: the prototype bar and the About prototype. Token
// variables only, the same way as src/styles/site.ts. Loaded only by
// src/pages/prototype/[name].astro. The dialog itself is on the live page
// since 2026-11-13: its styles are in src/styles/site.ts.

import { breakpoints, px } from "../../design-system/DesignSystem/Tokens.tsx"

const tablet = `(min-width: ${px(breakpoints.tablet)})`

export const workPreviewCSS = `
/* Prototype bar: says what this page is. */
.proto-bar {
  background-color: var(--color-brand-primary-100);
  color: var(--color-text-secondary);
  border-bottom: var(--border-width-hairline) solid var(--color-border-default);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
}
.proto-bar__inner { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-6); padding-block: var(--space-3); }
.proto-bar p { margin: 0; }

`

// The About prototype: a photo beside a short intro, and the same dialog.
export const aboutPreviewCSS = `
.about { display: grid; gap: var(--space-8); align-items: center; }
.about > .ds-surface { max-width: calc(var(--layout-max-width-text) / 2); }
.about__photo { aspect-ratio: 4 / 5; }
.about__copy { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; max-width: var(--layout-max-width-text); }
/* Phones: a small portrait, so the text is on the first screen. */
.about-dialog__photo { aspect-ratio: 4 / 5; max-width: var(--space-32); }
.about-dialog__link { margin: 0; }
.about-dialog__link .ds-link { display: inline-block; padding-block: var(--space-2); }
@media ${tablet} {
  .about { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: var(--space-12); }
  .about > .ds-surface { max-width: none; }
  .about-dialog { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); }
  .about-dialog__photo { max-width: none; }
}
`

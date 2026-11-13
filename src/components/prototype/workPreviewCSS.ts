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
// The decorations are three directions to compare. They use transform and
// opacity only, no JavaScript beyond one IntersectionObserver that marks a
// figure once it is on screen, and nothing moves with reduced motion.
// The slow drift has no token of its own: it is a multiple of
// motion.duration.loop.
export const aboutPreviewCSS = `
.about { display: grid; gap: var(--space-8); align-items: center; }
.about__figure { position: relative; max-width: calc(var(--layout-max-width-text) / 2); }
.about__photo { aspect-ratio: 4 / 5; }
.about__copy { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; max-width: var(--layout-max-width-text); }
/* Phones: a small portrait, so the text is on the first screen. */
.about-dialog__photo { aspect-ratio: 4 / 5; max-width: var(--space-32); }
.about-dialog__link { margin: 0; }
.about-dialog__link .ds-link { display: inline-block; padding-block: var(--space-2); }
.about-option + .about-option { border-top: var(--border-width-hairline) solid var(--color-border-default); }
.about-option__label { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-4); margin-bottom: var(--space-8); font-size: var(--typography-body-s-size); line-height: var(--typography-body-s-line); }

/* Decorations sit on the corners and edges; the middle of the photo stays clear. */
.about__decorations { position: absolute; inset: 0; pointer-events: none; }
.about-deco { position: absolute; display: block; }
.about-deco--icon { width: 26%; height: auto; }
.about-deco--top-end { top: calc(-1 * var(--space-4)); right: calc(-1 * var(--space-3)); }
.about-deco--bottom-start { bottom: var(--space-6); left: calc(-1 * var(--space-3)); }
.about-deco--tag {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-background-default);
  color: var(--color-text-secondary);
  box-shadow: var(--elevation-modal);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
  font-weight: var(--typography-emphasis-weight);
  white-space: nowrap;
}
.about-deco--tag.about-deco--top-end { top: var(--space-6); }
.about-deco--sparkle { top: calc(-1 * var(--space-4)); left: var(--space-6); color: var(--color-brand-accent-default); }
/* The layered card goes behind the photo. */
[data-direction="layers"] > .ds-surface { position: relative; z-index: 1; }
[data-direction="layers"] .about__decorations { z-index: 2; }
[data-direction="layers"]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: var(--radius-container);
  background-color: var(--services-surfaces-lavender);
  transform: rotate(-4deg) translate(calc(-1 * var(--space-3)), var(--space-2));
}
.about-deco--bird { width: 30%; height: auto; top: calc(-1 * var(--space-16)); right: var(--space-3); }

@keyframes about-drift {
  from { translate: 0 0; }
  to { translate: 0 calc(-1 * var(--space-2)); }
}
@keyframes about-arrive {
  from { opacity: 0; scale: 0.9; }
}
@media (prefers-reduced-motion: no-preference) {
  /* Hidden until the figure is on screen, then each piece arrives once and
     keeps a slow drift. Without the script the pieces simply show. */
  [data-about-figure][data-waiting] .about-deco { opacity: 0; }
  [data-about-figure][data-in] .about-deco {
    animation:
      about-arrive var(--motion-duration-deliberate) var(--motion-easing-gentle) backwards,
      about-drift calc(var(--motion-duration-loop) * 5) var(--motion-easing-ease-in-out) var(--motion-duration-deliberate) infinite alternate;
  }
  [data-about-figure][data-in] .about-deco--late { animation-delay: var(--motion-duration-normal), calc(var(--motion-duration-loop) * 2); }
  [data-about-figure][data-in] .about-deco--sparkle { animation-delay: var(--motion-duration-slow), calc(var(--motion-duration-loop) * 3); }
}
@media ${tablet} {
  .about { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: var(--space-12); }
  .about__figure { max-width: none; }
  .about-dialog { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); }
  .about-dialog__photo { max-width: none; }
}
`

// The page stylesheet. Plain CSS that reads the design system's CSS
// variables (emitted on :root by tokenVars.ts). Breakpoints cannot be CSS
// variables inside a media query, so they come from Tokens.tsx here.
// Mobile first: base rules are for phones, min-width queries add columns.

import { breakpoints, below, px, transitionOf } from "../design-system/DesignSystem/Tokens.tsx"
import { systemIconCSS } from "../design-system/Components/Atoms/SystemIcon.tsx"
import { heroGradient } from "./heroGradient.ts"

const atLeast = (bp: number) => `(min-width: ${px(bp)})`
const tablet = atLeast(breakpoints.tablet)
const desktop = atLeast(breakpoints.desktop)
const phoneOnly = below(breakpoints.phone)

const base = `
*, *::before, *::after { box-sizing: border-box; }
html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  /* Room for the sticky header, so anchors and focused fields are never hidden under it. */
  scroll-padding-top: calc(var(--size-touch-target) + var(--space-12));
}
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
}
body {
  margin: 0;
  background-color: var(--color-background-default);
  color: var(--color-text-primary);
  font-family: var(--fonts-body);
  font-size: var(--typography-sub-size);
  font-weight: var(--typography-sub-weight);
  line-height: var(--typography-sub-line);
  overflow-wrap: break-word;
}
img { display: block; max-width: 100%; height: auto; }
ul, ol { margin: 0; padding: 0; }
p { margin: 0; }
.visually-hidden {
  position: absolute;
  width: var(--border-width-hairline);
  height: var(--border-width-hairline);
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.skip-link {
  position: absolute;
  top: var(--space-2);
  left: var(--space-2);
  z-index: var(--z-index-tooltip);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-control);
  background-color: var(--color-background-default);
  color: var(--color-brand-primary-700);
  font-family: var(--fonts-body);
  text-decoration: underline;
  transform: translateY(calc(-100% - var(--space-4)));
}
.skip-link:focus-visible {
  transform: none;
  outline: var(--outline-focus-ring);
  outline-offset: var(--outline-focus-offset);
}
.container {
  --gutter: var(--layout-gutter-mobile);
  width: min(100% - 2 * var(--gutter), var(--layout-max-width-content));
  margin-inline: auto;
}
@media ${tablet} { .container { --gutter: var(--layout-gutter-tablet); } }
@media ${desktop} { .container { --gutter: var(--layout-gutter-desktop); } }

.section { padding-block: var(--semantic-spacing-fluid-section-standard); }
.section--subtle { background-color: var(--color-background-subtle); }
.section--tint { background-color: var(--color-brand-primary-100); color: var(--color-text-onTint); }
.section--dark { background-color: var(--color-background-inverseBrand); color: var(--color-text-onDark); }
.section__intro { display: grid; gap: var(--semantic-spacing-stack-default); max-width: var(--layout-max-width-text); margin-bottom: var(--semantic-spacing-fluid-section-compact); }
.lede { font-size: var(--typography-subheading-size); line-height: var(--typography-subheading-line); }
.small { font-size: var(--typography-body-s-size); line-height: var(--typography-body-s-line); }

.button-row { display: flex; flex-wrap: wrap; align-items: center; gap: var(--semantic-spacing-inline-md); }
@media ${phoneOnly} {
  .button-row { flex-direction: column; align-items: stretch; gap: var(--semantic-spacing-stack-default); }
}

.card-stack { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; }
.badge-list { display: flex; flex-wrap: wrap; gap: var(--semantic-spacing-inline-sm); list-style: none; }
`

const header = `
.site-header {
  position: sticky;
  top: 0;
  z-index: var(--z-index-header);
  background-color: var(--color-background-default);
  border-bottom: var(--border-width-hairline) solid var(--color-border-default);
}
.site-header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-block: var(--space-2);
}
.site-header__name {
  font-family: var(--fonts-display);
  font-size: var(--typography-subheading-size);
  font-weight: var(--typography-h4-weight);
  line-height: var(--typography-subheading-line);
  color: var(--color-text-secondary);
  white-space: nowrap;
}
.site-header__nav { display: none; }
/* Six links fit beside the button at tablet width only with the tighter gap. */
.site-header__nav ul { display: flex; gap: var(--space-3); list-style: none; }
@media ${desktop} { .site-header__nav ul { gap: var(--space-6); } }
.site-header__nav .ds-link { display: inline-block; padding-block: var(--space-2); }
@media ${tablet} {
  .site-header__nav { display: block; }
}
`

const hero = `
.hero { position: relative; isolation: isolate; overflow: clip; padding-block: var(--semantic-spacing-fluid-section-compact) var(--semantic-spacing-fluid-section-standard); }
/* Oversized gradient layer behind the hero (heroGradient.ts). Larger than
   the hero so the drift in the motion rules never shows an edge. */
.hero::before {
  content: "";
  position: absolute;
  inset: -10%;
  z-index: var(--z-index-deep);
  background: ${heroGradient};
  pointer-events: none;
}
.hero__grid { display: grid; gap: var(--semantic-spacing-fluid-hero-gap); align-items: center; }
/* The text column is the size container, so typography.h1's 6cqw reads the
   column width instead of the viewport and the heading stays three or four
   lines. Balanced wrapping keeps a single word off the last line. */
.hero__copy { display: grid; gap: var(--space-6); justify-items: start; container-type: inline-size; }
#hero-heading { text-wrap: balance; }
.hero__copy .lede { max-width: var(--layout-max-width-text); }
.hero__copy .button-row, .product__copy .button-row { justify-self: stretch; }
.hero__art { position: relative; isolation: isolate; padding-top: var(--space-10); }
.hero__hill {
  position: absolute;
  inset: 30% 0 0 0;
  z-index: var(--z-index-deep);
  background-color: var(--color-brand-primary-200);
  border-radius: var(--radius-full) var(--radius-full) 0 0;
}
.hero__figure { position: relative; width: 70%; margin-inline: auto; }
.img-slot.hero__bird { position: absolute; top: calc(-1 * var(--space-8)); right: -12%; width: 36%; }
@media ${tablet} {
  .hero__grid { grid-template-columns: 2fr 1fr; }
  .hero__figure { width: 80%; }
}
`

const imageSlot = `
.img-slot {
  display: grid;
  place-items: center;
  width: 100%;
  overflow: hidden;
  padding: var(--space-2);
  border: var(--border-width-strong) dashed var(--color-border-strong);
  border-radius: var(--radius-container);
  background-color: var(--color-brand-primary-100);
  color: var(--color-text-onTint);
  font-family: var(--fonts-body);
  font-size: var(--typography-body-xs-size);
  line-height: var(--typography-body-xs-line);
  text-align: center;
}
.img-slot__label { display: grid; gap: var(--space-1); }
.img-slot__name { font-weight: var(--typography-card-title-weight); }
.img-slot--img { padding: 0; border: 0; background: none; }
.img-slot--img img { width: 100%; height: 100%; object-fit: contain; }
.icon-slot { width: var(--space-24); }
`

const cards = `
.grid-2 { display: grid; gap: var(--space-6); list-style: none; }
.grid-3 { display: grid; gap: var(--space-6); list-style: none; }
@media ${tablet} {
  .grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media ${desktop} {
  .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.grid-2 > li, .grid-3 > li { display: grid; }
.grid-2 > li > .ds-surface, .grid-3 > li > .ds-surface { height: 100%; }

.product { display: grid; gap: var(--semantic-spacing-fluid-content-block); align-items: center; }
.product__copy { display: grid; gap: var(--space-6); justify-items: start; }
.product__copy .badge-list { justify-content: flex-start; }
@media ${tablet} { .product { grid-template-columns: 1fr 1fr; } }

.steps { display: grid; gap: var(--space-8); list-style: none; }
.step { display: grid; gap: var(--space-3); align-content: start; }
.step__number { font-size: var(--typography-eyebrow-size); font-weight: var(--typography-eyebrow-weight); letter-spacing: var(--letter-spacing-eyebrow-wide); text-transform: uppercase; color: var(--color-brand-primary-700); }
@media ${tablet} { .steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
@media ${desktop} {
  .steps { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  /* A thin static line from each step's picture to the next one, at the
     picture's middle. Desktop only: in one or two columns it would cross text. */
  .step { position: relative; }
  .step:not(:last-child)::after {
    content: "";
    position: absolute;
    top: calc(var(--space-24) / 2);
    left: calc(var(--space-24) + var(--space-3));
    right: calc(var(--space-3) - var(--space-8));
    border-top: var(--border-width-hairline) solid var(--color-border-strong);
    pointer-events: none;
  }
}

.plan { display: grid; gap: var(--semantic-spacing-stack-default); height: 100%; grid-template-rows: auto auto auto auto 1fr auto auto; }
.plan__badges { display: flex; flex-wrap: wrap; gap: var(--semantic-spacing-inline-sm); }
/* Surface sets its own border inline, so the stronger edge is an outline
   drawn exactly over it. */
.plan-card--recommended > .ds-surface { outline: var(--border-width-hairline) solid var(--color-border-strong); outline-offset: calc(-1 * var(--border-width-hairline)); }
.plan__price { font-family: var(--fonts-display); font-size: var(--typography-h3-size); font-weight: var(--typography-h3-weight); line-height: var(--typography-h3-line); color: var(--color-text-secondary); }
.feature-list { display: grid; gap: var(--space-2); list-style: none; align-content: start; }
.feature-list li { display: flex; gap: var(--space-2); align-items: flex-start; }
.feature-list .ds-icon { margin-top: var(--space-1); color: var(--color-brand-primary-700); }
.plans__note { margin-top: var(--space-8); }

.project { display: grid; gap: var(--semantic-spacing-stack-default); height: 100%; grid-template-rows: auto auto auto 1fr auto; align-content: start; }
.project__badges { display: flex; flex-wrap: wrap; gap: var(--semantic-spacing-inline-sm); }
.project__facts { display: grid; gap: var(--space-3); margin: 0; align-content: start; }
.project__facts dt { font-weight: var(--typography-emphasis-weight); color: var(--color-text-secondary); }
.project__facts dd { margin: 0; }

.stars { display: inline-flex; gap: var(--space-1); color: var(--color-brand-primary-700); }
.quote { margin: 0; display: grid; gap: var(--space-4); height: 100%; grid-template-rows: auto 1fr auto; }
.quote blockquote { margin: 0; color: var(--color-text-secondary); font-size: var(--typography-subheading-size); line-height: var(--typography-subheading-line); }
.quote figcaption { display: grid; gap: var(--space-2); }
.quote__name { font-weight: var(--typography-emphasis-weight); color: var(--color-text-secondary); }
.testimonials__more { margin-top: var(--space-8); }

/* One featured review and seven others. Tablet: the featured card runs
   down three rows beside three others, then two rows of two (10 cells).
   Desktop: it spans two columns of the first row (9 cells, 3 by 3). Either
   way the last row is full. One column on phones. */
.testimonial-grid { display: grid; gap: var(--space-6); list-style: none; }
.testimonial-grid > li { display: grid; }
.testimonial-grid > li > .ds-surface { height: 100%; }
.testimonial--featured .quote blockquote { align-self: center; font-family: var(--fonts-display); font-size: var(--typography-h3-size); font-weight: var(--typography-h3-weight); line-height: var(--typography-h3-line); }
@media ${tablet} {
  .testimonial-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .testimonial--featured { grid-row: span 3; }
}
@media ${desktop} {
  .testimonial-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .testimonial--featured { grid-row: auto; grid-column: span 2; }
}
`

const faq = `
.faq { display: grid; gap: var(--space-3); max-width: var(--layout-max-width-text); }
.faq details {
  border-radius: var(--radius-container);
  background-color: var(--color-background-default);
  border: var(--border-width-hairline) solid var(--color-border-default);
}
.faq summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  min-height: var(--size-touch-target);
  padding: var(--space-4) var(--space-6);
  border-radius: var(--radius-container);
  color: var(--color-text-secondary);
  font-family: var(--fonts-body);
  font-size: var(--typography-subheading-size);
  line-height: var(--typography-subheading-line);
  cursor: pointer;
  list-style: none;
}
.faq summary::-webkit-details-marker { display: none; }
.faq summary:focus { outline: none; }
.faq summary:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.faq summary .ds-icon { transition: ${transitionOf(["transform"])}; }
.faq details[open] summary .ds-icon { transform: rotate(180deg); }
.faq__answer { padding: 0 var(--space-6) var(--space-6); color: var(--color-text-primary); }
@media (prefers-reduced-motion: reduce) {
  .faq summary .ds-icon { transition: none; }
}
`

const dark = `
.contact { display: grid; gap: var(--semantic-spacing-fluid-content-block); align-items: start; }
.contact__copy { display: grid; gap: var(--space-6); }
@media ${tablet} { .contact { grid-template-columns: 5fr 7fr; } }

/* Links on dark surfaces. Link has no on dark style, so this wrapper sets
   text.onDark and the white focus ring (outline.focusRingOnDark). */
.on-dark .ds-link[data-variant="inline"],
.on-dark .ds-link[data-variant="inline"]:visited,
.on-dark .ds-link[data-variant="inline"]:hover { color: var(--color-text-onDark); }
.on-dark .ds-link:focus-visible { outline: var(--outline-focus-ring-on-dark); }

.site-footer { padding-block: var(--space-10); background-color: var(--color-background-inverseBrand); color: var(--color-text-onDark); }
.site-footer__inner {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-8);
  padding-top: var(--space-8);
  border-top: var(--border-width-hairline) solid var(--color-brand-primary-800);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
}
.site-footer .ds-link { display: inline-block; padding-block: var(--space-1); }
`

// Motion. Everything lives inside prefers-reduced-motion: no-preference, so
// with reduced motion none of it exists and the page is simply static. Only
// transform and opacity animate. Durations and easings come from
// theme.motion; the ambient loops are multiples of motion.duration.deliberate
// because theme.motion has no long cycle duration. Scroll driven rules sit
// inside @supports, so browsers without support show everything in place.
const loop = (multiple: number) => `calc(var(--motion-duration-deliberate) * ${multiple})`
const fadeUpTargets = [
  ".section__intro",
  ".product__copy",
  ".product > .img-slot",
  ".grid-2 > li",
  ".grid-3 > li",
  ".testimonial-grid > li",
  ".step",
  ".faq details",
  ".plans__note",
  ".testimonials__more",
  ".contact__copy",
].join(",\n    ")

const motion = `
@keyframes hero-drift {
  from { transform: translate3d(-3%, -2%, 0) scale(1); }
  to { transform: translate3d(3%, 2%, 0) scale(1.06); }
}
@keyframes hero-float {
  from { transform: translateY(0); }
  to { transform: translateY(calc(-1 * var(--space-2))); }
}
@keyframes hero-parallax {
  from { transform: translateY(0); }
  to { transform: translateY(var(--space-4)); }
}
@keyframes fade-up {
  from { opacity: 0; transform: translateY(var(--space-3)); }
}
@keyframes line-fill {
  from { transform: scaleX(0); }
}
@media (prefers-reduced-motion: no-preference) {
  /* Gradient drift: transform only on the oversized layer, a 26s cycle. */
  .hero::before {
    will-change: transform;
    animation: hero-drift ${loop(52)} var(--motion-easing-ease-in-out) infinite alternate;
  }
  /* Float: a few pixels on the shop and the parrotlet, out of step. Both
     start visible, so LCP is not delayed. */
  .hero__figure > .img-slot:first-child {
    animation: hero-float ${loop(12)} var(--motion-easing-ease-in-out) infinite alternate;
  }
  .hero__figure > .hero__bird {
    animation: hero-float ${loop(9)} var(--motion-easing-ease-in-out) ${loop(-4)} infinite alternate;
  }

  /* Small lift on hover for buttons only, including links styled as
     buttons. It rides on the Button's own transform transition, and the
     Button's pressed scale still wins while pressed. Cards and text links
     never lift. */
  @media (hover: hover) {
    .ds-button:not(:disabled):not([aria-busy="true"]):hover:not(:active) { transform: scale(var(--effects-scale-active)); }
  }

  @supports (animation-timeline: view()) {
    /* Parallax: the figure holding the shop and the parrotlet moves 16px
       over the first screen of scrolling. Tablet and up only. */
    @media ${tablet} {
      .hero__figure {
        animation: hero-parallax linear both;
        animation-timeline: scroll(root block);
        animation-range: 0 100vh;
      }
    }

    /* Fade up 12px as each block enters the viewport. */
    ${fadeUpTargets} {
      animation: fade-up var(--motion-easing-ease-out) both;
      animation-timeline: view();
      animation-range: entry 0% entry 100%;
    }
    /* Short stagger on service and plan cards that enter together. */
    #services .grid-2 > li:nth-child(2n) { animation-range: entry 15% entry 100%; }
    #plans .grid-3 > li:nth-child(3n + 2) { animation-range: entry 15% entry 100%; }
    #plans .grid-3 > li:nth-child(3n) { animation-range: entry 30% entry 100%; }

    /* How it works: the connector line fills from left to right, one
       segment after another, as the steps scroll up the screen. Without
       support or with reduced motion, the full static line shows. */
    .steps { view-timeline: --steps block; }
    @media ${desktop} {
      .step:not(:last-child)::after {
        transform-origin: left center;
        animation: line-fill var(--motion-easing-ease-in-out) both;
        animation-timeline: --steps;
      }
      .step:nth-child(1)::after { animation-range: cover 15% cover 30%; }
      .step:nth-child(2)::after { animation-range: cover 30% cover 45%; }
      .step:nth-child(3)::after { animation-range: cover 45% cover 60%; }
    }
  }
}
`

export const siteCSS = base + header + hero + imageSlot + cards + faq + dark + systemIconCSS + motion

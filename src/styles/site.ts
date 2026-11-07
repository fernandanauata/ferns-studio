// The page stylesheet. Plain CSS that reads the design system's CSS
// variables (emitted on :root by tokenVars.ts). Breakpoints cannot be CSS
// variables inside a media query, so they come from Tokens.tsx here.
// Mobile first: base rules are for phones, min-width queries add columns.

import { breakpoints, below, px, theme, transitionOf } from "../design-system/DesignSystem/Tokens.tsx"
import { systemIconCSS } from "../design-system/Components/Atoms/SystemIcon.tsx"
import { heroGradient } from "./heroGradient.ts"

const atLeast = (bp: number) => `(min-width: ${px(bp)})`
const tablet = atLeast(breakpoints.tablet)
const desktop = atLeast(breakpoints.desktop)
const phoneOnly = below(breakpoints.phone)
const belowTablet = below(breakpoints.tablet)
// The header fits the name, six nav links and the long call to action on one
// row only from layout.maxWidth.wide (1280px). From 768 to 1279px the links
// sit behind a Menu button instead, so the header stays one row.
const wide = atLeast(parseInt(theme.layout.maxWidth.wide, 10))

const base = `
*, *::before, *::after { box-sizing: border-box; }
html {
  -webkit-text-size-adjust: 100%;
  text-size-adjust: 100%;
  /* Room for the sticky header, so anchors and focused fields are never hidden under it. */
  scroll-padding-top: calc(var(--size-touch-target) + var(--space-12));
}
/* Phones: room above the sticky bar too, so a focused field or link is
   never scrolled in under it. */
@media ${belowTablet} {
  html { scroll-padding-bottom: calc(var(--size-touch-target) + var(--space-8)); }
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

/* Links that stand alone (call to action lines, email, footer) get a 44px
   tall target; inline-flex keeps them in the line of text. */
.cta-line .ds-link, .contact__copy .ds-link, .site-footer .ds-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--size-touch-target);
}
.cta-line { font-size: var(--typography-subheading-size); line-height: var(--typography-subheading-line); }
.section__cta { margin-top: var(--space-8); }

/* Phones: full width buttons may wrap to two lines instead of overflowing
   (the call to action is long), with less side padding. */
@media ${phoneOnly} {
  .ds-button[data-full-width="mobile"], .ds-button[data-full-width="always"] { white-space: normal; text-align: center; padding-inline: var(--space-4); }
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
/* Phones: the name only. The sticky bar at the bottom carries the call to
   action, so the header stays one short row. */
.site-header__nav, .site-header__cta { display: none; }
.site-header__nav ul { display: flex; flex-wrap: wrap; gap: 0 var(--space-3); list-style: none; }
@media ${desktop} { .site-header__nav ul { gap: 0 var(--space-6); } }
/* 44 by 44 at least, for touch. */
.site-header__nav .ds-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: var(--size-touch-target);
  min-width: var(--size-touch-target);
}
/* 768 to 1279px: Menu button that opens the same links in a panel under it. */
.site-header__menu { display: none; position: relative; margin-inline-start: auto; }
.site-header__menu summary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  min-height: var(--size-touch-target);
  min-width: var(--size-touch-target);
  padding-inline: var(--space-3);
  border-radius: var(--radius-control);
  color: var(--color-text-secondary);
  list-style: none;
  cursor: pointer;
}
.site-header__menu summary::-webkit-details-marker { display: none; }
.site-header__menu summary:hover, .site-header__menu[open] summary { background-color: var(--color-brand-primary-100); }
.site-header__menu summary:focus { outline: none; }
.site-header__menu summary:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.site-header__menu[open] summary .ds-icon { transform: rotate(180deg); }
.site-header__menu-panel {
  position: absolute;
  top: calc(100% + var(--space-2));
  right: 0;
  padding: var(--space-2);
  background-color: var(--color-background-default);
  border: var(--border-width-hairline) solid var(--color-border-default);
  border-radius: var(--radius-container);
  box-shadow: var(--elevation-card);
}
.site-header__menu-panel ul { display: grid; list-style: none; }
.site-header__menu-panel .ds-link {
  display: flex;
  align-items: center;
  min-height: var(--size-touch-target);
  padding-inline: var(--space-3);
  white-space: nowrap;
}
@media (prefers-reduced-motion: no-preference) {
  .site-header__menu summary .ds-icon { transition: ${transitionOf(["transform"])}; }
}
@media ${tablet} {
  .site-header__cta { display: block; }
  .site-header__menu { display: block; }
}
@media ${wide} {
  .site-header__nav { display: block; }
  .site-header__menu { display: none; }
}
`

const hero = `
.hero { position: relative; isolation: isolate; overflow: clip; padding-block: var(--semantic-spacing-fluid-section-compact) var(--semantic-spacing-fluid-section-standard); }
/* Gradient layer behind the hero (heroGradient.ts). Static. */
.hero::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: var(--z-index-deep);
  background: ${heroGradient};
  pointer-events: none;
}
.hero__grid { display: grid; gap: var(--semantic-spacing-fluid-hero-gap); align-items: center; }
.hero__copy { display: grid; gap: var(--space-6); justify-items: start; }
/* The page's one H1: 1.5 times the section heading size (typography.h2,
   which resolves against the viewport like the section headings do, since
   no ancestor is a size container), one weight step heavier (emphasis,
   500, against the headings' 300). Text sets its size inline, hence
   !important. Balanced wrapping keeps a single word off the last line. */
#hero-heading {
  font-size: calc(var(--typography-h2-size) * 1.5) !important;
  font-weight: var(--typography-emphasis-weight) !important;
  line-height: var(--typography-h1-line) !important;
  text-wrap: balance;
}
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
/* Skills as flat text tags: no fill, no pill, a small dot before each. */
.tag-list { display: flex; flex-wrap: wrap; gap: var(--space-2) var(--space-6); list-style: none; }
.tag { display: inline-flex; align-items: center; gap: var(--space-2); color: var(--color-text-secondary); }
.tag::before { content: ""; width: var(--space-1); height: var(--space-1); border-radius: var(--radius-full); background-color: var(--color-border-strong); }
@media ${tablet} { .product { grid-template-columns: 1fr 1fr; } }

.steps { display: grid; gap: var(--space-8); list-style: none; }
.step { display: grid; gap: var(--space-3); align-content: start; }
.step__number { font-size: var(--typography-eyebrow-size); font-weight: var(--typography-eyebrow-weight); letter-spacing: var(--letter-spacing-eyebrow-wide); text-transform: uppercase; color: var(--color-brand-primary-700); }
@media ${tablet} { .steps { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.step__line { display: none; }
@media ${desktop} {
  .steps { grid-template-columns: repeat(4, minmax(0, 1fr)); }
  /* A thin line (an inline SVG) from each step's picture to the next one,
     at the picture's middle. Desktop only: in one or two columns it would
     cross text. Without Motion it is simply there. */
  .step { position: relative; }
  .step__line {
    display: block;
    position: absolute;
    top: calc(var(--space-24) / 2);
    left: calc(var(--space-24) + var(--space-3));
    width: calc(100% - var(--space-24) - var(--space-3) + var(--space-8) - var(--space-3));
    height: var(--border-width-hairline);
    overflow: visible;
    transform-origin: left center;
    pointer-events: none;
  }
  .step__line line { stroke: var(--color-border-strong); stroke-width: var(--border-width-hairline); vector-effect: non-scaling-stroke; }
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

/* Work cards: the whole card is one link. */
.project-card {
  display: grid;
  height: 100%;
  border-radius: var(--radius-container);
  color: inherit;
  text-decoration: none;
}
.project-card > .ds-surface { height: 100%; }
.project-card:focus { outline: none; }
.project-card:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.project__link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--size-touch-target);
  color: var(--color-brand-primary-700);
  text-decoration: underline;
  text-decoration-thickness: var(--border-width-hairline);
  text-underline-offset: var(--text-decoration-offset);
}
.project-card:hover .project__link { color: var(--color-brand-primary-900); text-decoration-thickness: var(--border-width-strong); }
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
.quote__project { font-size: var(--typography-body-s-size); line-height: var(--typography-body-s-line); }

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
/* The chevron turns when open. With Motion (pageMotion.ts) it turns on the
   text spring with the rotate property instead. */
:root:not([data-motion]) .faq summary .ds-icon { transition: ${transitionOf(["transform"])}; }
:root:not([data-motion]) .faq details[open] summary .ds-icon { transform: rotate(180deg); }
.faq__answer { padding: 0 var(--space-6) var(--space-6); color: var(--color-text-primary); }
@media (prefers-reduced-motion: reduce) {
  .faq summary .ds-icon { transition: none; }
}
`

const form = `
.form-submit { display: grid; gap: var(--space-4); }
/* Full width, at least 48px tall (touch target plus space-1). */
.form-submit .ds-button { min-height: calc(var(--size-touch-target) + var(--space-1)); }
`

const sticky = `
/* Phones only. Fixed to the bottom; index.astro hides it (data-hidden,
   inert) while the contact form or the hero's button is on screen. */
.sticky-cta { display: none; }
@media ${belowTablet} {
  .sticky-cta {
    display: block;
    position: fixed;
    inset: auto 0 0 0;
    z-index: var(--z-index-sticky);
    padding: var(--space-3) var(--layout-gutter-mobile);
    background-color: var(--color-background-default);
    border-top: var(--border-width-hairline) solid var(--color-border-default);
  }
  .sticky-cta[data-hidden]:not(:focus-within) { translate: 0 100%; opacity: 0; pointer-events: none; }
  /* Room under the footer, so the bar never covers its last line. */
  .site-footer { padding-bottom: calc(var(--space-10) + var(--space-16)); }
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

// Motion. Only transform and opacity animate, every effect is under 400ms
// (theme.motion durations: smooth 160ms, normal 200ms, slow 350ms), nothing
// loops, nothing flashes, nothing is tied to the scroll position, and the
// headline and call to action are never hidden or delayed. Everything sits
// inside prefers-reduced-motion: no-preference: with reduced motion the
// page is static and every state change is instant.
//
// 1. Interactive states: buttons and work cards on hover and press, the
//    accordion opening and closing, radio card checks (RadioCards.tsx), the
//    form's sent, ready and failed panels, the sticky bar.
// 2. Decoration: the hero picture fades and rises once on load; the steps
//    and the service icons rise into place once, the first time they come
//    on screen (data-reveal and data-shown, set by index.astro).
const motion = `
@keyframes rise-in {
  from { opacity: var(--effects-opacity-subtle); transform: translateY(var(--space-3)); }
}
@keyframes panel-in {
  from { opacity: 0; transform: translateY(var(--space-2)); }
}
@media (prefers-reduced-motion: no-preference) {
  /* Buttons, work cards and plan cards: hover and press come from Motion
     (pageMotion.ts, motionKit.ts) once it has loaded and set data-motion on
     <html>. Until then, and if it never loads, these CSS rules give the
     same feedback: buttons lift a little on hover and the Button's own
     pressed scale applies; work cards rise on hover and press in on tap. */
  @media (hover: hover) {
    :root:not([data-motion]) .ds-button:not(:disabled):not([aria-busy="true"]):hover:not(:active) { transform: scale(var(--effects-scale-active)); }
  }
  :root:not([data-motion]) .project-card { transition: ${transitionOf(["transform"])}; }
  @media (hover: hover) {
    :root:not([data-motion]) .project-card:hover:not(:active) { transform: translateY(calc(-1 * var(--space-1))); }
  }
  :root:not([data-motion]) .project-card:active { transform: scale(var(--effects-scale-pressed)); }
  /* With Motion in charge, the Button's own pressed transform stands down
     so the two never stack (Motion animates the separate scale property). */
  [data-motion] .ds-button:not(:disabled):not([aria-busy="true"]):active { transform: none; }

  /* Accordion: Motion animates the answer and the items below it
     (accordion() in pageMotion.ts). Until it loads, the CSS fallback: the
     answer fades and rises in on open and fades out on close where
     ::details-content is supported; elsewhere it fades in on open only. */
  :root:not([data-motion]) .faq details[open] .faq__answer { animation: panel-in var(--motion-duration-normal) var(--motion-easing-ease-out); }
  @supports selector(::details-content) {
    :root:not([data-motion]) .faq details[open] .faq__answer { animation: none; }
    :root:not([data-motion]) .faq details::details-content {
      opacity: 0;
      transition: opacity var(--motion-duration-normal) var(--motion-easing-ease-out), content-visibility var(--motion-duration-normal) allow-discrete;
    }
    :root:not([data-motion]) .faq details[open]::details-content { opacity: 1; }
  }

  /* Form: the sent, ready and failed panels fade and rise in. With Motion
     (ContactForm.tsx) they also animate out, and so do field errors. */
  :root:not([data-motion]) .form-result { animation: panel-in var(--motion-duration-slow) var(--motion-easing-ease-out); }

  /* Sticky bar slides away while the form is on screen. With Motion
     (stickyBar() in pageMotion.ts) it slides in on a spring instead. */
  :root:not([data-motion]) .sticky-cta { transition: ${transitionOf(["translate", "opacity"])}; }

  /* Hero picture: one quick fade and rise on load. It starts at
     effects.opacity.subtle, never 0, so it still counts as painted for
     LCP. The headline and buttons do not move. */
  .hero__art { animation: rise-in var(--motion-duration-slow) var(--motion-easing-ease-out) both; }

  /* Steps: rise into place one after another, 100ms apart, the first time
     the list comes on screen. The connector line draws across with them. */
  [data-reveal] .steps .step {
    opacity: 0;
    transform: translateY(var(--space-3));
    transition: opacity var(--motion-duration-slow) var(--motion-easing-ease-out), transform var(--motion-duration-slow) var(--motion-easing-ease-out);
  }
  [data-reveal] .steps[data-shown] .step { opacity: 1; transform: none; }
  [data-reveal] .steps .step:nth-child(2) { transition-delay: var(--motion-duration-fast); }
  [data-reveal] .steps .step:nth-child(3) { transition-delay: calc(2 * var(--motion-duration-fast)); }
  [data-reveal] .steps .step:nth-child(4) { transition-delay: calc(3 * var(--motion-duration-fast)); }

  /* Service icons: a short rise and fade the first time each card comes
     on screen. */
  [data-reveal] #services .service__icon {
    opacity: 0;
    transform: translateY(var(--space-2));
    transition: opacity var(--motion-duration-slow) var(--motion-easing-ease-out), transform var(--motion-duration-slow) var(--motion-easing-ease-out);
  }
  [data-reveal] #services [data-shown] .service__icon { opacity: 1; transform: none; }
}
`

export const siteCSS = base + header + hero + imageSlot + cards + faq + form + sticky + dark + systemIconCSS + motion

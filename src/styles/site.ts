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
  scroll-padding-top: var(--page-scroll-offset, calc(var(--size-touch-target) + var(--space-12)));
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
.lede { font-size: var(--typography-sub-size); line-height: var(--typography-sub-line); }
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
.cta-line { font-size: var(--typography-sub-size); line-height: var(--typography-sub-line); }
.section__cta { margin-top: var(--space-8); }

/* Phones: full width buttons may wrap to two lines instead of overflowing
   (the call to action is long), with less side padding. */
@media ${phoneOnly} {
  .ds-button[data-full-width="mobile"], .ds-button[data-full-width="always"] { white-space: normal; text-align: center; padding-inline: var(--space-4); }
}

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
.studio-logo {
  display: inline-flex;
  align-items: center;
  width: max-content;
  min-height: var(--size-touch-target);
  color: inherit;
  text-decoration: none;
}
.studio-logo img { height: var(--size-logo); width: auto; max-width: var(--space-32); object-fit: contain; object-position: left; }
.studio-logo:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.site-header .studio-logo {
  font-family: var(--typography-h4-font);
  font-size: var(--typography-h4-size);
  font-weight: var(--typography-h4-weight);
  line-height: var(--typography-h4-line);
  color: var(--color-text-secondary);
  white-space: nowrap;
}
/* Phones: keep the header compact and leave the CTA in the bottom bar. */
@media ${belowTablet} {
  .site-header__inner { padding-block: 0; }
}
.site-header__nav, .site-header__cta { display: none; }
.site-header__actions { display: flex; align-items: center; gap: var(--space-4); }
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
/* Below 1280px the section links open in a menu panel. */
.site-header__menu { position: relative; }
.site-header__menu summary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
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
.site-header__menu-panel {
  position: absolute;
  top: calc(100% + var(--space-2));
  right: 0;
  max-height: calc(100dvh - var(--size-touch-target) - var(--space-8));
  overflow-y: auto;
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
.site-header .ds-link[data-variant="nav"][aria-current="location"] {
  color: var(--color-brand-primary-700);
  text-decoration-line: underline;
  text-decoration-color: currentColor;
}
@media ${tablet} {
  .site-header__cta { display: block; }
}
@media ${wide} {
  .site-header__nav { display: block; }
  .site-header__menu { display: none; }
}
`

const hero = `
.hero { position: relative; isolation: isolate; overflow: clip; padding-block: var(--semantic-spacing-fluid-section-compact); }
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
/* The page's one H1 uses typography.h1 as set by Text (Nest Atlas Type
   table, 2026-11-26). Balanced wrapping keeps a single word off the last
   line. */
#hero-heading { text-wrap: balance; }
.hero__copy .lede { max-width: var(--layout-max-width-text); }
.hero__copy .button-row, .product__copy .button-row { justify-self: stretch; }
.hero__art {
  position: relative;
  isolation: isolate;
  width: min(100%, var(--space-64) + var(--space-32));
  margin-inline: auto;
}
.hero__hill {
  position: absolute;
  inset: var(--space-4) var(--space-2) 0;
  z-index: var(--z-index-deep);
  background: linear-gradient(145deg, var(--color-background-default), var(--color-brand-primary-200) 75%);
  border-radius: 50% 50% var(--radius-outer) var(--radius-outer) / 72% 72% var(--radius-outer) var(--radius-outer);
}
.hero__picture, .hero__picture img { display: block; width: 100%; }
.hero__placeholder { aspect-ratio: 384 / 338; }
@media ${desktop} {
  .hero__grid {
    grid-template-columns: minmax(0, 3fr) minmax(0, 2fr);
    gap: var(--space-8);
  }
}
@media ${wide} {
  .hero__grid { grid-template-columns: minmax(0, 2fr) minmax(0, 1fr); }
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
.img-slot__name { font-size: var(--typography-body-s-size); font-weight: var(--typography-body-s-weight); line-height: var(--typography-body-s-line); }
.img-slot--img { padding: 0; border: 0; background: none; }
.img-slot--img img { width: 100%; height: 100%; object-fit: contain; }
.icon-slot { width: var(--space-24); }
`

const cards = `
.grid-3 { display: grid; gap: var(--space-6); list-style: none; }
@media ${tablet} {
  .grid-3 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media ${desktop} {
  .grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.grid-3 > li, .service-grid > li { display: grid; }
.grid-3 > li > .ds-surface, .service-grid > li > .ds-surface { height: 100%; }

/* Services: three cards. Phones stack them. From 768 to 1023px a third
   column would leave about 15 characters a line, so each card takes a full
   row with the icon beside the text. Three across from 1024px. */
.service-grid { display: grid; gap: var(--space-6); list-style: none; }
.service { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; }
.service__text { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; }
@media ${tablet} and ${below(breakpoints.desktop)} {
  .service { grid-template-columns: auto minmax(0, 1fr); column-gap: var(--space-6); align-items: start; }
}
@media ${desktop} {
  .service-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}

.product { display: grid; gap: var(--semantic-spacing-fluid-content-block); align-items: center; }
.product__art {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: var(--layout-max-width-text);
  justify-self: center;
  padding: var(--space-5);
}
.product__figure { position: relative; aspect-ratio: 4 / 3; }
.product__figure .img-slot { position: absolute; overflow-wrap: anywhere; }
.product__figure .product__browser { inset: 0 auto auto 8%; width: 84%; }
.product__browser .img-slot__label { align-self: start; }
.product__figure .product__shapes { bottom: 0; inset-inline-start: 0; width: 34%; }
.product__figure .product__cursor { bottom: 2%; inset-inline-end: 0; width: 24%; }
.product__copy { display: grid; gap: var(--space-6); justify-items: start; }
.skill-chip-list { display: flex; flex-wrap: wrap; gap: var(--semantic-spacing-inline-sm); list-style: none; }
.skill-chip-list > li { min-width: 0; }
.skill-chip {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  vertical-align: top;
  padding: var(--space-1) var(--space-3);
  border: var(--border-width-hairline) solid transparent;
  border-radius: var(--radius-full);
  background-color: var(--color-background-subtle);
  color: var(--color-text-primary);
  font-family: var(--fonts-body);
  font-size: var(--typography-body-s-size);
  font-weight: var(--typography-body-s-weight);
  line-height: var(--typography-body-s-line);
  overflow-wrap: anywhere;
}
.skill-chip[data-variant="filled"] {
  background-color: var(--color-background-inverseBrand);
  color: var(--color-text-onDark);
}
@media ${tablet} { .product { grid-template-columns: 1fr 1fr; } }

.steps { display: grid; gap: var(--space-8); list-style: none; }
.step { display: grid; gap: var(--space-3); align-content: start; }
.step__number { font-family: var(--typography-eyebrow-font); font-size: var(--typography-eyebrow-size); font-weight: var(--typography-eyebrow-weight); line-height: var(--typography-eyebrow-line); letter-spacing: var(--letter-spacing-eyebrow); text-transform: uppercase; color: var(--color-brand-primary-700); }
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

.plan { display: grid; gap: var(--semantic-spacing-stack-default); height: 100%; grid-template-rows: auto auto auto 1fr auto auto; }
.plan__badges { display: flex; flex-wrap: wrap; gap: var(--semantic-spacing-inline-sm); }
.plan__badges:empty { display: none; }
.plan__heading { display: grid; gap: var(--space-2); }
/* Surface sets its own border inline, so the stronger edge is an outline
   drawn exactly over it. */
.plan-card--recommended > .ds-surface { outline: var(--border-width-hairline) solid var(--color-border-strong); outline-offset: calc(-1 * var(--border-width-hairline)); }
.feature-list { display: grid; gap: var(--space-2); list-style: none; align-content: start; }
.feature-list li { display: flex; gap: var(--space-2); align-items: flex-start; }
.feature-list .ds-icon { margin-top: var(--space-1); color: var(--color-brand-primary-700); }
.plans__extras, .services__note { margin-top: var(--space-6); }
.plans__note { margin-top: var(--space-4); }

.project { display: grid; gap: var(--semantic-spacing-stack-default); justify-items: start; align-content: start; }

.quote { margin: 0; display: grid; gap: var(--space-4); height: 100%; grid-template-rows: 1fr auto; }
.quote blockquote { margin: 0; color: var(--color-text-secondary); font-size: var(--typography-sub-size); line-height: var(--typography-sub-line); }
.quote figcaption { display: grid; gap: var(--space-2); }
.quote__name { font-weight: var(--typography-sub-weight); color: var(--color-text-secondary); }
.quote__project { font-size: var(--typography-body-s-size); line-height: var(--typography-body-s-line); }

/* Testimonials: heading beside one review at a time in a lavender card
   (--services-surfaces-lavender, this page's own token). On it, text is
   text.secondary or text.primary only; muted and sage text fail contrast.
   One column until desktop. */
.testimonials { display: grid; gap: var(--space-8); align-items: center; }
.testimonials__intro { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; max-width: var(--layout-max-width-text); }
.testimonials__card {
  display: grid;
  gap: var(--space-6);
  min-width: 0;
  padding: var(--semantic-spacing-inset-card);
  border-radius: var(--radius-outer);
  background-color: var(--services-surfaces-lavender);
  color: var(--color-text-primary);
}
.testimonials__track {
  display: flex;
  /* Room between reviews, so two never touch while one slides in. */
  gap: var(--space-8);
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  border-radius: var(--radius-small);
}
/* The scrollbar goes only once the buttons are there to replace it. */
[data-ready] > .testimonials__track { scrollbar-width: none; }
[data-ready] > .testimonials__track::-webkit-scrollbar { display: none; }
.testimonials__track:focus { outline: none; }
.testimonials__track:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.testimonials__slide { flex: 0 0 100%; min-width: 0; display: grid; scroll-snap-align: start; scroll-snap-stop: always; }
.testimonials__slide .quote blockquote { align-self: center; font-family: var(--fonts-display); font-size: var(--typography-h3-size); font-weight: var(--typography-h3-weight); line-height: var(--typography-h3-line); }
.testimonials__slide .quote p { margin: 0; }
.testimonials__controls { display: flex; align-items: center; gap: var(--space-3); }
.testimonials__controls[hidden] { display: none; }
.testimonials__count { margin: 0 auto 0 0; font-size: var(--typography-body-s-size); line-height: var(--typography-body-s-line); }
@media ${tablet} {
  .testimonials__card { padding: var(--semantic-spacing-inset-hero); }
}
@media ${desktop} {
  .testimonials { grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr); gap: var(--space-12); }
}
@media (prefers-reduced-motion: no-preference) {
  .testimonials__track { scroll-behavior: smooth; }
}
`

const faq = `
.faq { display: grid; gap: var(--space-3); }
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
  cursor: pointer;
  list-style: none;
}
.faq summary::-webkit-details-marker { display: none; }
@media (hover: hover) {
  .faq summary:hover { background-color: var(--color-brand-primary-100); }
}
.faq summary:active { background-color: var(--color-brand-primary-200); }
.faq summary:focus { outline: none; }
.faq summary:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
/* The chevron turns when open. With Motion (pageMotion.ts) it turns on the
   text spring with the rotate property instead. */
:root:not([data-motion]) .faq details[open] summary .ds-icon { transform: rotate(180deg); }
@media (prefers-reduced-motion: no-preference) {
  :root:not([data-motion]) .faq summary .ds-icon { transition: ${transitionOf(["transform"])}; }
}
.faq__answer { padding: 0 var(--space-6) var(--space-6); color: var(--color-text-primary); }
.faq__answer p { max-width: var(--layout-max-width-text); }
`

const form = `
.form-submit { display: grid; gap: var(--space-4); }
/* Cloudflare's Turnstile box, filled by its script. Takes no row in the
   form's grid until it renders. */
.form-turnstile:empty { display: none; }
/* The plan a visitor asked about: a quiet line with a remove button, not a field. */
.form-plan {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  margin: 0;
  padding: var(--space-1) var(--space-1) var(--space-1) var(--space-4);
  border-radius: var(--radius-control);
  background-color: var(--color-brand-primary-100);
  color: var(--color-text-secondary);
}
/* The chosen plan keeps the line's weight: the Type table has no bold. */
.form-plan strong { font-weight: inherit; }
.form-plan__remove {
  flex: none;
  display: inline-grid;
  place-items: center;
  width: var(--size-touch-target);
  height: var(--size-touch-target);
  padding: 0;
  border: 0;
  border-radius: var(--radius-control);
  background: none;
  color: inherit;
  cursor: pointer;
}
.form-plan__remove:focus { outline: none; }
.form-plan__remove:focus-visible { outline: var(--outline-focus-ring); outline-offset: calc(-1 * var(--border-width-strong)); }
@media (hover: hover) {
  .form-plan__remove:hover { background-color: var(--color-brand-primary-200); }
}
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

.site-footer { padding-bottom: var(--space-10); background-color: var(--color-background-inverseBrand); color: var(--color-text-onDark); }
@media ${belowTablet} {
  /* Room under the footer, so the fixed CTA never covers its last line. */
  .site-footer { padding-bottom: calc(var(--space-10) + var(--space-16)); }
}
.site-footer__inner {
  display: grid;
  gap: var(--space-4);
  padding-top: var(--space-8);
  border-top: var(--border-width-hairline) solid var(--color-brand-primary-800);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
}
.site-footer__row {
  display: grid;
  justify-items: start;
  align-items: center;
  gap: var(--space-2);
}
.site-footer__row > .ds-link { padding-block: var(--space-1); }
.site-footer__row .studio-logo:focus-visible,
.site-footer__birds:focus-visible {
  outline: var(--outline-focus-ring-on-dark);
  outline-offset: var(--outline-focus-offset);
}
.site-footer__credit {
  display: grid;
  gap: var(--space-1);
  font: var(--typography-caption-weight) var(--typography-caption-size)/var(--typography-caption-line) var(--typography-caption-font);
  color: var(--color-brand-primary-300);
}
.site-footer__birds {
  padding: 0;
  border: 0;
  background: none;
  color: var(--color-text-onDark);
  font: inherit;
  text-decoration: underline;
  text-underline-offset: var(--outline-focus-offset);
  cursor: pointer;
}
.site-footer__popover {
  display: none;
  position: fixed;
  inset: auto;
  margin: 0;
  padding: 0;
  width: min(var(--space-64), 100vw - 2 * var(--layout-gutter-mobile));
  border: 0;
  border-radius: var(--radius-container);
  background: var(--color-background-default);
  box-shadow: var(--elevation-card);
  overflow: hidden;
}
.site-footer__popover:popover-open { display: block; }
/* The sparkle sits inside the card's top corner, on the light top of the
   photo. Across the card's edge, as on the About photo, half of it would
   fall on the dark footer, where brand.accent.default is 1.59:1. */
.site-footer__popover .about__decorations { z-index: 1; }
.site-footer__popover .about-deco--sparkle { top: var(--space-3); left: var(--space-3); }
.site-footer__popover img {
  width: 100%;
  max-height: calc(100dvh - 2 * var(--layout-gutter-mobile));
  object-fit: contain;
}
.site-footer__birds-placeholder { aspect-ratio: 4 / 3; }
@media ${tablet} {
  .site-footer__row {
    grid-template-columns: auto minmax(0, 1fr) auto auto auto;
    column-gap: var(--space-8);
  }
}
`

// Recent work: the cards as dialog triggers and the project preview dialog
// (native <dialog>, opened by src/scripts/previewDialog.ts). The About
// dialog uses the same one.
const preview = `
/* Cards: the title is a button whose ::after covers the whole card. */
.work-card { position: relative; }
.work-card__trigger {
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: start;
  cursor: pointer;
}
.work-card__trigger::after { content: ""; position: absolute; inset: 0; border-radius: var(--radius-container); }
.work-card__trigger:focus { outline: none; }
.work-card__trigger:focus-visible::after { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.work-card__cue {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  min-height: var(--size-touch-target);
  color: var(--color-brand-primary-700);
  text-decoration: underline;
  text-decoration-thickness: var(--border-width-hairline);
  text-underline-offset: var(--text-decoration-offset);
}
@media (hover: hover) {
  .work-card:hover .work-card__cue { color: var(--color-brand-primary-900); text-decoration-thickness: var(--border-width-strong); }
}

/* The page behind does not scroll while a dialog is open. */
html:has(dialog.work-preview[open]) { overflow: hidden; }

/* Dialog. Phones: a full screen sheet. Tablet and up: a centred panel. */
dialog.work-preview {
  width: 100%;
  max-width: 100%;
  height: 100dvh;
  max-height: 100dvh;
  margin: 0;
  padding: 0;
  border: 0;
  background-color: var(--color-background-default);
  color: var(--color-text-primary);
  font-family: var(--fonts-body);
  overflow: hidden;
}
dialog.work-preview[open] { display: flex; flex-direction: column; }
dialog.work-preview::backdrop {
  background-color: color-mix(in srgb, var(--color-background-inverse) calc(var(--effects-opacity-subtle) * 100%), transparent);
  backdrop-filter: var(--effects-backdrop-blur-sm);
}
.work-preview__top {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding: var(--space-3) var(--layout-gutter-mobile);
  border-bottom: var(--border-width-hairline) solid var(--color-border-default);
}
.work-preview__badges { display: flex; flex-wrap: wrap; gap: var(--semantic-spacing-inline-sm); min-width: 0; }
.work-preview__body {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  display: grid;
  gap: var(--space-6);
  align-content: start;
  padding: var(--layout-gutter-mobile);
}
.work-preview__media { display: grid; gap: var(--space-3); align-content: start; min-width: 0; }
/* Dialog gallery (2026-11-26): the large image at 4:3 with the whole
   composition shown (object-fit: contain from .img-slot--img), a counter
   and title under it, then one row of up to five thumbnails. */
.work-gallery { display: grid; gap: var(--space-3); min-width: 0; }
.work-gallery__figure { display: grid; gap: var(--space-2); margin: 0; }
.work-gallery__frame { aspect-ratio: 4 / 3; border-radius: var(--radius-container); }
.work-gallery__caption {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1) var(--space-3);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
  color: var(--color-text-secondary);
}
.work-gallery__count { font-variant-numeric: tabular-nums; }
.work-gallery__thumbs {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: var(--space-2);
  margin: 0;
  padding: 0;
  list-style: none;
}
.work-gallery__thumb {
  display: block;
  width: 100%;
  min-height: var(--size-touch-target);
  padding: 0;
  overflow: hidden;
  aspect-ratio: 4 / 3;
  border: var(--border-width-hairline) solid var(--color-border-default);
  border-radius: var(--radius-small);
  background: none;
  cursor: pointer;
}
.work-gallery__thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
.work-gallery__thumb:hover { border-color: var(--color-border-strong); }
/* The shown image: a strong border, not colour alone (the thick frame is
   the cue). */
.work-gallery__thumb[aria-current="true"] {
  border: var(--border-width-strong) solid var(--color-brand-primary-700);
}
.work-gallery__thumb:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.work-preview__copy { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; min-width: 0; }
.work-preview__copy p, .work-preview__copy h2, .work-preview__copy h3 { margin: 0; }
.work-preview__block { display: grid; gap: var(--space-2); }
.work-preview__cta { margin-top: var(--space-2); }


@media ${tablet} {
  dialog.work-preview {
    width: min(100% - 2 * var(--layout-gutter-tablet), var(--layout-max-width-content));
    height: fit-content;
    max-height: calc(100dvh - 2 * var(--layout-gutter-tablet));
    margin: auto;
    border: var(--border-width-hairline) solid var(--color-border-default);
    border-radius: var(--radius-outer);
    box-shadow: var(--elevation-modal);
  }
  .work-preview__top { padding: var(--space-4) var(--semantic-spacing-inset-card); }
  .work-preview__body {
    grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr);
    gap: var(--space-8);
    padding: var(--semantic-spacing-inset-card);
  }
}
/* Project tags in the dialog: in the top bar from 768px up, under the
   title on phones (one copy displayed at a time). */
.work-preview__tags--title { display: none; }
@media ${belowTablet} {
  .work-preview__tags--bar { display: none; }
  .work-preview__tags--title { display: block; }
}
@media ${belowTablet} {
  /* Phones: the call to action fills the sheet width. */
  .work-preview__cta .ds-button { width: 100%; }
}

@media (prefers-reduced-motion: no-preference) {
  dialog.work-preview[open] { animation: panel-in var(--motion-duration-normal) var(--motion-easing-ease-out); }
}

/* Recent work cards keep one structure, so a row stays level without extra
   padding: image, title on one line, category, outcome, then the cue pinned
   to the bottom edge. Text lengths are set in src/data/projects.ts. */
.work-card > .ds-surface { display: grid; }
.project--card { grid-template-rows: auto auto auto 1fr auto; height: 100%; }
.project--card .img-slot { width: 100%; }
.work-card__description { display: grid; align-content: start; gap: var(--space-2); }
.work-card__cue { align-self: end; font-weight: var(--typography-sub-weight); }
/* A project's categories (one to three badges, 2026-11-26): one row on a
   phone card, wrapping only if a longer category is ever added. */
.project-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--semantic-spacing-inline-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}
@media (hover: hover) and (prefers-reduced-motion: no-preference) {
  .work-card .img-slot img { transition: transform var(--motion-duration-normal) var(--motion-easing-ease-out); }
  .work-card:hover .img-slot img { transform: scale(var(--effects-scale-active)); }
}
.work-preview__cta { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-3) var(--space-6); }

/* Recent work carousel (Fernanda, 2026-11-26; option A 2026-11-26): flat.
   The track starts one page gutter from the window's left edge, so there is
   content on the left from the start, and runs on to the right edge, where
   the last visible card is cut so it reads as a carousel:
     phones   one card at 80% of the width, the next one peeking in
     tablet   one and a half cards
     desktop  as many 30rem cards as fit, the last one cut (about 2.75 at
              1440px)
   On wide screens the first card starts left of the heading, not in line
   with it (accepted with option A). The heading and controls stay on the
   content column. Widths come from the carousel's width: 100% is the
   track's inner width, so 100% plus both edges is the whole carousel. The
   carousel is not a size container (2026-11-26), so its heading and card
   titles scale against the window like every other section. The
   track ends one gutter after the last card, so it never scrolls into
   empty space; the script treats that end as the last card's stop. No 3D:
   planned after launch.
   Grid areas: phones heading, cards, controls. From 768px up the controls
   share the heading's row on the right, which keeps them above the fold
   at 1440 x 900. In the markup they come before the cards. */
.work-carousel {
  display: grid;
  grid-template-areas: "head" "track" "nav";
}
.work-carousel__head { grid-area: head; }
/* Phones: the controls sit centred under the cards. */
.work-carousel__nav { grid-area: nav; margin-top: var(--space-4); display: flex; justify-content: center; }
.work-carousel__track {
  grid-area: track;
  --work-gutter: var(--layout-gutter-mobile);
  --work-edge: var(--work-gutter);
  --work-gap: var(--space-4);
  --work-card-w: calc(0.8 * (100% + 2 * var(--work-edge)));
  display: flex;
  gap: var(--work-gap);
  margin: 0;
  padding: var(--space-2) var(--work-edge);
  scroll-padding-inline-start: var(--work-edge);
  list-style: none;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
}
.work-carousel__track > .work-card { flex: 0 0 var(--work-card-w); min-width: 0; display: grid; scroll-snap-align: start; scroll-snap-stop: always; }
.work-carousel__track > .work-card > .ds-surface { height: 100%; }
/* The scrollbar goes only once the buttons are there to replace it. */
[data-ready] > .work-carousel__track { scrollbar-width: none; }
[data-ready] > .work-carousel__track::-webkit-scrollbar { display: none; }
.work-carousel__track:focus { outline: none; }
.work-carousel__track:focus-visible { outline: var(--outline-focus-ring); outline-offset: calc(-1 * var(--space-1)); }
/* Controls: previous, the counter, next, together on the content edge. */
.work-carousel__controls { display: flex; align-items: center; gap: var(--space-3); }
.work-carousel__controls[hidden] { display: none; }
.work-carousel__count {
  margin: 0;
  min-width: 4.5em;
  text-align: center;
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
  font-variant-numeric: tabular-nums;
}
@media ${tablet} {
  .work-carousel { grid-template-areas: "head" "track"; }
  /* Same row as the heading; the heading's bottom margin is matched so the
     controls centre on the heading line. Only the buttons take clicks. */
  .work-carousel__nav {
    grid-area: head;
    margin-top: 0;
    padding-bottom: var(--semantic-spacing-fluid-section-compact);
    display: flex;
    align-items: center;
    justify-content: flex-end;
    pointer-events: none;
  }
  .work-carousel__controls { pointer-events: auto; }
  .work-carousel__track {
    --work-gutter: var(--layout-gutter-tablet);
    --work-gap: var(--space-6);
    --work-card-w: calc((100% + var(--work-edge) - var(--work-gap)) / 1.5);
  }
}
@media ${desktop} {
  .work-carousel__track {
    --work-gutter: var(--layout-gutter-desktop);
    --work-card-w: min(30rem, calc((100% + var(--work-edge) - 2 * var(--work-gap)) / 2.5));
    /* .container's own gutter grows on wide screens; the track keeps the
       page gutter so the first card starts near the window edge. */
  }
}
@media (prefers-reduced-motion: no-preference) {
  .work-carousel__track { scroll-behavior: smooth; }
}
`

// About: a photo beside a short intro, with two tags and a sparkle on the
// photo. The decorations use transform and opacity only; one
// IntersectionObserver in index.astro marks the figure once it is on
// screen, and nothing moves with reduced motion. The footer's birds popover
// reuses the sparkle: it plays the same arrival and drift each time the
// popover opens (hover, keyboard focus or tap), because a closed popover
// is display: none and the animation starts again on open. Its entrance is
// its own, softer one (sparkle-grow and sparkle-fade), then the same drift. The slow drift has no
// token of its own: it is a multiple of motion.duration.loop.
const aboutSection = `
.about { display: grid; gap: var(--space-8); align-items: center; }
.about__figure { position: relative; max-width: calc(var(--layout-max-width-text) / 2); }
/* The photo: one file, cropped by screen width so it never fills a phone
   screen. 4:3 while the section is stacked (below 768px), and the whole
   4:5 portrait once it sits beside the text. Fernanda chose 4:3 over 16:9
   for small phones (2026-11-13). The crop is anchored on the face, which
   is right of centre and in the top third of the photograph. */
.about__photo { position: relative; aspect-ratio: 4 / 3; }
.about__photo img { position: absolute; inset: 0; object-fit: cover; object-position: 54% 6%; }
.about__copy { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; max-width: var(--layout-max-width-text); }
/* Phones: a small portrait, so the text is on the first screen. */
.about-dialog__photo { max-width: var(--space-32); }

/* Decorations sit on the corners and edges; the middle of the photo stays clear. */
.about__decorations { position: absolute; inset: 0; pointer-events: none; }
.about-deco { position: absolute; display: block; }
/* Below 1024px the photo is either a wide crop filled by the face or a
   small portrait, so the tags sit across the card's top and bottom edges,
   on the blush frame, not on the photo. */
.about-deco--top-end { top: calc(-1 * var(--space-4)); right: calc(-1 * var(--space-3)); }
.about-deco--bottom-start { bottom: calc(-1 * var(--space-4)); left: calc(-1 * var(--space-3)); }
.about-deco--tag {
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius-full);
  background-color: var(--color-background-default);
  color: var(--color-text-secondary);
  box-shadow: var(--elevation-modal);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
  font-weight: var(--typography-body-s-weight);
  white-space: nowrap;
}
.about-deco--sparkle { top: calc(-1 * var(--space-4)); left: var(--space-6); color: var(--color-brand-accent-default); }

@keyframes figure-drift {
  from { translate: 0 0; }
  to { translate: 0 calc(-1 * var(--space-2)); }
}
@keyframes cursor-drift {
  from { translate: 0 0; }
  to { translate: 0 calc(-1 * var(--space-1)); }
}
@keyframes about-arrive {
  from { opacity: 0; scale: 0.9; }
}
/* The birds popover sparkle's entrance: softer than about-arrive. It grows
   from 0.6 on the ease out curve while it fades in on ease in out, so it
   is not fully visible in the first frames. */
@keyframes sparkle-grow {
  from { scale: 0.6; }
}
@keyframes sparkle-fade {
  from { opacity: 0; }
}
@media (prefers-reduced-motion: no-preference) {
  /* Hidden until the figure is on screen, then each piece arrives once and
     keeps a slow drift. Without the script the pieces simply show. */
  [data-about-figure][data-waiting] .about-deco { opacity: 0; }
  [data-about-figure][data-in] .about-deco {
    animation:
      about-arrive var(--motion-duration-deliberate) var(--motion-easing-gentle) backwards,
      figure-drift calc(var(--motion-duration-loop) * 5) var(--motion-easing-ease-in-out) var(--motion-duration-deliberate) infinite alternate;
  }
  [data-drift-figure][data-in] .art-drift {
    animation: figure-drift calc(var(--motion-duration-loop) * 5) var(--motion-easing-ease-in-out) infinite alternate;
  }
  [data-drift-figure][data-in] .product__cursor {
    animation-name: cursor-drift;
    animation-duration: calc(var(--motion-duration-loop) * 3);
  }
  [data-drift-figure][data-in] .art-drift--early { animation-delay: calc(-1 * var(--motion-duration-loop) * 2); }
  [data-drift-figure][data-in] .art-drift--late { animation-delay: calc(-1 * var(--motion-duration-loop) * 4); }
  [data-about-figure][data-in] .about-deco--late { animation-delay: var(--motion-duration-normal), calc(var(--motion-duration-loop) * 2); }
  [data-about-figure][data-in] .about-deco--sparkle { animation-delay: var(--motion-duration-slow), calc(var(--motion-duration-loop) * 3); }
  /* Birds popover: the softer entrance (600ms, deliberate plus fast) after
     the About sparkle's delay, then the About drift. A closed popover is
     display: none, so this plays again on every open. */
  .site-footer__popover:popover-open .about-deco--sparkle {
    animation:
      sparkle-grow calc(var(--motion-duration-deliberate) + var(--motion-duration-fast)) var(--motion-easing-ease-out) var(--motion-duration-slow) backwards,
      sparkle-fade calc(var(--motion-duration-deliberate) + var(--motion-duration-fast)) var(--motion-easing-ease-in-out) var(--motion-duration-slow) backwards,
      figure-drift calc(var(--motion-duration-loop) * 5) var(--motion-easing-ease-in-out) calc(var(--motion-duration-loop) * 3) infinite alternate;
  }
}
@media ${tablet} {
  .about { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); gap: var(--space-12); }
  .about__figure { max-width: none; }
  .about__photo { aspect-ratio: 4 / 5; }
  .about-dialog { grid-template-columns: minmax(0, 0.7fr) minmax(0, 1.3fr); }
  .about-dialog__photo { max-width: none; }
}
@media ${desktop} {
  /* From 1024px the portrait is large enough to leave room around the
     face: the tags move onto the photo's top right and bottom left
     corners. */
  .about-deco--tag.about-deco--top-end { top: var(--space-3); }
  .about-deco--bottom-start { bottom: var(--space-6); }
}
`

// Motion. Only transform and opacity animate, every effect is under 400ms
// (theme.motion durations: smooth 160ms, normal 200ms, slow 350ms)
// apart from the decorative figure drift above. Nothing flashes or tracks
// the scroll position, and the
// headline and call to action are never hidden or delayed. Everything sits
// inside prefers-reduced-motion: no-preference: with reduced motion the
// page is static and every state change is instant.
//
// 1. Interactive states: buttons and plan cards on hover and press, the
//    accordion opening and closing, the
//    form's sent, ready and failed panels, the sticky bar.
// 2. Decoration: the hero picture fades and rises once on load.
//
// With Motion loaded (data-motion on <html>, src/scripts/pageMotion.ts),
// Motion takes over the interactive states and adds the scroll reveals of
// the service cards, steps and testimonials and the step lines. The rules
// here stay as the fallback before it loads and if it never does.
const motion = `
@keyframes rise-in {
  from { opacity: var(--effects-opacity-subtle); transform: translateY(var(--space-3)); }
}
@keyframes panel-in {
  from { opacity: 0; transform: translateY(var(--space-2)); }
}
@media (prefers-reduced-motion: no-preference) {
  /* Buttons and plan cards: hover and press come from Motion
     (pageMotion.ts, motionKit.ts) once it has loaded and set data-motion on
     <html>. Until then, and if it never loads, these CSS rules give the
     same feedback: buttons lift a little on hover and the Button's own
     pressed scale applies. */
  @media (hover: hover) {
    :root:not([data-motion]) .ds-button:not(:disabled):not([aria-busy="true"]):hover:not(:active) { transform: scale(var(--effects-scale-active)); }
  }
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

}
`

export const siteCSS = base + header + hero + imageSlot + cards + faq + form + sticky + dark + preview + aboutSection + systemIconCSS + motion

// The privacy page only (/privacy). Passed to BaseLayout by privacy.astro,
// so the home page does not carry it. A reading width column, one H1, and
// short sections stacked with the token spacing.
export const privacyCSS = `
.site-header__back .ds-link {
  display: inline-flex;
  align-items: center;
  min-height: var(--size-touch-target);
}
.privacy { display: grid; gap: var(--semantic-spacing-stack-loose); }
.privacy > * { max-width: var(--layout-max-width-text); }
.privacy h1 { text-wrap: balance; }
.privacy__intro, .privacy__section { display: grid; gap: var(--semantic-spacing-stack-default); }
.privacy__updated { color: var(--color-text-muted); }
`

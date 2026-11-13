// PROTOTYPE ONLY: styles for the project preview dialog prototype. Token
// variables only, the same way as src/styles/site.ts. Loaded only by
// src/pages/prototype/[name].astro.

import { breakpoints, below, px } from "../../design-system/DesignSystem/Tokens.tsx"

const tablet = `(min-width: ${px(breakpoints.tablet)})`
const belowTablet = below(breakpoints.tablet)

export const workPreviewCSS = `
/* Prototype bar: says what this page is and switches the two layouts. */
.proto-bar {
  background-color: var(--color-brand-primary-100);
  color: var(--color-text-secondary);
  border-bottom: var(--border-width-hairline) solid var(--color-border-default);
  font-size: var(--typography-body-s-size);
  line-height: var(--typography-body-s-line);
}
.proto-bar__inner { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-6); padding-block: var(--space-3); }
.proto-bar p { margin: 0; }
.proto-bar fieldset { display: flex; flex-wrap: wrap; align-items: center; gap: var(--space-2) var(--space-4); margin: 0; padding: 0; border: 0; }
.proto-bar legend { float: left; padding: 0; margin-inline-end: var(--space-4); font-weight: var(--typography-emphasis-weight); }
.proto-bar label { display: inline-flex; align-items: center; gap: var(--space-2); min-height: var(--size-touch-target); cursor: pointer; }
.proto-bar input { accent-color: var(--color-brand-primary-700); }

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
.work-preview__copy { display: grid; gap: var(--semantic-spacing-stack-default); align-content: start; min-width: 0; }
.work-preview__copy p, .work-preview__copy h2, .work-preview__copy h3 { margin: 0; }
.work-preview__block { display: grid; gap: var(--space-2); }
.work-preview__cta { margin-top: var(--space-2); }

/* Gallery layout only: three thumbnails and a counter under the image. */
.work-preview__thumbs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--space-2); }
.work-preview__thumb {
  display: block;
  min-height: var(--size-touch-target);
  padding: 0;
  border: var(--border-width-strong) solid transparent;
  border-radius: var(--radius-card);
  background: none;
  overflow: hidden;
  cursor: pointer;
}
.work-preview__thumb img { display: block; width: 100%; height: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
.work-preview__thumb[aria-current="true"] { border-color: var(--color-border-strong); }
.work-preview__thumb:focus { outline: none; }
.work-preview__thumb:focus-visible { outline: var(--outline-focus-ring); outline-offset: var(--outline-focus-offset); }
.work-preview__count { margin: 0; font-size: var(--typography-body-s-size); line-height: var(--typography-body-s-line); }
[data-preview-mode="single"] [data-gallery-only] { display: none; }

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
@media ${belowTablet} {
  /* Phones: the call to action fills the sheet width. */
  .work-preview__cta .ds-button { width: 100%; }
}

@media (prefers-reduced-motion: no-preference) {
  dialog.work-preview[open] { animation: panel-in var(--motion-duration-normal) var(--motion-easing-ease-out); }
}
`

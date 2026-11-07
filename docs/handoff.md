# Handoff

Read this first in every session. It says what the project is, what is
done, what was decided, the rules, and the work left in phases. Design
decisions and their checks live in [CHANGELOG.md](../CHANGELOG.md); this
file points to them instead of repeating them.

## 1. Identifiers

- Repo: `/Users/fernandanauata/Developer/neighborhood-landing`, branch
  `main`. Astro with static output, React only for the design system atoms.
- Commands: `npm run dev`, `npm run build` (fails on placeholders),
  `npm run build:preview` (reports placeholders only), `npm run check`.
- Design system: a copy of Portfolio-framer lives in `src/design-system`.
  How it syncs: [src/design-system/SYNC.md](../src/design-system/SYNC.md).
- Figma file: Fernanda Design System,
  https://www.figma.com/design/egXhM5Pwk1B54JuWS4FXG6 (from
  `Portfolio-framer/docs/figma-sync.md`).
- Figma phase 8 frame (services cards row): **GAP, the frame does not
  exist yet.** Add its node link here once it does.
- Image slots: the table in [IMAGES.md](../IMAGES.md), such as `hero-shop`,
  `icon-websites`, `project-1` to `project-3`, `product-teams`.
- Form endpoint: env var `PUBLIC_FORM_ENDPOINT` (unset, see Deferred).

## 2. What already exists

Sections, in page order, all in `src/components/sections/Sections.tsx`:

1. `SiteHeader` (with `StickyCta` on phones)
2. `Hero`
3. `Services` (`#services`, four cards: Websites and three more)
4. `RecentWork` (`#work`, three project cards)
5. `ProductTeams` (the secondary path to product and app work)
6. `HowItWorks` (`#how-it-works`, steps)
7. `Plans` (`#plans`)
8. `Testimonials` (`#testimonials`)
9. `Questions` (`#questions`, FAQ)
10. `ContactIntro` and the contact form (`ContactForm.tsx`, `RadioCards.tsx`)
11. `SiteFooter`

- Copy and data: `src/data/content.ts`, `projects.ts`, `testimonials.ts`,
  `images.ts`, `tokenOverrides.ts` (empty on purpose).
- Motion: `src/scripts/pageMotion.ts`, `motionKit.ts`, `springs.ts`.
- Checks: `check:tokens`, `check:contrast`, `check:sync`, `check:springs`,
  `typecheck` (all in `npm run check`), and `check:placeholders`, which runs
  inside `npm run build`. What each checks: [README.md](../README.md#checks).

## 3. Decisions already made

Each one is in CHANGELOG.md with its reasons and checks.

- Contrast passes AA with the design system's own values, no token
  overrides (2026-11-07 second round, "Token overrides back to the design
  system values").
- One call to action, "Tell me about your business", mobile first
  (2026-11-07, "Call to action wording and placement").
- Radio card form, with App or product design as the sixth card
  (2026-11-07 "Form and radio cards"; second round "Sixth radio card").
- Header stays on one row from 768 to 1279px with a Menu button (second
  round).
- Without an endpoint the form shows "Your message is ready" with a copy
  button and never claims it was sent (open items, "Form service").
- Springs: no bounce for text, 0.15 for shapes, settled within 400ms;
  nothing moves with reduced motion (third round, "Springs" and "Reduced
  motion").
- The build guard that blocks placeholders stays.

## 4. Rules

- After every change, add a dated CHANGELOG.md entry and keep its "Open
  items for Fernanda" current (also in CLAUDE.md).
- Copy is direct and human. No dashes of any kind in page copy.
- Claude proposes options; Fernanda approves. Nothing lands without her yes.
- The services cards row must be settled here before Figma phase 8 diffs
  against it. Do it early (phase 2).
- Never edit `src/design-system` directly; changes go to Portfolio-framer
  and sync back.
- Add a token override only when group 1 of `npm run check:contrast` fails.
- Run `npm run check` before every commit. Claude commits on a branch;
  Fernanda fast forwards it into `main`.
- Respect reduced motion.

## 5. Phases

One session each. Page goal, used from phase 1 on:

> Get small business owners in Vancouver to send me a message about a
> website or logo, by showing what I offer, how it works, what it costs,
> and that past clients trust me. Product and app work is a secondary path
> to my portfolio.

Fill in the three meter columns at the end of each session.

| # | Phase | Estimate | Actual context growth | 5 hour meter change | Weekly meter change | Check | Done criteria |
|---|---|---|---|---|---|---|---|
| 0 | Write this file and the CLAUDE.md "Reference files" section | ~15k | Not measured | Not measured | Not measured | Every link in this file resolves; `npm run check` | This file and the CLAUDE.md section exist, Fernanda approved them |
| 1 | Structure audit: keep, cut, merge or reorder each section against the page goal. No copy. | ~30k | | | | Each section has a verdict tied to the page goal | Fernanda decided every section; the order is recorded here |
| 2 | First end to end test: finish the services cards row | ~40k | | | | Check at 375 and 1440px; `npm run check`; `node scripts/check-placeholders.mjs` shows no services slot | Final copy, real icons, working links if the row gets any; Figma phase 8 can diff against it |
| 3 | Copy for the other sections, 2 or 3 per session | ~35k a session | | | | `npm run check`; no dashes in copy; 375 and 1440px | Fernanda approved the copy for those sections |
| 4 | Real images, as Fernanda delivers them | ~20k a batch | | | | `npm run build` passes for those slots; no layout shift at 375 and 1440px | Every delivered slot has its final file |
| 5 | Real project links and a guard against `href="#"`, once case studies exist | ~25k | | | | The guard fails on `#` and passes with real links | Every project card links to its case study |

## 6. Deferred until launch

Not planned now. Pick these up at launch.

- Form service and backend (`PUBLIC_FORM_ENDPOINT`)
- Hosting and staging
- The launch checklist in [README.md](../README.md#launch-checklist)
- Real device testing (iPhone Safari, Android, Reduce Motion)
- Optional: moving the springs into Portfolio-framer motion tokens

## 7. Open issues

The live list is "Open items for Fernanda" at the top of
[CHANGELOG.md](../CHANGELOG.md). Not caught by any check today: project
links set to `#` (phase 5 adds the guard).

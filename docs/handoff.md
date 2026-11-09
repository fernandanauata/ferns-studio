# Handoff

Read this first in every session. It says what the project is, what is
done, what was decided, the rules, and the work left in phases. Design
decisions and their checks live in [CHANGELOG.md](../CHANGELOG.md); this
file points to them instead of repeating them.

## Next session: starting point after 2026-11-09

Phase 3 session 4 ran on 2026-11-09 (row 2 below). Done: plan prices,
"Best for" lines, turnaround and inclusions; the "Placeholder" badges are
off; "Best value" on Website and brand; the line under the plans; prices
stored once (`startingPrice`) and reused in the cost answer; the cost,
deposit, project length and file ownership answers; the optional budget
question in the contact form. Fernanda widened the scope past row 2 on
purpose (badge, line under the plans, one price source, budget field).

Still blocked on Fernanda from row 2, and the only copy placeholders left:

- **Rounds of changes** for Website and for Website and brand. Logo and
  brand is 2 rounds (recorded beside the answer in `src/data/content.ts`).
  Once both numbers are in, write the "How many rounds of changes are
  included?" answer.
- **Contact reply time** (`contact.replyTime`).

Next session starts with these two facts if Fernanda has them (a short
session, well under ~35k), then row 3. Otherwise start at row 3.

Ordered by what unblocks the most. Estimates come from the phase table in
section 5 (the handoff has no separate multipliers; items outside that
table say so). **Blocked** means Claude cannot start until Fernanda
delivers the item named.

| # | Work | Estimate | Blocked on Fernanda | Prepare tonight |
|---|---|---|---|---|
| 1 | Fill the usage meters for phases 1, 2 and 3 (sessions 1 to 3), section 5 | none (Fernanda's own step) | **Yes: usage meters** | Read the 5 hour and weekly meters |
| 2 | Phase 3 session 4: facts into plain wording. **Done 2026-11-09** except two facts: rounds of changes (Website, Website and brand) and the contact reply time | ~35k (one phase 3 session) | **Yes: two facts left** | Rounds of changes for Website and for Website and brand; reply time |
| 3 | Close phase 2: the three services icons are in (2026-11-09). Left: rerun the phase 2 check at 375 and 1440px | ~10k | No | Nothing |
| 4 | Phase 4: all delivered art is in, alt text approved (2026-11-09); the favicon is the 32px PNG by Fernanda's choice. Left: layout shift check at 375 and 1440px | ~5k | No | Nothing |
| 5 | Figma phase 8: services row frame, then add its link to section 1 | Not in the phase table | **Yes: icons** (row must be final) and the Figma file moved out of Drafts | Move the Figma file into a team project |
| 6 | Phase 5: Recent work is back (2026-11-09). Left: the copy and links for each project, alt text for `project-1` to `project-3`, three or four cards (`project-4.webp` has no slot), guard against `href="#"` | ~25k | **Yes: project facts and URLs** | Per project: title, service, problem, what you delivered, link, what the image shows; one intro line |
| 7 | Deferred until launch (section 6): form service, hosting and staging, launch checklist, real device testing, optional springs move | Not in the phase table | **Yes: form service** (pick one, for `PUBLIC_FORM_ENDPOINT`) and **URL** (domain and host); device testing needs Fernanda's phones | Only if launch is near: pick a form service and a domain |

Fernanda's choice (2026-11-08): keep the order as is. Start with row 1,
then work down the list. Nothing dropped.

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
- The Figma file is still in Drafts. Move it into a team project before
  sharing or publishing it.
- Phase 2 status: layout, copy and links are final; the three services
  icons are in (2026-11-09). Rerun the phase 2 check to close it.
- Images (2026-11-09): every slot has its file. The favicon is
  `public/favicon-32.png` by Fernanda's choice, no SVG. Original PNGs sit in `image-sources/`, ignored by
  git. `project-4.webp` exists without a slot.
- Phase 3 status: session 4 (2026-11-09) put Fernanda's facts in; only
  the rounds of changes answer and the contact reply time are left (see
  "Next session"). Earlier notes: sessions 1 to 3 (2026-11-07 and 11-08) done. Copy is
  final for every section. Only Fernanda's facts are left: plan prices,
  "Best for" and turnaround; the four `TODO(Fernanda)` answers in
  Questions; the contact reply time. Session 3 got a blank fact list, so
  none of these went in. Next steps: see "Next session" at the top.
- Figma phase 8 frame (services cards row): **GAP, the frame does not
  exist yet.** Add its node link here once it does. Its atoms exist since
  2026-11-08 (Figma batch 1, page "Atoms": Surface, Text, Eyebrow). The
  row reads, in page order: Text h2 heading, then three flat Surface
  cards, sage, cream, cream, each with an image slot, Text h3 title and
  Text sub body. Figma phase 8 runs after batch 5, and only once this row is final here.
- Image slots: the table in [IMAGES.md](../IMAGES.md), such as `hero-shop`,
  `icon-websites`, `project-1` to `project-3`, `product-teams`.
- Form endpoint: env var `PUBLIC_FORM_ENDPOINT` (unset, see Deferred).

## 2. What already exists

Sections, in page order, all in `src/components/sections/Sections.tsx`.
This order was decided in phase 1; each verdict is tied to the page goal
in section 5.

| # | Section | Background | Verdict (phase 1) | Why, against the page goal |
|---|---|---|---|---|
| 1 | `SiteHeader` (with `StickyCta` on phones) | white | Keep | The one call to action at every scroll depth |
| 2 | `Hero` | gradient | Keep | Says who it is for and where; first call to action |
| 3 | `Services` (`#services`) | light grey | Keep, app card cut | "What I offer": Websites, Logos and branding, Print and marketing. The app card repeated Product teams |
| 4 | `RecentWork` (`#work`, three project cards) | white | **Back on the page** (2026-11-09), with placeholder copy until Fernanda gives the project facts | "Past clients trust me": real examples. Needs titles, service, problem, what was delivered, links and image alt text |
| 5 | `HowItWorks` (`#how-it-works`, steps) | pale sage | Keep | "How it works" |
| 6 | `Plans` (`#plans`) | light grey | Keep | "What it costs" |
| 7 | `Testimonials` (`#testimonials`) | white | Keep | "Past clients trust me", right after the prices |
| 8 | `Questions` (`#questions`, FAQ) | light grey | Keep | Handles objections before the form |
| 9 | `ProductTeams` (secondary path) | pale sage | Keep, moved from after Recent work to before Contact | The secondary path; no longer splits the main sell |
| 10 | `ContactIntro` and the contact form (`ContactForm.tsx`, `RadioCards.tsx`) | dark | Keep | Where the goal is met |
| 11 | `SiteFooter` | dark | Keep | Portfolio link backs up the secondary path |

No two neighbouring sections share a background (Services grey, Recent
work white, How it works pale sage).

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
- Section order and verdicts: section 2 above (2026-11-07 fifth round,
  "Section structure").
- Services has three cards: Websites, Logos and branding, Print and
  marketing. App work lives only in Product teams (fifth round).
- Testimonials (phase 3): no stars and no star text; heading "What my
  clients say."; quotes stay word for word, "The perfect Freelancer"
  stays featured for now (seventh round, "Testimonials copy and cards").
- Hero proof line stays "16+ years of design experience. Based in
  Vancouver, BC." Fernanda chose it over three short client quotes
  (phase 3, session 1).
- How it works copy (phase 3): seventh round, "How it works copy".
- The hero H1 never changes: it mirrors the poster (session 2).
- Hero fold rule: the H1 and the main button must sit above the fold at
  375x667 and 320x568. "See plans" and the proof line do not have to
  (session 2). Today both buttons fit at both sizes.
- Plans facts (phase 3 session 4, 2026-11-09): prices are set once as
  `startingPrice` and each plan's weeks once as `turnaround`; the cards and
  the Questions answers read them. "Best value" badge on Website and brand
  (`plans.bestValue`). How it works gets no timelines. Optional budget
  radio cards in the form. CHANGELOG entries of that date.
- One word for the final price: "quote", in How it works, Plans and
  Questions (eighth round).
- Hero lede, Plans and Questions copy (phase 3): eighth round entries.
- Recent work is back on the page with its "Work" nav link (2026-11-09,
  "Recent work back on the page"). It was hidden in the seventh round.
- Services row (phase 2): stacked on phones, one card per row with the
  icon beside the text from 768 to 1023px, three across from 1024px. No
  links. Icons are Fernanda's own illustrations, not design system icons
  (sixth round, "Services row").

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
- Run `npm run check` before every commit. Commit directly to `main`,
  one commit per change, no branches.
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
| 1 | Structure audit: keep, cut, merge or reorder each section against the page goal. No copy. | ~30k | Not measured | Fernanda to fill | Fernanda to fill | Each section has a verdict tied to the page goal | Fernanda decided every section; the order is recorded here |
| 2 | First end to end test: finish the services cards row | ~40k | Not measured | Fernanda to fill | Fernanda to fill | Check at 375 and 1440px; `npm run check`; `node scripts/check-placeholders.mjs` shows no services slot | Final copy, real icons, working links if the row gets any; a layout for three cards (today they sit two plus one at 1440px); Figma phase 8 can diff against it |
| 3 | Copy for the other sections, 2 or 3 per session | ~35k a session | Sessions 1 to 4: not measured | Fernanda to fill (sessions 1 to 4) | Fernanda to fill (sessions 1 to 4) | `npm run check`; no dashes in copy; 375 and 1440px | Fernanda approved the copy for those sections |
| 4 | Real images, as Fernanda delivers them | ~20k a batch | | | | `npm run build` passes for those slots; no layout shift at 375 and 1440px | Every delivered slot has its final file |
| 5 | Bring Recent work back, real project links and a guard against `href="#"`, once case studies exist | ~25k | | | | The guard fails on `#` and passes with real links | Every project card links to its case study |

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

- Hero positions after the session 2 lede (from the top of the page):
  375x667: H1 116 to 332px, main button 456 to 507, See plans 523 to 574,
  proof line 598 to 638, all above the fold. 320x568: same button
  positions, both above the fold; proof line below it. 390x844: proof
  line 530 to 569. The phone sticky bar is hidden while the hero button is
  on screen, so the fold is the full screen height.

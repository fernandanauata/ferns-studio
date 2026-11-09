# Handoff

Read this first in every session. It says what the project is, what is
done, what was decided, the rules, and the work left in phases. Design
decisions and their checks live in [CHANGELOG.md](../CHANGELOG.md); this
file points to them instead of repeating them.

## Read this first: Scope v2 approved (2026-11-09)

Fernanda approved the Scope v2 plan on 2026-11-09
([scope-v2.md](scope-v2.md)): phases V1 to V6 in the section "Scope v2"
below. **V1, V2 and V3 are done (2026-11-09).** Next session starts at V4
(contrast and hierarchy audit): measure, write the swap list, then stop
for Fernanda's yes. It needs nothing from her to start. The list under
"Next session" is the older plan; the notes in its rows say where each
item went.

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
| 3 | Close phase 2. **Done 2026-11-09 in V2**: icons in, row check passed | Done | No | Nothing |
| 4 | Phase 4: all delivered art is in, alt text approved (2026-11-09); the favicon is the 32px PNG by Fernanda's choice. **The layout shift check is skipped for now and folds into V5 and V6** (Scope v2) | Part of V5 and V6 | No | Nothing |
| 5 | Figma phase 8: services row frame, then add its link to section 1. The row is final since V2 (sage, cream, sky) | Not in the phase table | **Yes: Figma file moved out of Drafts** | Move the Figma file into a team project |
| 6 | Phase 5: Recent work is back on the page (2026-11-09). **Replaced by V5** (Scope v2): cards stay placeholders and never link; no link guard; no project text owed for now | See V5 | See Q9 and Q11 in Scope v2 | Nothing |
| 7 | Deferred until launch (section 6): form service, booking link (Scope v2, Q1), hosting and staging, launch checklist, real device testing, optional springs move | Not in the phase table | **Yes: form service** (pick one, for `PUBLIC_FORM_ENDPOINT`) and **URL** (domain and host); device testing needs Fernanda's phones | Only if launch is near: pick a form service and a domain |

Fernanda's choice (2026-11-08): keep the order as is. Start with row 1,
then work down the list. Nothing dropped.

## Scope v2 (2026-11-09): approved, not started

Fernanda's scope is saved word for word in [scope-v2.md](scope-v2.md). It
adds to this plan. She approved the phases, the page goal and the settled
conflicts below on 2026-11-09. No code has changed for it yet. The
questions Q1 to Q12 are still open; each phase waits for its own.

### Conflicts with the current plan

"Settled" means Fernanda already decided it in the scope. "Needs you"
means it is in the input list further down.

| # | Area | Current plan or page | Scope v2 | Status |
|---|---|---|---|---|
| C1 | Page goal (section 5) | Get owners to send a message about a website or logo | First: book a free 30 minute consultation. Second: send a simple inquiry | Settled. Proposed new goal below |
| C2 | One call to action (section 3, 2026-11-07) | One wording everywhere, "Tell me about your business", always to the form: header, hero, phone sticky bar, the lines after Testimonials and Questions | Main button "Book a free 30-minute chat" to a booking page; the form becomes the second path | Settled (Q2, Q3): wording stays until the link exists; then header, hero and phone bar become "Book a free chat", the two text lines keep the form |
| C3 | Booking link | None exists. Every main button goes to the form | Button must open real scheduling if a link is set; no fake calendar, no broken link | Q2 settled: button stays as is until the link exists. The link is still owed (Q1) |
| C4 | "No dashes of any kind in page copy" (section 4) | Hyphens are banned too | "Book a free 30-minute chat" has a hyphen; the scope only bans em dashes. Scope headings also say "Four-Step", "non-judgmental" | Settled (Q4): "Book a free chat", "30 minute" without a hyphen. The no dashes rule stands |
| C5 | Button rule in `src/data/content.ts` | Buttons are one to three words | The new button is five words | Settled (Q4): three words, the rule stands. Still must fit the one row header from 768 to 1279px and the phone sticky bar; checked in V1 |
| C6 | Hero lede (approved, eighth round) | "Websites and logos for small businesses, made to help customers find you." | New lede about guidance from first idea to launch | Settled. Wording proposed in V1 |
| C7 | Hero fold rule (section 3) | H1 and main button above the fold at 375x667 and 320x568. At 375 the button ends at 507px of 667 | Longer lede plus a reassurance line near the button | Rule stays. If the new copy breaks it, V1 stops and gives options |
| C8 | Hero second button | "See plans", goes to Plans | "Keep the secondary CTA for exploring services" | Settled (Q5): "See plans" stays |
| C9 | Hero proof line (section 3) | "16+ years of design experience. Based in Vancouver, BC." | Adds "No pressure, no preparation needed." near the button | Settled (Q6): only the "16+ years" line |
| C10 | Services cards (section 3, phase 2; Figma phase 8 frame) | Sage, cream, cream. Copy final. Row called final apart from the check | Three different backgrounds from existing tokens; benefit led copy; one connecting line | Settled. Reopens phase 2 and the approved copy. Figma phase 8 waits until V2 is done. The frame note in section 1 changes then |
| C11 | Token overrides (section 4) | "Add a token override only when group 1 of `npm run check:contrast` fails" | No overrides, no token changes, no one off rules. What cannot be fixed is listed for Fernanda | Settled: the scope rule is stricter and wins |
| C12 | Recent work links (old phase 5) | Cards are links to `#`; plan was real links plus a build guard against `#` | Cards never link. No anchors, focus, arrows, labels, hover lift. Remove `url` from `src/data/projects.ts`. No link guard | Settled. Old phase 5 is replaced by V5. The guard was never built, so there is nothing to remove from the build; the three work card pairs in `scripts/check-contrast.mjs` go |
| C13 | Recent work content Fernanda owed | Intro line and, per project, title, service, problem, what was delivered, link, image description | Placeholders with a "coming soon" treatment. No invented work | Settled: nothing is owed now. "Link" is off the list for good. The rest comes back only when real projects exist |
| C14 | Recent work card fields | Title, service badge, "Problem", "What I delivered" | "Ready to take a real title, service, description and image" | Needs you (Q9): one description, or keep the two facts |
| C15 | Build guard and the word "Placeholder" | The production build fails on `TODO(Fernanda)` text, on the word "Placeholder" in the page, and on empty image slots | Projects stay unfinished on purpose; two new illustration slots stay empty until the art exists | V5 writes real "coming soon" wording so no `TODO` is left. The two new slots keep blocking the production build until the art is in, which is what "cannot ship by accident" asks for. The guard itself stays (section 3) |
| C16 | Contact form options (section 3, "Sixth radio card") | Logo, Website, Logo and website, Print, App or product design, Not sure. Choosing one is not required | Website, Logo and branding, Website and branding, Print and marketing, Not sure yet. Required | Settled. "App or product design" leaves the form; product visitors keep the portfolio button. Each plan's `need` in `src/data/content.ts` must match the new names so "Request this plan" still preselects |
| C17 | Budget question (added 2026-11-09 at Fernanda's request) | Optional group of six radio cards | Not required; optional or moved to a later conversation; short form | Needs you (Q7). Proposal: remove it and keep it for the questionnaire |
| C18 | Form sending | Shows "Your message is ready" with a copy button; never claims a send | Same, until a form service is picked at launch | No conflict. Stays deferred (section 6) |
| C19 | Contact lede (approved, eighth round) | "A few lines is enough. I'll reply with ideas and next steps." | "Have a project in mind, or just an idea? Tell me a little about it and I'll get back to you." | Settled. The reply time fact is still open |
| C20 | Under the plan cards | Three lines already: "These are starting prices. Your quote depends on what you need." above; "Flyers, brochures and extra pages are priced separately." and "Not sure which one fits?" below | Add "Every project starts with a clear scope and quote, so you know what to expect before we begin." | Settled. V1 proposes which line it replaces or joins, so the area does not grow to four lines |
| C21 | Recurring costs | Questions says "Print production, photography, copywriting, hosting and domain costs are quoted separately." Nothing on who pays the yearly domain, hosting or platform fees | Explain only what is specified; flag the rest | Settled (Q8): facts given, a new answer goes into Questions in V1 |
| C22 | Naming across sections | Service "Logos and branding", plan "Logo and brand", form "Logo" | Form "Logo and branding", "Website and branding" | V1 and V3 list the names side by side for one decision. Plan names are not changed unless you say so |
| C23 | Footer line | "Fernanda Nauata · Vancouver, BC" on the dark footer | Illustration beside "Independent designer based in Vancouver, BC." | Needs you (Q10): that sentence is not on the page today |
| C24 | Hero art | `hero-shop` and `hero-parrotlet` | One more small decorative element | Settled. New slot in V6 |
| C25 | Launch checklist | Lives in `README.md` | Add "replace illustration placeholders" | Done in V6; it could not be done in a `docs/` only session |
| C26 | Open phase 2 and phase 4 checks | Services row check; layout shift check at 375 and 1440px | Skip now, fold into the new phases | Settled: services row check is an exit check of V2; layout shift check is an exit check of V5 and V6 |
| C27 | Accessibility target | WCAG AA, checked with `npm run check:contrast` and by hand | WCAG 2.2 AA | Compatible. V4 adds the 2.2 points (target size, focus not hidden behind the sticky bar) |
| C28 | Hierarchy fixes | Group 1 of the contrast check passes today with the design system's own values | "Some headings and labels blend into the soft backgrounds" | V4 measures first. A heading can pass AA and still read weak; then the fix is an existing type style, or it is listed for you |
| C29 | How it works, step 1 | "Tell me about your business: Use the form below or email me." | Booking a chat is now the first move | V1 proposes a small wording change. "No timelines in How it works" (section 3) stays |
| C30 | Page title and description | The description ends "Tell me about your business." | Not mentioned | V1 proposes whether to match the new button. The title stays |

Not touched by the scope, so unchanged: Testimonials, Questions (apart
from the new recurring costs answer), section order, motion rules, the design system copy and its
sync, the two open copy facts (rounds of changes, reply time).

### Page goal (approved)

> Get small business owners in and around Vancouver to book a free 30
> minute chat about a website, logo or branding, or to send a short
> inquiry, by showing what I offer, how I guide them, what it costs, and
> that reaching out is easy. Product and app work is a secondary path to
> my portfolio.

### Phases V1 to V6 (approved), one session each

Estimates use the old phase table as a guide. Every phase ends with
`npm run check`, a CHANGELOG.md entry and one commit per change.

| # | Phase | Scope sections | Estimate | Needs before it starts | Exit checks |
|---|---|---|---|---|---|
| V1 | **Done 2026-11-09.** Copy: hero, services, pricing, process. Includes the new button wording in all its places, the reassurance line, the services connecting line, the pricing line, small process edits, and a setting for the booking link | 1, 4 (copy), 7, 8 | ~40k | Nothing: answered 2026-11-09 | Options shown and approved before anything lands. No dashes (per Q4). Hero fold rule at 375x667 and 320x568. Header stays on one row from 768 to 1279px. 375 and 1440px. With no booking link set, no button points at a calendar |
| V2 | **Done 2026-11-09: sage, cream, sky.** Services card backgrounds: propose three existing tokens with measured contrast, wait for your yes, apply | 4 (visual) | ~20k | Nothing | Heading and body text at 4.5:1 or better on each card. **The old phase 2 services row check**: 375, 768 and 1440px, `node scripts/check-placeholders.mjs` shows no services slot. Then Figma phase 8 is unblocked |
| V3 | **Done 2026-11-09.** Contact form: fields, options, labels, errors, new lede | 6 | ~35k | Q7 | Keyboard only pass. Errors announced and tied to their fields. Input types and autocomplete correct. "Request this plan" still preselects. Ready state at 320px still says nothing was sent. Removed fields listed here |
| V4 | Contrast and hierarchy audit. Step 1: measure and write the swap list ("element: current style to design system style"), then stop. Step 2, after your yes: apply. Also confirms Product teams stays secondary | 3, 9 | ~45k, may split into two sessions | V1 to V3 done, so it measures final content | Group 1 of `npm run check:contrast` passes. No token value changed, `src/data/tokenOverrides.ts` still empty. Hover, focus and active states seen on every control. Tap targets on phones. Reduced motion. Anything not fixable is listed here with its measured value and 1 or 2 options |
| V5 | Projects placeholder treatment: cards stop being links, "coming soon" wording, link field and work card contrast pairs removed | 5 | ~25k | Q9, Q11 | No anchor, tab stop, pointer, arrow or hover change on a card. No `TODO(Fernanda)` left from this section. **Layout shift check at 375 and 1440px** for the project images. Component still accepts a real title, service, description and image |
| V6 | Illustration placeholders and asset list: two slots, final asset list, launch checklist line, then the closing report the scope asks for | 2, Deliverables | ~25k | Q10, Q12 | Each slot has fixed size, is hidden from assistive technology, is marked as a placeholder in code. **Layout shift check at 375 and 1440px** for every image on the page (closes old phase 4). `README.md` launch checklist has the new line. Build guard reports the two slots |

Scope section 10 ("before editing" and "during implementation") applies
to every phase.

What happens to the old list at the top of this file: rows 1 and 2 stay
(your meters, your two facts). Row 3 folds into V2. Row 4 folds into V5
and V6. Row 5 (Figma phase 8) waits for V2. Row 6 is replaced by V5.
Row 7 stays deferred and gains the booking link.

### What still needs Fernanda's input

Answered for V1 (Fernanda, 2026-11-09). V1 can start:

- **Q1. Booking link.** None yet. Still owed; nothing on the page may
  point at a calendar until it exists. It moves to the launch list.
- **Q2. Main button until the link exists.** Keep "Tell me about your
  business", going to the form. Wording and target switch together when
  the link arrives.
- **Q3. Where the booking button goes, once it exists.** Header, hero and
  the phone sticky bar. The lines after Testimonials and after Questions
  keep pointing to the form. V1 builds this split now, so the later
  switch is one setting plus the link.
- **Q4. Button wording.** "Book a free chat": three words, no hyphen, so
  both rules stand (no dashes of any kind; buttons one to three words).
  The 30 minutes is said in nearby text, written "30 minute".
- **Q5. Hero second button.** Stays "See plans", to Plans.
- **Q6. Hero small print.** Only "16+ years of design experience. Based
  in Vancouver, BC." stays. "No pressure, no preparation needed." is not
  added under the hero buttons.
- **Q8. Recurring costs.** Facts for a new answer in Questions, which V1
  drafts for approval:
  - Domain and hosting: either Fernanda sets them up or the client does;
    it is agreed in the first conversations and written into the
    contract.
  - If Fernanda sets them up, there is a service fee, and she hands over
    every account detail and password.
  - If the client sets them up, they give her the account access she
    needs to connect the site, in time for the agreed launch date.
  - Platform subscriptions (Framer, Squarespace, Shopify or similar),
    domain and hosting are always paid on the client's own card.
    Fernanda does not pay them on hers.
  - For Fernanda's contract, not for the page: who sets up domain and
    hosting; the service fee; the client's duty to give access on time.

Left for V1 to propose, from these answers:

- Where "30 minute" is said, since Q6 leaves no new line beside the hero
  button. Candidates: the hero lede, or step 2 of How it works. Until the
  booking link exists the page offers no booking, so V1 also proposes
  whether the free chat is mentioned at all before then.
- How the new recurring costs answer fits with today's cost answer
  ("hosting and domain costs are quoted separately"), so the two do not
  disagree. No fee amount is stated unless Fernanda gives one.

Answered for V3 (2026-11-09): **Q7.** The budget question is removed
from the form and kept for the questionnaire.

Needed before V5:

- **Q9. Project card fields.** One description, or keep "Problem" and
  "What I delivered".
- **Q11. Wording and section name.** "Projects coming soon" or "Case
  studies in progress", and whether the heading "Recent work" and the
  "Work" nav link keep their names.

Needed before V6:

- **Q10. Footer line.** Change it to "Independent designer based in
  Vancouver, BC." or keep "Fernanda Nauata · Vancouver, BC".
- **Q12. Motifs.** Yes to the two suggested below, or your own pick.

Still open from before:

- Rounds of changes for Website and for Website and brand.
- Contact reply time.
- Usage meters in section 5.
- Move the Figma file out of Drafts.
- At launch: form service, domain and hosting.

No longer needed: project links, and for now any project text or image
descriptions.

### Fields removed from the contact form (for your questionnaire)

Removed in V3 (2026-11-09):

- **Budget**, was optional, one choice of: Under $1,000; $1,000 to
  $2,500; $2,500 to $4,000; $4,000 to $6,000; $6,000 and up; Not sure
  yet.
- **"App or product design"** as a choice under "What do you need".
- The message prompt **"Say what you do and who your customers are."**
  The message is now a short optional note, so the page no longer asks
  this.
- Old choice names, if you want them as finer options: Logo; Website;
  Logo and website; Print; Not sure.

On the form now: Name (required), Email (required), What do you need
help with? (required), Business name (optional), Short message
(optional).

### Illustration asset list (motifs and sizes to confirm in V6)

Fernanda makes both. Claude builds only the empty slots. Sizes follow
the rule in `IMAGES.md`: export at 2 times the largest size shown. The
shown sizes below are planned, not measured; V6 measures them in the
browser and corrects this table before you draw.

| | Hero element | Footer illustration |
|---|---|---|
| Where | Hero, beside the shop on its ground line, on the side away from the bird | Footer, left of the footer line |
| Suggested motif | A West Coast evergreen or cedar: it stands on the ground like the shop, is tall and narrow, and stays quiet next to the bird | A mountain silhouette with an ocean wave at its base: a wide, low shape that reads at small size |
| Why not the others | A second bird competes with the parrotlet; a coffee cup is not Vancouver on its own; a ferry needs water the hero does not have | A ferry is too detailed at this size; an evergreen would repeat the hero |
| File name | `hero-evergreen.webp` | `footer-mountains.webp` |
| Folder | `public/images/` | `public/images/` |
| Largest shown (planned) | 160 × 240 | 120 × 80 |
| Export | 320 × 480 | 240 × 160 |
| Ratio | 2:3 | 3:2 |
| Export scale | 2× | 2× |
| Format | WebP with alpha | WebP with alpha |
| Transparent | Yes, it sits on the hero gradient and overlaps the shop | Yes, it sits on the dark footer |
| Target size | 40 KB | 20 KB |
| Match | The shop's glossy clay look and its three quarter view; the same light as `hero-shop` (check your source file for its direction); sage greens with a cream or blush detail; no plum, that is the bird's colour | Same material and light. It sits on the dark forest green footer, so use the lighter sage and cream tones and check the edges on dark |
| Alt text | `""`, decorative | `""`, decorative |

File names follow the slot naming in `IMAGES.md` (place, then subject,
lowercase with hyphens). If you pick another motif, the name changes with
it, before the slot is built.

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
- Phase 2 status: **closed 2026-11-09** in V2. Icons in, new copy (V1),
  backgrounds sage, cream, sky, row check passed at 375, 768 and 1440px.
- Images (2026-11-09): every slot has its file. The favicon is
  `public/favicon-32.png` by Fernanda's choice, no SVG. Original PNGs sit in `image-sources/`, ignored by
  git.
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
  cards, sage, cream, sky, each with an image slot, Text h3 title and
  Text sub body, then one line of body text under the cards. The row is
  final here since V2 (2026-11-09). Figma phase 8 runs after batch 5.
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

- Scope v2 (approved 2026-11-09), full list in the section "Scope v2":
  - Page goal: book a free 30 minute chat first, a short inquiry second.
    This replaces "One call to action" once V1 lands; where and how is
    open (Q1 to Q4).
  - Recent work cards are placeholders and never link. No link guard.
    No project text is owed for now.
  - Services cards get three different backgrounds from existing tokens
    (V2). "Sage, cream, cream" ends then.
  - The contact form asks for name, email and what you need (required),
    business name and a short message (optional). "App or product
    design" leaves the form.
  - No token overrides, no token value changes, no one off style rules.
    What cannot be fixed with the design system is listed for Fernanda.
  - The form keeps "Your message is ready"; the form service stays
    deferred until launch.
  - The skipped phase 2 and phase 4 checks are exit checks of V2, V5 and
    V6.

- V1 copy (2026-11-09): hero lede, services cards and the line under
  them, the plans paragraph, steps 2 and 4, the recurring costs answer.
  Wording and checks: CHANGELOG, "V1 copy". The free 30 minute chat is
  said in step 2 only, until a booking link exists.
- Main button: `mainAction` in `src/data/content.ts`. With
  `PUBLIC_BOOKING_URL` set, header, hero and phone bar say "Book a free
  chat" and open it; the lines after Testimonials and Questions always
  go to the form.

- V2 (2026-11-09): services cards are sage, cream and sky (Websites,
  Logos and branding, Print and marketing). Fernanda chose sky over
  blush. The phase 2 services row check passed with it; phase 2 is
  closed.

- V3 (2026-11-09): the contact form is name, email and need (required),
  business name and short message (optional); budget removed. Each
  plan's `need` in `src/data/content.ts` must equal one of `needOptions`
  or "Request this plan" stops preselecting. Naming still differs across
  sections (service "Logos and branding", plan "Logo and brand", form
  "Logo and branding"); Fernanda has not asked to align them.
- Testing note: the contact form island hydrates only once the Browser
  pane has drawn a frame. In a hidden pane, take a screenshot before
  testing the form.

## 4. Rules

- After every change, add a dated CHANGELOG.md entry and keep its "Open
  items for Fernanda" current (also in CLAUDE.md).
- Copy is direct and human. No dashes of any kind in page copy.
- Claude proposes options; Fernanda approves. Nothing lands without her yes.
- The services cards row must be settled here before Figma phase 8 diffs
  against it. Do it early (phase 2).
- Never edit `src/design-system` directly; changes go to Portfolio-framer
  and sync back.
- No token overrides (Scope v2, 2026-11-09). If group 1 of
  `npm run check:contrast` fails and no existing token fixes it, list it
  for Fernanda with the measured value and 1 or 2 options.
- Run `npm run check` before every commit. Commit directly to `main`,
  one commit per change, no branches.
- Respect reduced motion.

## 5. Phases

One session each. Page goal, used from phase 1 on:

> Get small business owners in and around Vancouver to book a free 30
> minute chat about a website, logo or branding, or to send a short
> inquiry, by showing what I offer, how I guide them, what it costs, and
> that reaching out is easy. Product and app work is a secondary path to
> my portfolio.

Goal until 2026-11-09, which phases 0 to 5 were judged against: "Get
small business owners in Vancouver to send me a message about a website
or logo, by showing what I offer, how it works, what it costs, and that
past clients trust me. Product and app work is a secondary path to my
portfolio."

Phases V1 to V6 (section "Scope v2", approved 2026-11-09) come next.
Phase 5 below is replaced by V5; the open checks of phases 2 and 4 are
exit checks of V2, V5 and V6.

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
- Booking link for the main button (Scope v2, Q1). Not provided yet
- Hosting and staging
- The launch checklist in [README.md](../README.md#launch-checklist)
- Real device testing (iPhone Safari, Android, Reduce Motion)
- Optional: moving the springs into Portfolio-framer motion tokens

## 7. Open issues

The live list is "Open items for Fernanda" at the top of
[CHANGELOG.md](../CHANGELOG.md). Not caught by any check today: project
links set to `#` (phase 5 adds the guard).

- Hero positions after the V1 lede (2026-11-09): main button ends at 532
  (375x667) and 558 (320x568); "See plans" ends at 600 and 625, below
  the fold at both, which the rule allows. Only 10px spare at 320x568:
  any longer hero copy breaks the rule.
- Older, before V1: hero positions after the session 2 lede (from the top of the page):
  375x667: H1 116 to 332px, main button 456 to 507, See plans 523 to 574,
  proof line 598 to 638, all above the fold. 320x568: same button
  positions, both above the fold; proof line below it. 390x844: proof
  line 530 to 569. The phone sticky bar is hidden while the hero button is
  on screen, so the fold is the full screen height.
- Hero lede options measured for V1 (2026-11-09, bottom edge of the main
  button; the fold rule needs it above 667 and 568): today's lede 507 and
  507. Long option ("Custom websites and branding for Vancouver small
  businesses. I'll guide you from first idea to launch, without the
  agency hassle.") 532 at 375x667 and 558 at 320x568, which passes with
  10px to spare. Short option (same without "without the agency hassle")
  507 and 532.

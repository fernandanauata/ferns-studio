# Changelog

Design decisions on this page, newest first. Each entry says what was
decided, why, what changed and where, and how it was checked. One entry per
decision, not per file or token.

## Open items for Fernanda

* **Final studio logo.** Replace text wordmark with final studio logo.
* **Search and local listings.** Done for now. Check the sitemap status on
  December 5, 2026. [Setup steps](docs/handoff.md#a4-google-search-console)
* **Privacy, Phase B.** Live and verified on production. The Search
  Console URL inspection for `/privacy` is in progress. The lawyer
  questions in the [Phase B plan](docs/handoff.md#phase-b-privacy-page-and-form-notice)
  stay open and do not block anything. Reduce Motion, a screen reader and
  a real phone are still to check on the popover sparkle.
* **Phase A follow up.** Create the
  Cloudflare Account Analytics Read token for
  [reporting](docs/contact-form-setup.md#a3-analytics-counts).
* **Reply as hello@.** Set up sending as `hello@studioferns.ca` from
  Gmail. Mail already arrives through Cloudflare Email Routing.
* **Apps Script.** The production deployment is labelled.
  Optionally archive unused deployments after confirming IDs and callers.
- **Portfolio quote mark.** Approve any rollout to the portfolio's Home
  Testimonials separately. The new shared SVG is available in Portfolio-framer.

- **Ferns Studio: the rest of the name.** The email switches to
  hello@studioferns.ca in the Phase B build. The portfolio link, the share image
  (`og-image.jpg`) and the favicon still carry your own name or no name.
  Say if any should change, for example a fernsstudio domain. The folder on your Mac is
  still `neighborhood-landing`; renaming it is safe but needs a new chat
  opened in the renamed folder.
- **Carousel and gallery checks left for you.** A real phone swipe, a
  screen reader (the carousel, and the gallery's thumbnails and "2 of 5"
  announcement), and Reduce Motion (the slide is instant with it on; not
  emulated here).
- **About portrait motion.** Say if you want scroll linked parallax.
  The page's motion rule currently excludes it.
- **Illustration motion and composition.** Review the new hero and Product
  teams artwork in the local preview. Include both in the remaining
  real-phone and Reduce Motion checks.
- **Project preview dialog and testimonial carousel: checks left for
  you.** A real phone and a screen reader.
- **GitHub settings to turn on.** In
  [the repo's settings](https://github.com/fernandanauata/ferns-studio/settings):
  Dependabot alerts (free). Secret scanning, push protection and branch
  protection on `main` may need a paid plan on a private repo.
- **Pre-push review: items set aside ("not now", 2026-11-27).** Rewriting
  history to remove the existing personal commit email now that the repo
  is public. Also set aside: moving internal notes out of
  `docs/handoff.md`, `CHANGELOG.md` and `README.md` before any public use;
  `npm update` (patch updates for astro, its integrations, motion and
  lucide-react). Confirm
  consent for testimonial first names and rights for the 5 projects
  without a recorded rights note.
- **Design system copy is behind.** On 2026-12-03 `npm run check:sync`
  reported six files behind Portfolio-framer: `Button.tsx`,
  `IconButton.tsx`, `Link.tsx`, `TextInput.tsx`, `TokenPrimitives.ts` and
  `Tokens.tsx`. Decide when to
  recopy them, following [SYNC.md](src/design-system/SYNC.md).
  `npm run check` stops at this step until then. The typography tokens
  (fonts, type roles, letter spacing) are identical in both repos
  (compared 2026-11-26), so recopying changes no type. It would change
  the Link underline colour.
- **Type table gap in Portfolio-framer.** The published Nest Atlas Type
  table lists H1 to H4, Sub, Body S, Body XS, Label, Eyebrow and Mono
  label, but `Tokens.tsx` also has button, overline, stat, caption,
  monoValue, initials, emphasis, emphasisLarge, subheading and cardTitle.
  The Button component uses `button` (18px, 300), so this page keeps it.
  In Portfolio-framer, add the roles components use to the Type table or
  mark them "component only", and decide on the rest.
- **Two values with no token.** The 30rem desktop card width in the
  carousel and the `4.5em` minimum width of its "1 of 7" counter
  ([site.ts](src/styles/site.ts)) have no design system token. Keep them,
  or ask for a page token or a Portfolio-framer token.
- **Launch prep.** The [launch checklist](README.md#launch-checklist)
  tracks real device and motion checks and the remaining account steps.
- **After launch (planned).** The V2 continuous line neighbourhood footer,
  more projects in the carousel, and the 3D side card effect. Listed in the
  [handoff](docs/handoff.md#6-deferred-until-launch).
- **Discovery questionnaire (future).** Not built. Its topics and the
  fields removed from the page form are in the
  [handoff](docs/handoff.md#client-onboarding-two-stages).
- **Earlier plan carryovers.** Fill in the phase 1 and 2 usage meters and
  phase 3 sessions 1 to 4 in the [handoff](docs/handoff.md#5-phases).
  Move the Figma file out of Drafts so the phase 8 services-row frame
  can be made, then add its link to the handoff.
- **Token changes to copy into Portfolio-framer.** None. Every colour pair
  the page uses passes AA with the design system's own values, so
  `src/data/tokenOverrides.ts` is empty and the sage palette is unchanged.
  The file stays as the place for a future fix: only add one when the first
  group of `npm run check:contrast` fails.

## December 4, 2026, Notion brief brought up to date

**Decision.** The Notion page "Studio Ferns - Landing Page Brief" now
matches the live site. The repo's Phase B (privacy page) is called
"Privacy page" in Notion, since the brief's Phase B is legal and
business setup.

**Why.** The brief still described a test site, local work and blocked
steps that are now live and verified.

**What changed.** In Notion: top callouts (contact email, live build,
domain renewal November 3, 2027, live carousel), the architecture table,
confirmed preferences, the inquiry section, the four Phase A buckets,
Phase B ticks plus a new "Send as hello@studioferns.ca from Gmail" item,
the Dec 4 to 10 row marked done and the technical guardrail. In the repo:
one line in the [handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice)
explaining the naming. No site code changed.

Follow up: the birds popover sparkle line now says the softer entrance
is live (verified Dec 4, 2026), matching the production check below.

**How it was checked.** The Notion update applied every replacement with
no warnings. Facts were taken from the handoff.

## December 4, 2026, Turnstile sentence and softer sparkle verified on production

**Decision.** Fernanda approved pushing `f5c44d3` (Turnstile sentence) and
`20a3043` (softer sparkle entrance). Both are live.

**Why.** Each changes the site, so each needed her approval to push and a
check on production.

**What changed.** Pushed `main` to `20a3043`; Cloudflare deployed in
about 70 seconds. The [handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice)
records the result. No site code changed in this entry.

**How it was checked.** `/privacy` returns 200 with no redirect. In the
browser pane it shows the new Turnstile sentence and "Last updated:
December 4, 2026" (the release date). Headless Chrome on
`https://studioferns.ca`: the popover sparkle runs `sparkle-grow` and
`sparkle-fade` (350ms delay, 600ms) then `figure-drift` on both pages and
settles at full opacity; with reduced motion it has no animation; the
About sparkle still runs `about-arrive`. No console errors on either page.

## December 4, 2026, Softer entrance for the birds popover sparkle

**Decision.** The popover sparkle fades in from 0 and grows from 0.6 to 1
over 600ms, after the same 350ms delay, then keeps the slow drift. The
About sparkle is unchanged. Reduced motion stays still.

**Why.** Fernanda found the entrance too abrupt. On the old `gentle` curve
the sparkle reached 83% opacity 150ms after it started (at 500ms after the
popover opened).

**What changed.** [site.ts](src/styles/site.ts): two new keyframes,
`sparkle-grow` (scale from 0.6, `motion.easing.ease-out`) and
`sparkle-fade` (opacity from 0, `motion.easing.ease-in-out`, so it is not
mostly visible in the first frames), both `motion.duration.deliberate`
plus `motion.duration.fast` (600ms, was 500ms) after
`motion.duration.slow`. The drift is the About `figure-drift`. The popover
no longer shares the About entrance rule.

**How it was checked.** `check:tokens`, `check:contrast`, `check:springs`,
typecheck and the strict build pass. Headless Chrome, animations paused
and stepped every 33ms: at 500ms opacity is 0.24 and scale 0.83 (before
0.83 and 0.98); at 700ms 0.86 and 0.96; settled by about 950ms (before
about 850ms). With reduced motion the popover sparkle has no animation, at
opacity 1 and full size. The About sparkle still runs `about-arrive`
(350ms delay, 500ms). Side by side video, a 5 times slower GIF and both
timing tables are in `screenshots/birds-sparkle-*` (not tracked).

## December 4, 2026, Privacy page says what Turnstile reads

**Decision.** Add "To do this, Cloudflare looks at technical details from
your browser, such as your IP address." after the Turnstile sentence on
`/privacy`. Fernanda approved it and took the question off the lawyer list.

**Why.** Cloudflare's Turnstile privacy addendum says Turnstile reads the
IP address, user agent and TLS fingerprint. The page now says so in plain
words.

**What changed.** [privacy-copy.ts](src/data/privacy-copy.ts), the third
paragraph of "What I collect". `lastUpdated` stays `2026-12-04`, the
planned release date; if the push goes out on a later day, it changes to
that day first. The [handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice)
lawyer list no longer has the Turnstile question.

**How it was checked.** The strict build passes, and `dist/privacy.html`
has the new sentence and "December 4, 2026". The page text still has no
dashes. Not pushed: waiting for Fernanda.

## December 4, 2026, Domain renewed and open items updated

**Decision.** Record Fernanda's updates: the domain is renewed, the
Workers test host stays as it is, search listings are done for now, and
the lawyer questions stay open without blocking anything.

**Why.** The open items list and the handoff still asked for these.

**What changed.** Docs only. The [handoff](docs/handoff.md) notes that the
domain is renewed (Cloudflare shows the next renewal on November 3,
2027), the test host decision, the sitemap check on December 5, 2026 and
the Search Console inspection for `/privacy` in progress. "Open items for
Fernanda" drops the domain renewal and the test host question.

**How it was checked.** `git grep` for the old renewal date finds it only
in older records, each now followed by the renewal.

## December 4, 2026, Cloudflare fact check of the privacy page

**Decision.** The privacy page's Turnstile and Web Analytics sentences
match Cloudflare's current documentation, so they stay as they are. One
optional addition about Turnstile waits for Fernanda.

**Why.** The Phase B plan listed this as a fact check before publishing.

**What changed.** Docs only. The [handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice)
marks the fact check done and adds the Turnstile question to the lawyer
list. No page copy changed.

**How it was checked.** Read on 2026-12-04:
* Turnstile: [docs](https://developers.cloudflare.com/turnstile/) (it
  tells human visitors from automated traffic, without a CAPTCHA puzzle),
  [widget modes](https://developers.cloudflare.com/turnstile/concepts/widget/)
  (Managed mode may show a checkbox) and the
  [Turnstile privacy addendum](https://www.cloudflare.com/turnstile-privacy-policy/)
  (last updated June 18, 2025: it processes the IP address, TLS
  fingerprint, User Agent and site key, only to detect bots; Cloudflare is
  a processor for bot protection and a controller when improving its
  detection; no advertising use stated, no retention period stated).
  The page's sentence "Cloudflare Turnstile runs on the form to check
  that a person is sending it" is accurate. Its pre clearance cookie is
  an optional feature this site does not use.
* Web Analytics: [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/)
  says it uses no client side state, such as cookies or localStorage;
  the [developer docs](https://developers.cloudflare.com/web-analytics/about/)
  say it does not collect visitors' personal data and do not mention
  cookies. The page's "It doesn't use cookies" is accurate.
* The IP address sentence on the page matches
  [worker.mjs](contact-backend/worker.mjs): the IP address is the rate
  limit key and is passed to Turnstile's check (`remoteip`), and it is not
  in the data sent to the Sheet.

**Possible addition for Fernanda (not made).** After the Turnstile
sentence: "To do this, Cloudflare looks at technical details from your
browser, such as your IP address." Whether to add it, and whether "I
don't share your details" needs a note on Cloudflare, is on the lawyer
list.

## December 4, 2026, Push docs only commits at the end of each session

**Decision.** At the end of each session, Claude pushes docs only commits
to `main` without asking. Anything that changes site code still needs
Fernanda's approval before it is pushed.

**Why.** Records such as production checks were sitting unpushed and
needed a separate approval each time. They don't change the site.

**What changed.** A rule in the [handoff](docs/handoff.md#4-rules), section
4, which says what counts as docs only (under `docs/` or a Markdown file
at the repo root, checked with `git diff --name-only origin/main..main`).
The older line "obtain explicit approval before push" now names this
exception.

**How it was checked.** `326ce4a` and this commit touch only `docs/handoff.md`
and `CHANGELOG.md`, so both were pushed under the new rule.

## December 4, 2026, Phase B production verification

**Decision.** Fernanda approved the `/privacy` search description and the
push. Phase B and the popover sparkle are live.

**Why.** The privacy page, form notice and new email needed to be on the
production domain, and the plan's B4 step 5 checks needed to pass there.

**What changed.** Pushed `main` to `c680dab`. The push also sent four
earlier docs only commits that had not been pushed (`c6c76bd`, `73b7e1b`,
`83522da`, `223b597`). Cloudflare deployed in about 75 seconds. The
[handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice) records
the results. No site code changed in this entry.

**How it was checked.** curl: `/privacy` 200 with no redirect, with the
approved title, description, canonical, `og:url` and robots tags;
`/privacy/` and `/privacy.html` 307 to `/privacy`; the sitemap lists `/`
and `/privacy`; the home page has no `contact@fernandanauata.com` and its
JSON-LD email is `hello@studioferns.ca`; neither page sends a CSP header
or meta tag. Browser pane on `https://studioferns.ca`: at 1440 the form
notice, footer Privacy link and contact email on the home page, and on
`/privacy` the H1, nine H2s and "Last updated: December 4, 2026"; the
birds popover opens with the sparkle on both pages (both animations run
on the home page), and a tap opens it at 375 on `/privacy`. No console
errors. Info level, report only CSP messages for the site's scripts come
from the browser pane's own policy. Not checked on production: Reduce
Motion, a screen reader, a real phone and the Search Console inspection.

## December 4, 2026, Fixed name for the Phase B heading

**Decision.** The handoff heading is now "Phase B: privacy page and form
notice", with the status on its own line under it.

**Why.** Renaming the heading for each status change broke the links to
it. Three older entries here still pointed at the planning heading.

**What changed.** [docs/handoff.md](docs/handoff.md#phase-b-privacy-page-and-form-notice)
and every Phase B link in this file use the fixed heading link.

**How it was checked.** `git grep` finds no links to the old heading
links. A diff of the handoff against `223b597` (before Phase B) shows
only the planned status edits removed, no other lines.

## December 4, 2026, Sparkle on the birds popover

**Decision.** When the footer's "two little birds" popover opens (hover,
keyboard focus or tap), it plays the sparkle and motion of the About photo
card: the same `about-arrive` entry and slow `figure-drift`, with the same
token durations, easing and delays. With reduced motion the sparkle shows
and does not move. No custom cursor.

**Why.** Fernanda asked for the photo card's sparkle on the popover. The
only sparkle with motion on the site is the one on the About photo card;
the hero illustration drifts but has no sparkle. The sparkle sits inside
the card's top left corner, on the light top of the photo, not across
the card's edge as on the About card: half of it would fall on the dark
footer, where `brand.accent.default` measures 1.59:1.

**What changed.** A `PhotoSparkle` component in
[Sections.tsx](src/components/sections/Sections.tsx), used by `About` and
`SiteFooter` (hidden from screen readers, no pointer events). In
[site.ts](src/styles/site.ts) the About motion rules also apply to
`.site-footer__popover:popover-open`; a closed popover is `display: none`,
so the animation restarts on every open. One rule places the sparkle in
the corner.

**How it was checked.** `typecheck`, `check:tokens`, `check:contrast` and
the strict build pass. In the browser pane: a click, keyboard focus (Tab
from the Privacy link) and a tap at 375 px open the popover, and both
animations start from 0 on every open. The sparkle is `aria-hidden`.
Headless Chrome with reduced motion shows a still sparkle. Screenshots:
`screenshots/birds-sparkle-motion-1440.png` and
`screenshots/birds-sparkle-reduced-1440.png` (not tracked).

## December 4, 2026, Phase B: privacy page, form notice and hello@studioferns.ca

**Decision.** Build Phase B as planned: a `/privacy` page with the approved
text, form notice option B under the send button, a "Privacy" link in the
footer on both pages, and `hello@studioferns.ca` as the site email. Pages
share one layout for the `<head>`.

**Why.** Studio Ferns is a BC business under PIPA and the form collects
personal details, so visitors need to know what is kept, where, for how
long and how to reach the privacy officer. The shared layout keeps the
two pages' head tags identical.

**What changed.**
* New [BaseLayout.astro](src/layouts/BaseLayout.astro): the `<head>` moved
  out of [index.astro](src/pages/index.astro), with title, description,
  path, JSON-LD and page CSS as props.
* New [privacy.astro](src/pages/privacy.astro) and
  [privacy-copy.ts](src/data/privacy-copy.ts) (all page copy, "Last
  updated" December 4, 2026). `PrivacyHeader` and `PrivacyContent` in
  [Sections.tsx](src/components/sections/Sections.tsx); `StudioLogo` and
  `SiteFooter` take a logo `href` (`/` on the privacy page).
  `privacyCSS` in [site.ts](src/styles/site.ts) is sent only with that page.
* Form notice in [ContactForm.tsx](src/components/ContactForm.tsx) with the
  `HelperText` and `Link` atoms; copy in `form.privacyNotice` in
  [contact-copy.ts](src/data/contact-copy.ts).
* Footer "Privacy" `DarkLink`; the footer row gains a fifth column from
  768px. `site.email`, `footer.privacy` and `PRIVACY_HREF` in
  [site-copy.ts](src/data/site-copy.ts).
* The birds popover moved to [birdsPopover.ts](src/scripts/birdsPopover.ts)
  so both pages use it. Side effect: the home page's interaction script
  is now a small separate file instead of inline.
* [astro.config.mjs](astro.config.mjs): `build.format: "file"` and
  `trailingSlash: "never"`, so the build writes `dist/privacy.html`.
* `docs/privacy-copy-draft.md` deleted; its text is in `privacy-copy.ts`.
  [editing-copy.md](docs/editing-copy.md) lists the new file.

**How it was checked.** `npm run typecheck`, `check:tokens`,
`check:contrast` (the notice reuses the existing helper text and inline
link pairs on `background.default`), `check:springs` and
`check:placeholders` pass. `check:sync` still fails on the same files as
before this change. The strict build with `SITE_URL=https://studioferns.ca`
writes `dist/privacy.html` with title "Privacy | Studio Ferns", the
description, canonical `https://studioferns.ca/privacy`, `og:url`,
`index, follow` and no JSON-LD. The sitemap lists `/` and `/privacy`, and
the home canonical is still `/`. A diff of `dist/index.html` against the
build before the change shows only the email (three places), the footer
link, the form notice, the footer grid column and the script file. No
`contact@fernandanauata.com` remains in `src` or `dist`. The privacy page
text has no dashes (530 words). The Google, Cloudflare and OIPC links
return 200 with no redirect. In the browser pane the privacy page has one
H1 and nine H2s, the birds popover opens there, and there are no console
errors. Screenshots of `/privacy` and the form at 375 and 1440 px are in
`screenshots/` (not tracked).

## December 4, 2026, Form notice option B and a 30 day reply

**Decision.** Use form notice option B: "Read my privacy page to see how I
store and delete your details." The privacy page promises a reply to
access, correction and deletion requests within 30 days.

**Why.** Option B does not repeat the email field helper. The 30 days
follows BC PIPA section 29, with section 31 allowing up to 30 more days;
Fernanda supplied the source, so it left the lawyer list.

**What changed.** [docs/privacy-copy-draft.md](docs/privacy-copy-draft.md)
now says "I'll reply within 30 days." The
[handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice)
records option B, the PIPA source, and the narrowed lawyer item (fees and
client deletion requests only). No site code changed.

**How it was checked.** The draft copy was searched again for hyphens, en
dashes and em dashes: none outside link addresses.

## December 4, 2026, Privacy page text drafted and email switch decided

**Decision.** Switch the site's email to `hello@studioferns.ca` everywhere
as part of the Phase B build. Print the go live date as "Last updated".
Keep the lawyer questions open without blocking the build. Draft the full
privacy page text for review.

**Why.** One address for inquiries and privacy requests, matching the
studio domain. Fernanda confirmed two step verification on the Google
account that holds the Sheet, so the page can name it.

**What changed.** New [docs/privacy-copy-draft.md](docs/privacy-copy-draft.md)
with the full page text and review notes. The
[handoff](docs/handoff.md#phase-b-privacy-page-and-form-notice)
records the answers, both form notice options and the email switch in the
build list. No site code changed.

**How it was checked.** The draft copy was searched for hyphens, en dashes
and em dashes: none outside link addresses. About 520 words. Each statement
was checked against the confirmed facts; no country is named for storage
outside Canada and no reply deadline is promised. `git grep` showed
`site.email` is the only source of the old address in `src`.

## December 4, 2026, Privacy page and form notice planned

**Decision.** Plan Phase B: a plain language `/privacy` page in Fernanda's
voice, a one line notice under the form's send button, a footer link, and
its own title, description, canonical and sitemap entry. No code yet.

**Why.** PIPA applies to Studio Ferns as a BC business, and the form sends
details to Google and Cloudflare, which may store them outside Canada.

**What changed.** [docs/handoff.md](docs/handoff.md#phase-b-privacy-page-and-form-notice)
records the confirmed facts, the page outline, questions for a lawyer, the
files to touch, components and tokens to reuse, and the checks.

**How it was checked.** The outline was compared with what the code stores:
the Sheet columns in `contact-backend/Code.gs`, the IP use in
`contact-backend/worker.mjs` and the Analytics Engine fields in
`contact-backend/analytics.mjs`. The `contact@fernandanauata.com` and
`hello@studioferns.ca` mismatch is listed for Fernanda.

## December 4, 2026, Package price layout verified on production

**Decision.** Release the approved regular Body S prices with the 8 px
title gap and the existing 16 px gap below each price.

**Why.** The title and price read as one group without changing the gap
to the package description.

**What changed.** The approved card changes and search setup notes shipped
in `5f46bce` alongside `a7bce95`. The [handoff](docs/handoff.md#phase-a-checklist)
records the production checks.

**How it was checked.** Workers Builds succeeded. Production Chrome
verified 14 px regular Body S, both gaps, one line prices and matching
card heights and button alignment in each shared row at 375, 768 and
1440 px. No site console errors were observed. [Workers Builds result](https://github.com/fernandanauata/ferns-studio/runs/145383921925)

## December 4, 2026, Package title and price gap reduced to 8 px

**Decision.** Fernanda approved the next smaller spacing token above
regular Body S for release.

**Why.** The 8 px gap groups the title and price more closely.

**What changed.** [site.ts](src/styles/site.ts) sets the heading group to
`space-2`. The existing 16 px gap below the price stays in place. The
[handoff](docs/handoff.md#phase-a-checklist) records the approved layout.

**How it was checked.** The strict local build passed. Chrome measured
both gaps, regular Body S, one line prices and matching heights within
each shared row at 375, 768 and 1440 px. Contrast ranged from 13.79:1 to
14.95:1. The typography tokens define Body S at weight 400 only.

## December 4, 2026, Package price preview with a tighter title gap

**Decision.** Set the entire price line to Body S. Use the next smaller
spacing token between the package title and price. This first preview used
12 px. The revision above uses 8 px.

**Why.** The title and price should read as one group with a quieter price.

**What changed.** [Sections.tsx](src/components/sections/Sections.tsx) groups
the title and price. [site.ts](src/styles/site.ts) uses `space-3` for the
12 px gap inside the group. The 16 px gap below the price stays in place.

**How it was checked.** The strict local build passed. Chrome measured the
two gaps, one line prices and contrast from 13.79:1 to 14.95:1 at 375, 768
and 1440 px. Cards and buttons aligned within each shared row. The full
repository check stopped at six existing design system sync differences.

## December 4, 2026, Search Console and Bing ownership confirmed

**Decision.** Record completion of the search ownership setup and schedule
the remaining sitemap and indexing checks.

**Why.** Ownership, submission and indexing are separate steps with separate
statuses.

**What changed.** The [handoff](docs/handoff.md#a4-google-search-console) and
[launch checklist](README.md#launch-checklist) record verification, the
Google sitemap submission and the home page indexing request.

**How it was checked.** Fernanda confirmed Google verification through the
domain name provider, sitemap submission, the indexing request and verified
Bing import from Search Console.

## December 4, 2026, Strict production release verified

**Decision.** Release the approved Studio Ferns text wordmarks and The Big
Win credits using the strict build. The verified release lifts the sitemap
and indexing hold.

**Why.** The interim wordmarks are intentional and can ship while the final
studio logo is in progress.

**What changed.** Fernanda set Workers Builds to `npm run build`. The
approved push put `a819ab7` and `07cb81f` on `main`. The
[handoff](docs/handoff.md#interim-wordmark-release) and
[launch checklist](README.md#launch-checklist) record the live result.

**How it was checked.** The Cloudflare build log shows `npm run build`
and zero placeholders. GitHub reported a successful deployment. Chrome
verified both wordmarks and both credits at 375, 768 and 1440 pixels.
There were no uncaught page errors. All observed console errors came from
the Cloudflare Turnstile frame. [Workers Builds result](https://github.com/fernandanauata/ferns-studio/runs/145371498840)

## December 4, 2026, Approved text wordmark

**Decision.** Keep the existing Studio Ferns text in the header and footer
until the final logo is ready. The text is valid for the strict build.

**Why.** Both locations already identify the studio with the existing styles.

**What changed.** [Sections.tsx](src/components/sections/Sections.tsx) treats
the text output as intentional. The [handoff](docs/handoff.md#interim-wordmark-release)
and [launch checklist](README.md#launch-checklist) track the approval needed
for the release and the final art as a separate open item.

**How it was checked.** The strict build passed its placeholder check. Chrome
verified both links, their accessible names and their visible focus at 375,
768 and 1440 pixels. The full check stopped at six existing design system
sync differences.

## December 4, 2026, Approved Big Win credits

**Decision.** Use the approved card credit and describe the WordPress work
in the dialog as building the giveaway page.

**Why.** The copy credits Fernanda’s campaign work and keeps localization
attributed separately.

**What changed.** [projects.ts](src/data/projects.ts) stores both credits.
[Sections.tsx](src/components/sections/Sections.tsx) renders them and
[site.ts](src/styles/site.ts) sets the spacing for the card description.
The [handoff](docs/handoff.md#the-big-win-approved-credits) records the wording.

**How it was checked.** Chrome verified the exact card and dialog credits,
and dialog dismissal and focus return, at 375, 768 and 1440 pixels.

## December 4, 2026, Privacy inbox confirmed

**Decision.** Schedule the privacy page, footer link and form notice for
the next phase. Use `hello@studioferns.ca` as the privacy contact.

**Why.** Fernanda confirmed that the address is receiving mail. Retention
and the privacy officer are already confirmed.

**What changed.** The [handoff](docs/handoff.md#privacy-page-decisions) and
[launch checklist](README.md#launch-checklist) record that privacy work is
unblocked.

**How it was checked.** Fernanda tested delivery to her Gmail through
Cloudflare Email Routing.

## December 4, 2026, Launch without the final studio logo

**Decision.** Fernanda will launch before the final logo is ready. The
proposal is to keep the current Studio Ferns text in the header and footer.
The implementation, build change and release each await approval.

**Why.** Both live slots already display the studio name with existing styles.
The current build counts those two elements as unfinished artwork.

**What changed.** The [handoff](docs/handoff.md#interim-wordmark-release)
and [launch checklist](README.md#launch-checklist) record the new release
sequence. Sitemap submission and indexing wait for the strict production
build and the live wordmark checks.

**How it was checked.** Captured the live header and footer in Chrome at
375, 768 and 1440 pixels. Both elements read Studio Ferns, link to the top
of the page and still carry the placeholder marker. The approved A4 commit
`a49b946` was pushed to `main`.

## December 4, 2026, Inquiry verification and privacy rules

**Decision.** Keep inquiries that do not become client work for 2 years,
then delete them. Keep client records for 6 years from the end of the
tax year they relate to. Fernanda is the privacy officer.

**Why.** The privacy page needs the approved retention periods and a working
contact address for privacy requests.

**What changed.** The [handoff](docs/handoff.md#privacy-page-decisions),
[launch checklist](README.md#launch-checklist) and Design HQ record the
privacy decision and treat the production TEST alerts as verified. The
privacy page and form notice wait for the hello inbox.

**How it was checked.** Fernanda confirmed the retention periods, ownership
of the privacy role and receipt of the production TEST alert emails.

## December 4, 2026, The Big Win credit scope

**Decision.** Credit the work on The Big Win campaign identity and list
the roles Fernanda confirmed. The card and dialog proposals await approval.

**Why.** The campaign identity is the work being credited. Localization
was handled separately by someone else.

**What changed.** The [handoff](docs/handoff.md#the-big-win-approved-credits)
records both proposals. Design HQ Project Library entry 05 records the
confirmed agency and role.

**How it was checked.** Compared the credit proposals with Fernanda’s role
list and with the current site card and dialog source.

## December 4, 2026, A4 account setup and launch status

**Decision.** Verify domain ownership now. Wait until both final logos are
verified on production before submitting sitemaps or requesting indexing.
Keep the home address private in business listing setup and verification.

**Why.** Ownership can be confirmed while the production artwork is pending.
The listings describe the studio's in person service area and remote work.

**What changed.** The [handoff](docs/handoff.md#phase-a-checklist) records the
provider steps and Design HQ updates. The existing [launch checklist](README.md#launch-checklist)
and Open items above reflect the current status.

**How it was checked.** Reviewed current official Google, Microsoft and
Cloudflare guidance and checked the live robots file, sitemap index and child
sitemap. Types, tokens, contrast and springs passed. `npm run check` stopped
at the six existing design system sync differences. The strict build flagged
exactly the two studio logo slots.

## 2026-12-04, A3 package attribution complete

Fernanda verified that the production TEST inquiry saved the package ID
in `Inquiries` column H. The production Apps Script web app had still
been on Version 1. Deploying a new version on that same deployment kept
its URL and fixed attribution. The handoff records how to match the
production deployment, check the other deployments before archiving,
and release future Apps Script versions at the existing URL. Checked
against the Worker code and Google's deployment documentation.

## 2026-12-04, A3 production verification

Cloudflare Workers Builds deployed `ad87418`. The handoff records
the browser checks for all three package prefills, the Web Analytics
beacon, the absence of agent tags and console errors, and the final
HTTP-to-HTTPS redirects. A package-click probe returned `204` through
the live Analytics Engine binding. Fernanda's TEST inquiry is pending.
The strict local build still stops at the two expected logo placeholders.

## 2026-12-04, Direct Analytics Engine writes for A3

Fernanda approved direct writes for click and form error counts. This
keeps the browser's double-click guards and the Sheet's Submission ID
check. If a retry reaches the Worker, it can count again in analytics.
`analytics.mjs`, `worker.mjs` and `wrangler.jsonc` remove the Durable
Object and its unapplied creation migration. The inline script in
`index.astro` drops the beacon ID. The handoff and contact form setup
document the counting behavior.

**Checked.** Local Chrome and Wrangler with Turnstile test keys and the
mock Apps Script captured one beacon from a double click. A replay and
a failed inquiry retry each counted again, using only the approved
event properties. A successful retry produced one mock row. The mocked
Apps Script checks, preview build, types, tokens, contrast, springs and
diff review passed. The aggregate check stopped at six known design
system sync differences. The dry run listed `SITE_ANALYTICS`, the
existing rate limiter and assets.

## 2026-12-04, A3 retry and production build settings

Fernanda enabled Analytics Engine after Cloudflare error `10089`. The
handoff records that retrying the pushed commit would provision a Durable
Object, pending Fernanda's decision. The simpler option keeps the browser
guards and Sheet Submission IDs and counts each event received by the
Worker. The handoff also records the preview-build setting and strict
build switch after both production logo slots are filled. Checked against
`wrangler.jsonc`, `package.json` and Cloudflare's SQLite migration docs.

## 2026-12-04, A3 production release attempt

**Decision.** Push the approved A3 release after the Google and Cloudflare
account changes. Use the live site to verify those changes and leave the
TEST inquiry to Fernanda.

**Changed.** Pushed `363d348` to `main`. Updated `docs/handoff.md`
with the release result and the checks to repeat after deployment.

**Checked.** Cloudflare Workers Builds marked the commit failed. The public
check supplies no diagnostic. The local Wrangler dry run bundled the
Worker and listed both analytics bindings. Production had no agent tags and showed the
Web Analytics beacon. Both HTTP hosts reached bare HTTPS with the robots
path and query preserved. In Chrome the prior version still prefilled all
three labels, with no console errors in that run. The stable package ID
markup and live analytics binding still await deployment.

## 2026-12-04, A3 inquiry analytics and package attribution

**Decision.** Use automatic Cloudflare Web Analytics injection for
pageviews, Analytics Engine for package interest and Worker form errors,
and saved Sheet rows for confirmed inquiries.

**Why.** Track which packages prompt inquiries and when delivery fails
while keeping inquiry details in the contact flow.

**Changed.** Stable IDs in `package-ids.mjs` and `plans.ts` drive the
package buttons in `Sections.tsx`, prefill and beacon in `index.astro`,
and submission in `ContactForm.tsx`. `worker.mjs`, `analytics.mjs`
and `wrangler.jsonc` allowlist event properties and deduplicate retries
with a SQLite Durable Object. `Code.gs` puts the ID in column H.
`docs/handoff.md` and `docs/contact-form-setup.md` capture the public
setting checks, manual migration, and SQL reporting.

**Checked.** Preview build, types, tokens, contrast, springs and diff
review passed. The aggregate check stopped at the six known design-system
sync differences. The preview reported the two existing logo placeholders.
Chrome through local Wrangler with Turnstile test keys and mocked Apps
Script captured one event of each type, one row after a successful retry,
and zero unexpected console errors. Mocked Google services verified the
script's column positions, deduplication, earlier request format and
successful save with failed notification.

## 2026-12-04, Earlier hero concept filed in the visual walkthrough

- Preserve the December 3 storefront, laptop, bird and mountains
  composition as a historical reference for the hero's visual development.
- Added the Desktop screenshot to **Hero & navigation** in the Notion
  [V2 Visual Walkthrough & Section Specs](https://app.notion.com/p/4250259e16b48144b9ebe502b849ab36).
  This changelog entry is the only repository change for this decision.
- Checked that Notion accepted the PNG upload and its insertion at the
  hero section anchor.

## 2026-12-04, Phase A production release

**Decision and why.** Fernanda approved pushing and deploying the Phase A
updates after verifying Escape and focus return on the footer photo.

**What changed.** GitHub release commit `11e7fa0` deployed through
Cloudflare Workers Builds. The [handoff](docs/handoff.md) records the
production results and remaining artwork requirement.

**How it was checked.** Chrome confirmed Escape closes the popover,
resets its expanded state, and leaves focus on the button after focus,
Enter and mouse click activation, both locally and in production. Live
responses confirmed the title, descriptions, social tags, JSON-LD,
favicons, four bird image derivatives and the Workers-only header. The
two production logo placeholders remain.

## 2026-12-04, Footer bird photo

**Decision and why.** Replace the `jonny-jiraiya` placeholder with
Fernanda's photo. Keep the existing hover, focus and tap interactions.
The button says “two little birds”, and the photo alt names Jonny and
Jiraiya.

**What changed.** [landing-photo.mjs](scripts/landing-photo.mjs) exports
WebP and AVIF at 256 and 512 pixels wide from the local PNG. The four
optimized files in `public/images/` are the deployable assets. The
original stays in the ignored `image-sources/` directory.
[index.astro](src/pages/index.astro) reads the optimized assets in dev and
builds, and [build.mjs](scripts/build.mjs) uses Astro's static asset copy.

**How it was checked.** The 800 × 800 PNG is 807,496 bytes and completely
opaque. At 256 pixels, WebP is 9,784 bytes and AVIF is 6,464 bytes. At
512 pixels, WebP is 26,842 bytes and AVIF is 18,102 bytes. Chrome checked
hover, keyboard focus, tap and dismissal at 375, 768 and 1440 pixels.
The reveal is instant. Typecheck and preview build passed. The built
output contains the four derivatives, and the standalone placeholder
check flags only the two studio logo slots.

## 2026-12-04, Release title and structured data

**Decision and why.** Use Fernanda's revised title and keep Vancouver as
the studio base in structured data without expressing a restricted area.

**What changed.** [site-copy.ts](src/data/site-copy.ts) changes “Web Design
and Branding in Vancouver | Studio Ferns” to “Studio Ferns | Websites and
Brands in Vancouver” for the page and both social previews. The approved
description stays in use. [index.astro](src/pages/index.astro) omits
`areaServed` from the studio JSON-LD.

**How it was checked.** Preview build and Chrome verified the title,
descriptions and parsed JSON-LD. At 768px the About experience label and
FV Specialty Poultry title each fit on one line. The card opened the full
name dialog and the footer rendered “two little birds.” with the period
attached. No layout change was needed for those checks.

## 2026-12-04, Workers preview indexing and local variables

**Decision and why.** Keep the Workers test host available for device
testing and prevent search indexing there. Ignore local Wrangler variables
before staging work.

**What changed.** [worker.mjs](contact-backend/worker.mjs) sets
`X-Robots-Tag: noindex` on the exact test host. [.gitignore](.gitignore)
ignores `.dev.vars` and environment variants.

**How it was checked.** Local fixtures verified the test and production
headers, status and body preservation, and the www redirect. Git verified
both ignore patterns. Types, tokens, contrast and springs passed. The full
check stopped at the existing six file design system sync gap. Production
verification awaits release approval.

## 2026-12-04, A2 studio metadata, project name and favicon

**Decision and why.** Use Fernanda's approved metadata to describe
Studio Ferns as a Vancouver design studio. Use the short poultry name on
the card and the full name in the dialog and descriptive alt. Add a
fallback ICO from the existing favicon artwork.

**What changed.** [site-copy.ts](src/data/site-copy.ts) sets the approved
title and description. [projects.ts](src/data/projects.ts) and
[Sections.tsx](src/components/sections/Sections.tsx) give the dialog its
own title when needed. [gallery.ts](src/data/gallery.ts) spells out the
client name in the banner and Valentine image alts.
[favicon.ico](public/favicon.ico) wraps the existing 32px PNG.
The [handoff](docs/handoff.md) records the old and new copy.

**How it was checked.** Preview build, typecheck, token, contrast and
spring checks passed. Headless Chrome at 375px and 1440px verified title
and description in the head and social tags, the single line card title,
the dialog heading, both gallery image alts, and a 32px favicon decode.
The six design system files reviewed for drift were outside A2. A2 is
local pending an approved release.

## 2026-12-04, A4 indexing waits for final imagery

**Decision and why.** Follow Fernanda's direction to wait for finished
production imagery before requesting indexing or submitting the sitemap.

**What changed.** The [A4 plan](docs/handoff.md#a2-a3-and-a4-plan) and
the open items above record the production image check as a prerequisite.

**How it was checked.** The preview build still reports the two logo
slots and one bird photo slot. Search Console actions remain pending.

## 2026-12-04, Phase A1 decisions and verification

**Decision and why.** Record Fernanda's D1 to D7 directions and hold A2
to A4 for approval. Use Web Analytics for pageviews, Workers Analytics
Engine for errors and package clicks, and Sheet rows for confirmed
inquiries. Apps Script recognizes retries for a previously saved row.
Counting HTTP success again could inflate the conversion total.

**What changed.** [docs/handoff.md](docs/handoff.md) records the verified
audit, the phase plan by file, two title and description options each, and
the current hero wording. This entry updates the analytics recommendation
and the open items. Site implementation did not start.

### Analytics comparison

| Option | Cookies and consent | Events and conversion reporting | Setup, performance and maintenance | Cost |
|---|---|---|---|---|
| [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/about/) | Privacy focused pageview beacon without analytics cookies or fingerprinting. | Pageviews and performance metrics. Custom events and conversion reports are outside its published metrics. | Dashboard setup on the existing zone, one browser beacon, little upkeep. | Free. |
| [Cloudflare Zaraz](https://developers.cloudflare.com/zaraz/web-api/track/) | Depends on enabled tools and data flows. Its consent manager can control when tools run. | `zaraz.track` records custom events. Monitoring shows events and triggers. Forward to GA4 for key event reporting if needed. | Cloudflare loader plus dashboard triggers and actions. Server delivery can use the HTTP Events API, which adds endpoint configuration and a request. Maintain tool and consent settings. | One million events per account per month included, then $5 per additional million on Zaraz Paid. |
| [Google Analytics 4](https://support.google.com/analytics/answer/9322688) | The web tag normally uses first party cookies. Configure consent behavior as applicable. Google Consent Mode takes consent signals from a separate consent interface. | Custom events, key events and funnel reports. Accurate success tracking needs the app to wait for a confirmed save. | Set up the Google property, tag, events and consent controls. The direct integration adds browser JavaScript and requests. Maintain both tracking and privacy settings. | Standard GA4 is free. |
| [Workers Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/) with Cloudflare Web Analytics | Worker counters use no analytics cookies. Forwarding elsewhere would require reviewing that destination. | Count handled failures and package clicks using SQL. Analytics Engine can sample at higher volume and retains data for three months. Successful unique inquiries come from the Sheet. | Reuse the existing Worker with a dataset binding and a click beacon. Maintain event validation and the read query. | Cloudflare documents no current billing, with 100,000 daily writes and 10,000 daily reads included on Workers Free once billing applies. |

Sources for implementation and limits.
[Web Analytics metrics](https://developers.cloudflare.com/web-analytics/data-metrics/),
[Web Analytics privacy](https://www.cloudflare.com/web-analytics/),
[Zaraz monitoring](https://developers.cloudflare.com/zaraz/monitoring/),
[Zaraz consent](https://developers.cloudflare.com/zaraz/consent-management/),
[Zaraz HTTP Events API](https://developers.cloudflare.com/zaraz/http-events-api/),
[Zaraz pricing](https://developers.cloudflare.com/zaraz/pricing-info/),
[GA4 cookies](https://support.google.com/analytics/answer/11397207),
[Google Consent Mode](https://developers.google.com/tag-platform/security/concepts/consent-mode),
[GA4 standard pricing](https://marketingplatform.google.com/about/analytics/),
[Analytics Engine pricing](https://developers.cloudflare.com/analytics/analytics-engine/pricing/),
[retention](https://developers.cloudflare.com/analytics/analytics-engine/limits/),
and [sampling](https://developers.cloudflare.com/analytics/analytics-engine/sampling/).

**How it was checked.** Read the home HTML on both hosts, tested HTTP and
HTTPS redirects, checked robots, sitemap, icon, share image and privacy
URLs, compared the rebuilt HTML with production, inspected campaign and
client artwork, traced the form, scanned 151 reachable commits, checked
the published GitHub branch tip, and reviewed official provider docs.
Preview build, types, tokens, contrast and springs passed. The design
system sync check reported six preexisting differences. The strict
placeholder check flagged two logo slots and one bird photo slot. No form
submission was sent during the audit.

## 2026-12-04, Phase A1: launch audit and plan

The decision and verification entry above supersedes this initial
recommendation and the open decision status below.

**Decision.** None taken yet. A1 audited the live site and the repo and
wrote the A2 to A4 plan and decisions D1 to D7 into
[handoff.md](docs/handoff.md#phase-a-launch-hardening-started-2026-12-04).
No site code changed.

**Why.** Fernanda asked for an audit before any SEO, privacy or analytics
work.

**Main findings.** `http://studioferns.ca` does not redirect to https.
The JSON-LD block is live (the brief assumed none). The agent meta tags
come from Cloudflare's Search for Agents, not the repo. The Big Win text
is genuine (it was an FVSP campaign); the client's name is Fraser Valley
Specialty Poultry. No secrets in git history. No privacy page.

**Analytics comparison (recommendation only).**

| | Cloudflare Web Analytics | Zaraz (`zaraz.track`, optional GA4) | Google Analytics 4 | Worker side counts (Analytics Engine) |
|---|---|---|---|---|
| Cookies and consent | Cookieless beacon, no personal data; no banner | Zaraz itself is server side; GA4 through it still needs consent; Zaraz has a built in consent tool | Sets first party cookies; consent banner and Consent Mode expected | None: counts happen in the Worker |
| Custom events | No | Yes, `zaraz.track(name, props)` | Yes | Yes, any event the Worker sees, plus a same site beacon for clicks |
| Conversion reporting | No | Only if forwarded to GA4 (key events) | Yes, key events | Counts by SQL query; no built in funnel UI |
| Setup effort | One dashboard toggle | Dashboard tools and triggers, a few lines of JS | Script, consent banner, key events | One binding, about 30 lines in the Worker, a query script |
| Performance cost | Small beacon | Small Zaraz loader; GA4 runs off the page | gtag.js on the page | None on the page beyond a `sendBeacon` on click |
| Fit with current setup | Same zone | Same zone | Third party | Uses the existing Worker that already knows the true form outcome |
| Maintenance | None | Tool and consent settings | Banner, property, consent | Small; queries need an API token |
| Cost | Free | 1M events a month free, then $5 per million | Free | Free tier: 100,000 writes a day |

**Recommendation.** Web Analytics for pageviews, plus Worker side counts
in Analytics Engine for `form_submit_success` (written only after Apps
Script confirms the row), `form_submit_error`, and `package_inquiry_click`
(same site beacon). No cookies, no banner, no third party, and the
success count cannot be inflated by a client that never reached the Sheet.
Trade off: no ready made dashboard; a short query script gives the counts.
If a dashboard with conversion reports matters more than no banner, the
alternative is Zaraz forwarding to GA4 with Zaraz consent.

Sources: [Web Analytics](https://developers.cloudflare.com/web-analytics/about/),
[setup](https://developers.cloudflare.com/web-analytics/get-started/),
[zaraz.track](https://developers.cloudflare.com/zaraz/web-api/track/),
[Zaraz pricing](https://developers.cloudflare.com/zaraz/pricing-info/),
[Zaraz consent](https://developers.cloudflare.com/zaraz/consent-management/),
[Zaraz HTTP Events API](https://developers.cloudflare.com/zaraz/http-events-api/),
[Analytics Engine](https://developers.cloudflare.com/analytics/analytics-engine/),
[its pricing](https://developers.cloudflare.com/analytics/analytics-engine/pricing/),
[GA4 recommended events](https://support.google.com/analytics/answer/9267735),
[Consent Mode](https://developers.google.com/tag-platform/security/guides/consent).

**What changed.** [docs/handoff.md](docs/handoff.md): new "Phase A"
section. This entry. "Open items for Fernanda" updated.

**How it was checked.** `curl` of the live page, headers, robots.txt,
both sitemaps and all host and scheme combinations; repo, `dist/` and
the workers.dev host searched for the agent tags; full `git log -p`
scanned for secret patterns; Notion Project Library entries 04 and 05
and the source artwork read; Cloudflare and Google docs read on
2026-12-04.

## 2026-12-03, studioferns.ca connected

- **Decision.** Serve the page at studioferns.ca, which Fernanda bought
  with Cloudflare's nameservers, with `www.studioferns.ca` redirecting to
  it. Keep the workers.dev test address.
- **Why.** The business has its own name and domain now; one address per
  site keeps links and search results together.
- **What changed.** [wrangler.jsonc](wrangler.jsonc): both hostnames as
  custom domains, `workers_dev: true`, and `run_worker_first: true` so
  every request reaches the Worker. [worker.mjs](contact-backend/worker.mjs):
  a `www.` host gets a 301 to the bare domain with path and query kept.
  Notes: [handoff.md](docs/handoff.md), [README.md](README.md),
  [contact-form-setup.md](docs/contact-form-setup.md); Notion brief and
  Decision Log.
- **How it was checked.** The registry lists studioferns.ca, created
  2026-12-04 UTC, with Cloudflare nameservers. `wrangler deploy --dry-run`
  reads the config. Under `wrangler dev`, the page, a PNG, a missing path
  (404) and `/api/contact` behaved as before. Calling the Worker with
  `https://www.studioferns.ca/?plan=Website` returned 301 to
  `https://studioferns.ca/?plan=Website`; bare and workers.dev addresses
  passed through. Fernanda then added both hostnames to the Turnstile
  widget and the build variable `SITE_URL=https://studioferns.ca`; this
  entry's follow-up commit triggers the build that uses it. The live check
  waits on the new domain resolving.

## 2026-12-03, Business renamed to Studio Ferns

- **Decision.** Fernanda renamed the business from Ferns Studio to
  **Studio Ferns** and will give it its own domain instead of a path on
  fernandanauata.com.
- **Why.** An own domain leaves her current domain, email and portfolio
  untouched. `ferns.studio` costs about USD 40 a year; Studio Ferns avoids
  the double s of `fernsstudio` in a cheaper domain.
- **What changed.** Visible name: `site.name` and the title in
  [site-copy.ts](src/data/site-copy.ts), the About line in
  [section-copy.ts](src/data/section-copy.ts) (still draft), the alert
  subject and Sheet menu in [Code.gs](contact-backend/Code.gs). The logo
  file to add is now `public/brand/studio-ferns-logo.svg`
  ([index.astro](src/pages/index.astro), [Sections.tsx](src/components/sections/Sections.tsx)).
  [README.md](README.md), [handoff.md](docs/handoff.md) and
  [contact-form-setup.md](docs/contact-form-setup.md) use the new name.
  Internal names stay `ferns-studio` (package, repository, Worker and its
  test address), because renaming the Worker would change that address
  and drop its secrets. Earlier changelog entries keep the old name as
  history. Notion: the brief, hub card and Decision Log updated.
- **How it was checked.** `npm run typecheck`, `check:tokens` and the
  preview build pass. The built page has 11 "Studio Ferns" and no
  "Ferns Studio"; the browser title and structured data name read Studio
  Ferns. `studioferns.com` is registered but shows only a Wix "connect
  your domain" error page, so no business appears to use it.

## 2026-12-03, Notes brought up to date with the live contact form

- **Decision.** Record across the project notes that the contact form
  sends for real on the test site, with spam protection, instead of
  leaving older lines that say it is deferred or prepared only.
- **Why.** Fernanda asked for every note, handoff and changelog to carry
  this update; several still described the form as not sending.
- **What changed.** [handoff.md](docs/handoff.md): "Before launch", the
  earlier plan row 7, conflict C18, the form endpoint identifier, the
  superseded V-phase note, section 6 and the backend plan (now "live",
  with a "Spam protection" paragraph and the Worker as the endpoint
  host). [README.md](README.md): `PUBLIC_TURNSTILE_SITE_KEY` in the
  variables table, the backend checklist item ticked and a new launch
  item for the form. [scope-v2.md](docs/scope-v2.md): a dated note under
  the "form does not send yet" line, keeping Fernanda's brief as written.
  The setup guide already had the steps. "Open items for Fernanda" is
  unchanged: the launch reminder is there.
  In Notion (Design HQ): the hub's Ferns Studio card, the Landing Page
  Brief (current build, inquiry section, technical guardrail), Release
  Gates, the Decision Log (a new approved entry; the open hosting item no
  longer lists delivery), the Claude Code build changelog (a December 1
  to 3 section, reviewed through `3e797b7`), and progress notes on the
  "Connect and test inquiry flow" task and the "Verify backend contact
  delivery" release check, now In Progress rather than Done until the
  launch address is tested.
- **How it was checked.** Searched every Markdown note for the form,
  endpoint, spam and delivery wording and read each hit; the remaining
  mentions of "Your message is ready" describe the fallback without an
  endpoint, which still applies.

## 2026-12-03, Contact form: spam protection

- **Decision.** Protect the form with Cloudflare Turnstile in managed mode
  (Fernanda chose it over invisible mode and skipping it), checked by the
  Worker before anything reaches Apps Script. The Worker also checks the
  hidden honeypot field and a 3 second minimum fill time, and Apps Script
  saves and emails at most 20 inquiries a day. Links in messages stay
  allowed: clients often paste their current site.
- **Why.** The honeypot was checked only in the browser, so a bot posting
  straight to `/api/contact` passed every check; the per-IP limit of 5 a
  minute still let a flood through from many addresses and could use up
  Google's 100 emails a day.
- **What changed.** [worker.mjs](contact-backend/worker.mjs): refuses
  with 503 until `TURNSTILE_SECRET_KEY` is set, 400 for a missing token, a
  filled `website` field or under 3 seconds, and 403 when Cloudflare's
  siteverify rejects the token. [Code.gs](contact-backend/Code.gs):
  `DAILY_CAP`, checked after the duplicate check so a retry still succeeds.
  [ContactForm.tsx](src/components/ContactForm.tsx): loads Turnstile only
  with the same-site endpoint and a site key, renders the box above Send
  message, and sends the token, the honeypot value and the time the form
  was open; it asks for a fresh token after every send. Also
  [index.astro](src/pages/index.astro), [env.d.ts](src/env.d.ts),
  [.env.example](.env.example), one `site.ts` rule hiding the box until it
  renders, the setup steps in
  [contact-form-setup.md](docs/contact-form-setup.md) and the deploy
  notes in [handoff.md](docs/handoff.md).
- **How it was checked.** `npm run typecheck` and `check:tokens` pass.
  A preview build with Cloudflare's test keys ran under `wrangler dev`.
  With the always-fail secret, direct posts got 400 without a token, 400
  with the honeypot filled, 400 at 800 ms and 403 with a token. With the
  always-pass secret, a browser submission showed the "Success" box and
  got past every check to the (fake) Apps Script URL, 502 as expected;
  a retry got a fresh token and did the same. At 320px the box fits the
  form width. Live, after Fernanda added both keys and the push deployed:
  the page carries the site key, and direct posts to `/api/contact` got
  400 without a token and 403 with a fake one, so the Worker reads the
  secret. In the automated browser the box showed "Verify you are human"
  and the check was left unanswered, as bot checks are not completed for
  you. Fernanda then sent a pretend inquiry from her own browser: the box
  said "Success" with no click, the form showed **Message sent** and the
  alert email arrived.
  Fernanda then deployed the new `Code.gs` as a new version, which turns
  on the daily cap. The cap itself was not triggered: that would take 21
  inquiries in a day.

## 2026-12-03, Contact form: runtime secrets moved and Worker reply fixed

- **Decision.** Keep `CONTACT_SCRIPT_URL` and `CONTACT_SHARED_SECRET` only
  as runtime Secrets on the Worker, and have the Worker read Google's reply
  with `redirect: "manual"`.
- **Why.** The live form returned 503 because both values were under
  Builds → Variables and secrets, which the running Worker cannot read.
  After they moved, an inquiry was saved and emailed, but the visitor saw
  "Your message did not send": the Worker returned 502 because Workers
  rejects `redirect: "error"` without a compatibility flag.
- **What changed.** In Cloudflare (by Fernanda): both values added as
  Secrets under Runtime variables and secrets and removed from Builds;
  `PUBLIC_FORM_ENDPOINT` stays a build variable. In the repo:
  [worker.mjs](contact-backend/worker.mjs) now reads Google's reply with
  `redirect: "manual"`. Any further redirect still fails the `ok` check, so
  the Worker still never follows a second redirect.
  [handoff.md](docs/handoff.md) now lists the current deploy settings.
- **How it was checked.** With an empty inquiry, the live Worker went from
  503 to 400, so it found both settings. The Sheet had one row marked
  Sent and the alert email arrived. A replay of that inquiry through the
  live Worker returned 502. A copy of the Worker run on this Mac with
  logging (`wrangler dev`, wrong password) showed the "Invalid redirect
  value" error before the fix. After it, the second request got 200 with
  JSON. After the deploy, the same replay through the live Worker returned
  200 `saved: true`, and the Sheet still had exactly one row. A fresh
  inquiry typed in the browser is still to be confirmed by Fernanda.

## 2026-12-03, Contact inquiries saved before email

- Prepared the same-site `/api/contact` Worker and the paste-ready Google
  Apps Script in `contact-backend/`. A private Sheet keeps the inquiry if
  sending email fails. The Worker limits submissions and keeps the script URL
  and shared password in runtime secrets.
- Added routing in `wrangler.jsonc` and a retry ID in
  `src/components/ContactForm.tsx` for the same-site endpoint. Wrote
  `docs/contact-form-setup.md` for the dashboard setup and delivery check.
- Type checking and the preview build passed. Local mocks confirmed that
  invalid submissions and an incorrect password are rejected, a retry saves
  one row, and a mail failure leaves a saved row. Live delivery is pending.

## 2026-12-03, Public repository review before push

- GitHub reports the repository is public. Replaced the absolute checkout
  path in `docs/handoff.md` with a relative link. Added the source hero
  PNGs to `.gitignore` so the repository receives the optimized assets.
- Checked Git history and the commit's staged files with Gitleaks.
  Checked the ignored environment and credential paths. The contact form
  uses a public client endpoint when configured. Backend credentials and
  abuse controls belong on the server.
- Rebuilt the preview and verified it contains the four v2 exports.
  Both source PNGs and the v1 exports are excluded from the build.

## 2026-12-03, V1 hero excluded from the build

- Confirmed the approved v2 is the only hero artwork in the build.
  The nine v1 exports are out of `public/images`, and `scripts/build.mjs`
  strips the v1 source PNG from the output. The source stays in the repo.
- Rebuilt the preview and verified that `dist/images` contains exactly
  the four v2 hero exports and neither source PNG.

## 2026-12-03, V2 hero approved

- Fernanda approved the v2 hero. Moved the nine superseded v1 exports
  out of `public/images` and kept both source PNGs. Checked the preview
  build for all four v2 variants and confirmed the v1 exports are absent.

## 2026-12-03, V2 hero artwork and spacing

- Used the new source because its taller composition fits both the stacked
  and side by side layouts. Trimmed to 1001 × 882 with 16px of clear
  padding on each edge. Exported `hero-studio-v2-384` and
  `hero-studio-v2-768` as WebP and AVIF, at 384 × 338 and 768 × 676.
  The original v1 exports remain. The build excludes both source PNGs.
- In `src/components/sections/Sections.tsx`, `src/pages/index.astro` and
  `src/styles/site.ts`, used the artwork's intrinsic aspect ratio,
  updated its alt text and used existing tokens for the slot cap and
  spacing. The artwork stacks below the copy until 1024px. The side by
  side gap is 32px and the copy gets more width from 1280px.
  `scripts/build.mjs` keeps the v2 source out of the build.
- Checked Chrome from 320 to 1920px through the breakpoint boundaries.
  Slots at 375, 767 and 1440px measured 343 × 302, 384 × 338 and
  349 × 307. Checked 1× and 2× requests, alpha, eager loading,
  typecheck, preview build and both dev URLs.

## 2026-12-03, Single responsive hero illustration

- Replaced the three hero illustrations with the supplied composite in
  `Sections.tsx` and `site.ts`. Kept the 3:4 slot, existing position,
  breakpoint widths and motion. The alpha crop is 1748 × 1025, including
  a 16px margin on each side. The trimmed artwork is about 1.71:1.
- Exported 260, 520 and 1040px WebP, AVIF and PNG variants under
  `public/images/hero-studio-*`. The picture reserves space, requests the
  correct size by viewport and loads eagerly with high fetch priority.
  `scripts/build.mjs` excludes the supplied source PNG from the build.
- Measured the slot in Chrome from 320 to 1440px. The desktop maximum is
  about 258px, and the largest single-column slot is 515px. The 520px
  desktop WebP is 20,074 bytes. Verified responsive selection and source
  exclusion in the preview build.

## 2026-12-03, Studio logo and footer credit

- `Sections.tsx`, `site.ts`, `site-copy.ts` and `index.astro` share a
  studio-logo slot between header and footer and link both to the top.
  The footer aligns its identity, location and links to the content
  grid and stacks them on smaller screens.
- Kept the generated copyright year and put the new credit on its own
  line. Its bird photo opens in a popover through mouse hover, keyboard
  focus or touch. The popover uses native dismissal and adds no motion
  or layout shift.
- The build uses `scripts/landing-photo.mjs` and Sharp to size the photo
  for the 256px popover at 1× and 2× with WebP and AVIF, plus a JPEG
  fallback. Sharp is recorded in `package.json` and `package-lock.json`.
  The preview still uses a placeholder. Checked export dimensions with
  a fixture, passed the production build with temporary assets, and
  checked the grid and popover in Chrome.

## 2026-12-03, Landing section labels and name placeholder

- Applied the five requested labels in `section-copy.ts`, `plans.ts`,
  `questions.ts` and `site-copy.ts`. Updated the name placeholder in
  `contact-copy.ts`. Checked the rendered copy in Chrome.

## 2026-12-03, Filled product skill chips

- Brought the filled variant of Portfolio-framer's Chip into the existing
  Astro port in `Chip.tsx` and `site.ts`. Kept the source's medium pill
  typography, shape and spacing. The product section in `Sections.tsx`
  requests the filled variant.
- `scripts/check-contrast.mjs` measures foreground `text.onDark`
  on `background.inverseBrand` at 11.44:1, passing WCAG AA.

## 2026-12-03, Shared testimonial quote mark

- Added the existing Lucide quote SVG as a token-sized opening quote mark
  in Portfolio-framer's `DesignSystem/QuoteMark.tsx`. Copied that module
  into Ferns Studio, recorded its hash in `src/design-system/SYNC.md`,
  and used it in the testimonial card in `Sections.tsx` and `site.ts`.
- Checked the decorative SVG in Chrome. The other decorative mark is in
  Portfolio-framer's `Components/Sections/Home/Testimonials.tsx`.

## 2026-12-03, Active section navigation

- Followed Portfolio-framer's SectionNav offset and active section logic
  in `landingInteractions.ts` and `site.ts`. The header measures its
  sticky height, keeps the clicked section clear of the bar and marks
  the current destination with `aria-current="location"` during scroll.
  Loaded the behavior in `index.astro`.
- Checked click, touch, active styling and anchor offsets in Chrome.
  Preview build, type, token, contrast and spring checks passed.
  The sync check still reports six pre-existing copied files behind.

## 2026-12-01, Footer layout and copyright

- Kept the divider in the shared 1080px content container and removed the
  extra 40px above it so the contact section's standard spacing sets the gap.
  In `src/styles/site.ts` and `src/components/sections/Sections.tsx`, grouped
  the studio identity and links at opposite ends of a vertically centered
  row from tablet up, and stacked the groups at the left on mobile.
- Reduced the mountain mark from 120px to the existing 26px size token and
  its gap from 16px to 8px. Added a left-aligned 11px caption with the
  existing light sage token, which has 7.48:1 contrast on the dark green
  footer. The standard muted token has 2.24:1 contrast there.
- Added the copyright wording to `src/data/site-copy.ts`. The year comes
  from the date at build time and refreshes on page load in
  `src/pages/index.astro` so the static deployment can roll over.
- `git diff --check`, `npm run typecheck` and `npm run build` passed.
  The built HTML contains the two rows, the 2026 credit and the year update.

## 2026-12-01, Landing page copy refresh

- Fernanda supplied shorter landing page copy and clarified where clients
  can meet, how they work with her, and what each package includes.
- Updated the hero in `src/data/site-copy.ts`, Services, About, Process and
  Testimonials in `src/data/section-copy.ts`, the quoted phrase in the
  Cardero card in `src/data/projects.ts`, and package descriptions, buttons
  and savings badge in `src/data/plans.ts`. Updated the location answer in
  `src/data/questions.ts` from “small businesses” to “businesses”. The FAQ
  has no question about working with businesses outside Vancouver.
- In the follow-up, Fernanda restored the original About heading in
  `src/data/section-copy.ts` and removed the bundle badge and featured
  outline via `bestValue: null` in `src/data/plans.ts` so all cards use
  their standard Surface border.
- Removed the breakpoint rule in `src/styles/site.ts` that reserved
  space above pricing card titles for empty badge rows. The title is
  now the first visible grid item at every width, with the existing
  stacked layout and featured badge styles preserved.
- Updated the answer to “Where are you based?” in `src/data/questions.ts`
  to say Fernanda meets clients in person across Greater Vancouver and
  the Fraser Valley and works remotely with clients anywhere.
- Removed the hero eyebrow at Fernanda's request. The data in
  `src/data/site-copy.ts` omits the optional field, and the Hero in
  `src/components/sections/Sections.tsx` renders it only when supplied,
  so the heading is the first item in the grid. Confirmed in the preview
  build that the eyebrow and its grid slot are gone.
- Checked the copy diff, ran `npm run typecheck` and `npm run build:preview`
  successfully, and checked the built page for the package buttons, badge,
  Services location line, Cardero description, contact reply time and
  removal of the Testimonials intro.
- Finalized the About introduction and both dialog paragraphs in
  `src/data/section-copy.ts` to describe Fernanda's role and experience.
  Set `draft` to `false`. Verified with `git diff --check`,
  `npm run typecheck` and `npm run build`. The production placeholder
  check found no placeholders in the built HTML.

- Updated the Website card description in `src/data/plans.ts` to explain
  what customers can do on the site. Updated process steps 2 and 3 in
  `src/data/section-copy.ts` to clarify how the first meeting works and
  when clients see drafts and get revision rounds. Verified with `git diff --check`,
  `npm run typecheck` and `npm run build`.

## 2026-12-01, Cloudflare Workers test deploy

**Decision.** Deploy the [Cloudflare Workers test site](https://ferns-studio.ferns-studio.workers.dev)
automatically on pushes to `main`.

**Why.** The About copy awaits approval, so the test site uses
`npm run build:preview`. Switch to `npm run build` before launch.

**What changed.** Recorded the test deployment in [the handoff](docs/handoff.md#current-next-steps)
and added the build switch and `robots.txt` decision to the open items here.
The deploy command is `npx wrangler deploy --assets=./dist --name=ferns-studio --compatibility-date=2026-12-01`.
`PUBLIC_FORM_ENDPOINT` is intentionally unset.

**How it was checked.** Compared both files with the supplied deployment settings
and ran `git diff --check`.

## 2026-12-01, Removed the unused Product teams illustration

Removed `public/images/product-teams.webp` and its row in `IMAGES.md` because the page uses separate illustrations. `npm run build:preview` passed. Typecheck, tokens, contrast, and springs passed individually. The sync check was skipped because the local Portfolio-framer checkout is on `portfolio-refresh`.

## 2026-11-28, Design HQ reflects the Ferns Studio name and launch status

**Decision.** Record Ferns Studio as the business name in Design HQ and
keep Fernanda Nauata as the founder and portfolio identity.

**Why.** Fernanda chose a distinct name for her independent design business.
The Notion brief and launch tasks needed to reflect the decisions now in
the build.

**What changed.** Updated the Notion hub, landing page brief, decision log,
build changelog, release gates, and gallery references. Recorded the private
GitHub repo and current verification. Updated release task statuses for project
integration, reply wording, and email-only contact. Reopened staging and
publishing in Master Tasks. This entry records the changes in the repository.

**How it was checked.** Fetched the edited Notion pages and confirmed
the naming decision, build revision, release notes, and historical labels.

## 2026-11-27, The repo is on GitHub, private, `main` only

**Decision.** Fernanda gave the go to create a private GitHub repo and
push `main`. The two `handoff-phase-0*` branches stay local.

**Why.** A backup off her Mac and a place for future work, without
making anything public.

**What changed.** New private repo
[fernandanauata/ferns-studio](https://github.com/fernandanauata/ferns-studio),
default branch `main`. Local `main` tracks `origin/main`. No files
changed except this entry.

**How it was checked.** `gh repo view` reports `PRIVATE` with default
branch `main`. `git ls-remote origin` lists only `refs/heads/main`, at
the same commit as local `main` (238c99f, 111 commits).

## 2026-11-27, Pre-push security review and hardening before GitHub

**Decision.** Before the first push to a private GitHub repo, Fernanda
asked for a security review, then approved four fixes: scan with
gitleaks, widen `.gitignore`, use her GitHub noreply email for future
commits in this repo, and let `check:sync` run without the
Portfolio-framer folder. She set aside the history rewrite, the doc
cleanup and `npm update` for now. Only `main` will be pushed.

**Why.** Secrets or personal data that reach GitHub can't be fully taken
back, and anyone cloning the repo should be able to run the checks.

**What changed.**
- `.gitignore`: adds key and certificate files (`*.pem`, `*.key`, `*.p12`,
  `*.pfx`, `*.crt`), credential and service account JSON, `.npmrc`, logs,
  local databases (`*.sqlite`, `*.sqlite3`, `*.db`), editor folders
  (`.vscode/`, `.idea/`, swap files) and `Thumbs.db`.
- [scripts/check-sync.mjs](scripts/check-sync.mjs): when the source repo
  folder is missing it prints one line and checks only the SYNC.md
  hashes, instead of warning once per file.
- Git config for this repo only (`.git/config`, not tracked): `user.email`
  is the GitHub noreply address. Existing commits are unchanged, and the
  global git email is unchanged.
- No other file changed. Review findings: no secrets in the files or the
  history, no tracked junk files, 0 npm audit vulnerabilities, all
  packages are the real ones from registry.npmjs.org.

**How it was checked.** gitleaks 8.30.1 found no leaks in the history
(all refs, 112 commits with file changes; the other 17 have none) or in
the folder. `git ls-files -ci --exclude-standard` lists no tracked file
matching the new ignore patterns. `check:sync` with
`DS_SOURCE=/nonexistent` passes on the 16 SYNC.md hashes. With the real
folder it still reports six files behind, as expected.
`git config --local user.email` shows the noreply address.

## 2026-11-27, Ferns Studio recorded in Notion Memory

**Decision.** At Fernanda's request, the studio name is saved where her
other projects and agents can find it: her Notion Memory.

**Why.** So every project, not only this repo, knows the business is
called Ferns Studio.

**What changed.** Nothing in this repo except this entry. In Notion: a new
Work memory "Ferns Studio" (the name, what the studio offers, when to use
the studio name and when her own, what still carries her own name, where
this page's repo lives), and a "Current work" line on her "About
Fernanda" page linking to it.

**How it was checked.** The memory page was fetched back after saving and
reads as written.

## 2026-11-27, The project is called Ferns Studio

**Decision.** Fernanda named the project Ferns Studio, both on the page
and inside the repo. The tab title reads "Web & Logo Designer in Vancouver
| Ferns Studio". Her own name stays in the About copy, the contact email,
the portfolio link and the search data as the studio's founder.

**Why.** A studio name for the business, chosen by Fernanda.

**What changed.**
- [site-copy.ts](src/data/site-copy.ts): `site.name` is "Ferns Studio"
  (header, `og:site_name`, search data), `site.title` ends in "Ferns
  Studio", the footer line reads "Ferns Studio · Vancouver, BC". New
  `site.owner` holds "Fernanda Nauata".
- [index.astro](src/pages/index.astro): the ProfessionalService search
  data adds `founder`, a Person named from `site.owner`, so searches for
  her name still find the page.
- [README.md](README.md) title, and the package name in
  [package.json](package.json) and `package-lock.json`, are
  `ferns-studio`. The folder keeps its name (see open items).

**How it was checked.** In the browser the tab title, the header, the
footer line, `og:site_name` and the search data's `founder` all read as
above, and the header still fits on one row. `npm run typecheck` passes.

## 2026-11-27, Phones: "More about me" full width; carousel controls centred

**Decision.** From Fernanda's first review on her own phone: the About
section's "More about me" button fills the width on phones like the page's
other main buttons, and the Recent work controls (previous, "1 of 7",
next) sit centred under the cards instead of on the left.

**Why.** Seen on her iPhone: the button sat at its own width, out of step
with the full width hero buttons, and the controls left aligned under a
centred looking card read as off balance.

**What changed.**
- [Sections.tsx](src/components/sections/Sections.tsx): the About button
  uses the Button's own `fullWidth="mobile"` instead of `"never"`. Tablet
  and desktop keep its natural width.
- [site.ts](src/styles/site.ts): `.work-carousel__nav` is a centred flex
  row below 768px. From 768px up the existing rule still puts the controls
  on the right of the heading row.

**How it was checked.** In the browser at 375 × 812 the button measures the
full content width (343px between 16px gutters) and the controls have 84px
on each side. At 1280 × 900 the button keeps its natural width (193px) and
the controls stay flush right in the heading row. `npm run typecheck` and
`check:tokens` pass. Phones on the same Wi-Fi can review the dev server
with `npm run dev -- --host` at the Mac's network address, port 4321.

## 2026-11-26, Only the published Type table roles; no bold

**Decision.** Fernanda asked why text looked bold when her design system
has no bold, and decided the page uses only the roles in the published
Nest Atlas Type table: H1 to H4, Sub, Body S, Body XS, Label, Eyebrow and
Mono label. Never emphasis, emphasisLarge, subheading or cardTitle. The
eyebrows stay as they are. The design system Button keeps its own
`button` role. This replaces the 2026-11-07 hero H1 (h2 size times 1.5
at weight 500).

**Why.** The heavier text came from Tokens.tsx roles at 500 and 600 that
the Type table does not show, and the form confirmation used a browser
bold of 700. Intro text, call to action lines and quotes are running
text, so they take Sub, not a heading role. The placeholder name takes
Body S so it stays one step above the Body XS label under it.

**What changed.**
- Hero H1: `typography.h1` as Text sets it (34px on phones, 64px from
  about 1067px, weight 300). [site.ts](src/styles/site.ts) only keeps
  balanced wrapping.
- Emphasis to Sub: "What was needed" and "What I delivered" in the
  project dialogs, "View project" on the cards, testimonial client names.
- FAQ questions: H4 (16 to 18px, Inter Display 300).
- Subheading to Sub: the intro paragraphs, call to action lines,
  testimonial quotes outside the carousel, and the Product teams and
  Steps intros.
- Placeholder project name: Body S.
- Form plan line: the chosen plan keeps the line's weight (400).
Files: [site.ts](src/styles/site.ts),
[Sections.tsx](src/components/sections/Sections.tsx). Open item added for
the Type table gap in Portfolio-framer.

**How it was checked.** A script matched every visible text element
against the Type table roles plus `button` at 320, 375, 768, 1024 and
1440px: every element matches, and nothing is above weight 400 except
the eyebrows. The plan line's emphasised plan computes to 400. The H1 and
main button stay above the fold (button bottom 471 of 667 at 375x667,
512 of 568 at 320x568, 626 of 900 at 1440x900). `npm run typecheck`,
`check:tokens`, `check:contrast` (output identical to before) and
`check:springs` pass.

## 2026-11-26, Typography follows the tokens everywhere

**Decision.** Fernanda asked for a typography audit against the tokens,
then approved every recommended fix, and set a standing rule: never hard
code typography, colour, padding or any value that has a token.

**Why.** Four text styles mixed roles or used a raw value, and the
Recent work section scaled its headings against the carousel, not the
window, so they did not match the other sections between about 530 and
800px.

**What changed.** All in [site.ts](src/styles/site.ts):
- About tags ("16+ years of design", "Based in Vancouver, BC"):
  `typography.bodyS` in full (14px, weight 400; was weight 500).
- Testimonial quote mark: `typography.h1` in full (weight 300, line
  height 1.2; was weight 400 and a raw line height of 1). Its box stays
  `space-8` tall, so nothing around it moves.
- Header name: `typography.h4` in full (16px on phones, 18px from about
  720px; it mixed subheading size and line with h4 weight).
- "Step" labels: the whole `typography.eyebrow` role and
  `letterSpacing.eyebrow` (was the deprecated `eyebrowWide` alias, same
  0.08em).
- Gallery thumbnails: `size.touchTarget` instead of a raw 44px.
- Recent work: the carousel is no longer a size container. Card widths
  use the track's width in percent with the same formulas, so cards are
  unchanged, and the heading and card titles now scale like every other
  section.
The hero H1 stays as decided on 2026-11-07 (h2 size times 1.5, weight
500).

**How it was checked.** A script in the dev preview matched every visible
text element's size, weight, line height and font against the token
roles at 375, 768, 1024 and 1440px: everything matches a role except
the decided hero H1. Card widths and positions are identical before and
after (300, 464.66, 358.8 and 480px). At 768px "Recent work" is now
30.72px like the other h2s (was 30.12px) and card titles 23.04px (was
22.59px). The carousel still runs 1 to 7 of 7 with next turning off and
16px after the last card at 375px. Screenshots at 375. No console
errors. Portfolio-framer's latest `Tokens.tsx` has the same typography
section as this copy. `npm run typecheck`, `check:tokens`,
`check:contrast` (output identical to before) and `check:springs` pass.

## 2026-11-26, Project dialog: tags under the title on phones; images settled

**Decision.** Fernanda chose to move the dialog's tags under the project
title on phones, so the top bar keeps one row. She approved the gallery
alt text and titles as drafted, and decided that GreenScene 04 (the post
with "Lorem ipsum" text) and InThink 01 stay out of the dialogs for good.

**Why.** With three tags, the tags and the Close button wrapped to two
rows at 375px (an 88px top bar).

**What changed.** [Sections.tsx](src/components/sections/Sections.tsx):
the dialog renders the tags twice, in the top bar and right under the
title; [site.ts](src/styles/site.ts) displays only one of them (the top
bar from 768px up, under the title on phones), so screen readers hear the
tags once. [gallery.ts](src/data/gallery.ts) comments record the approval
and the two left out images. Three open items removed. Handoff updated.

**How it was checked.** Dev preview, LED Light Therapy dialog: at 375 the
top bar is one row (76px: the 51px Close button and padding), the tags
show 16px under the title on one row, and the top bar copy is hidden. At
768, 1024 and 1440 the tags show in the top bar on one row (84px) and the
copy under the title is hidden. Screenshot at 375. `npm run typecheck`,
`check:tokens`, `check:contrast` and `check:springs` pass.

## 2026-11-26, Recent work: projects can have more than one category

**Decision.** Fernanda asked for some projects to carry more than one
tag, and approved this list (same three categories, main one first):
LED Light Therapy: Websites, Branding, Print. FourBurgers & FourCafé:
Print, Branding. GreenScene Agritek: Branding, Websites, Print. The Big
Win: Websites. Cardero Clothing: Branding, Print. Fraser Valley Poultry:
Websites, Branding, Print. InThink Group: Branding. This replaces "one
category per card" from earlier on 2026-11-26.

**Why.** Most projects delivered across more than one service, and a
single badge hid that.

**What changed.** [projects.ts](src/data/projects.ts): `service` is now
`services`, a list of one to three. [Sections.tsx](src/components/sections/Sections.tsx):
`ProjectTags` shows them as a list of badges on the card and in the
dialog's top bar; a project needs at least one to count as complete.
[section-copy.ts](src/data/section-copy.ts): the sample category is a
list. [site.ts](src/styles/site.ts): `.project-tags`.

**How it was checked.** Dev preview: at 375, 768, 1024 and 1440 every
card keeps its tags on one row, inside the card, and all cards stay the
same height (491, 573, 518 and 586px). At 1440 the card height is
unchanged, so the controls and cards still sit above the fold. In the
dialog the tags sit on one row from 768px up; at 375 the three tags and
the Close button need two rows, so the top bar grows to 88px (nothing is
cut off; listed as an open item). `npm run typecheck`, `check:tokens`,
`check:contrast` and `check:springs` pass; `build:preview` reports only
the About draft.

## 2026-11-26, Recent work carousel: no scrolling past the last card

**Decision.** Fernanda found that "next" kept going after the last card
was on screen, until the last card sat at the left with a large empty area
on the right. The track now ends one page gutter after the last card, and
"next" turns off there. A bug fix, no options needed.

**Why.** The end padding was sized so the last card could reach the left
stop. With option A on wide screens that left most of the track empty.

**What changed.** [site.ts](src/styles/site.ts): the track's end padding
is the page gutter. [index.astro](src/pages/index.astro): every stop is
clamped to the end of the track (`workPos`); the cards that share the end
stop count as the last card, so the counter reads "7 of 7" there and
"next" turns off; "previous" from the end skips to the first stop that
moves the track. At 1440 that means 5 of 7, then 7 of 7.

**How it was checked.** Dev preview, stepping with the buttons and the
arrow key, and scrolling straight to the end (no snap back):
1440: 1, 2, 3, 4, 5, 7 of 7, the last card ending at 1361 of a 1425px
track (one 64px gutter), arrow right at the end does nothing, back down to
1 of 7. 1024: the same, ending at 945. 768: ends at 721. 375: every card
1 to 7, the last ending 16px from the right edge with card 6 peeking in.
No horizontal page scroll. `npm run typecheck` passes.

## 2026-11-26, Recent work: every project image in a thumbnail gallery

**Decision.** Fernanda asked for each project dialog to show all of the
project's images, and chose the main image with thumbnails (over a stacked
scroll and a small slider). The cover comes first, then the numbered
images. Left out, as proposed: The Big Win 01 and FourBurgers 02 (the same
files as their covers) and InThink 01 (the cover logo again with a label).
Also left out until it is fixed: GreenScene 04, where one social post
still reads "Lorem ipsum dolor sit amet". Alt text is the draft shown to
Fernanda, unchanged.

**Why.** One image undersold projects with five deliverables. Thumbnails
keep the dialog short, so the button to the form stays close on phones,
and the swap is instant, so reduced motion needs nothing extra.

**What changed.**
- [gallery.ts](src/data/gallery.ts) (new): per project, each image's source
  file, short title and alt text; the cover reuses its alt text from
  images.ts.
- [export-gallery.mjs](scripts/export-gallery.mjs) (new): writes
  `public/images/work/<project>-<n>.webp` at 1200 × 900 and `-thumb.webp`
  at 320 × 240, refuses sources that are not 4:3, and keeps each file under
  150 KB (quality 82; 30 images, 6 to 98 KB, thumbnails 1 to 13 KB, 1.3 MB
  in all).
- [Sections.tsx](src/components/sections/Sections.tsx): `ProjectGallery`
  in the dialog: the large image (intrinsic size, `object-fit: contain`,
  so no stretching), a caption "2 of 5" plus the title as a polite live
  region, and a list of thumbnail buttons named by title with
  `aria-current` on the shown one. A project is only complete when every
  gallery image has a title and alt text.
- [previewDialog.ts](src/scripts/previewDialog.ts): a thumbnail swaps the
  image, alt text, counter and title; left and right arrows move between
  thumbnails; closing resets to the first image. The image addresses are
  set only when a dialog opens, because Chrome fetched the lazy images in
  closed dialogs (all covers and thumbnails, about 0.5 MB) once the
  section neared the screen.
- [site.ts](src/styles/site.ts): `.work-gallery` styles; the shown
  thumbnail has a strong `brand.primary.700` border, others a hairline.
- [section-copy.ts](src/data/section-copy.ts): `galleryLabel` "Project
  images". [handoff](docs/handoff.md) and the README checklist updated.

**How it was checked.** Dev preview: on a fresh load with the page
scrolled to the end, no gallery file loads; opening Cardero loads its
1200px image and five thumbnails only. FourBurgers: a click on thumbnail 3
shows `fourburgers-3.webp`, "3 of 5 Burger menu brochure" and moves
`aria-current`; the right arrow goes to 4 and stops at the last; closing
resets to 1; the carousel stays at scroll 0 throughout. Sizes, dialog
open: 1440 x 900 image 523 x 392, thumbnails 98 x 74, the whole dialog
fits (639px tall, no inner scroll); 1024 x 768 460 x 345, fits; 768 x 1024
326 x 244, thumbnails 59 x 44; 375 x 812 343 x 257, thumbnails 62 x 47,
the sheet scrolls to the button. No sideways scroll in the dialog at any
width. Screenshots at 1440 and 375. `npm run typecheck`, `check:tokens`,
`check:contrast` and `check:springs` pass; `npm run build:preview` builds
and reports only the About draft. `check:sync` not run (known, see the
handoff).

## 2026-11-26, Recent work carousel: option A, content on the left from the start

**Decision.** Fernanda chose option A of three (A: track starts near the
window edge; B: looping with the previous card peeking in on the left; C:
contained in the content column). The track now starts one page gutter
from the window's left edge at every width, and the controls move into the
heading's row from 768px up.

**Why.** At 1440 the first card left a 172px empty strip between the window
edge and the first card. A fills it without cloned slides (B) and keeps the
strongest projects in the first view. Also, with the heading at the top of
the screen the controls ended at 960px, below a 900px fold; in the heading
row they sit at 113 to 157px. Accepted trade off: on screens wider than
the content column the first card starts left of the heading, not in line
with it.

**What changed.** [site.ts](src/styles/site.ts): `--work-edge` is the page
gutter, `.work-carousel` uses grid areas (phones: heading, cards, controls;
768px up: controls share the heading row on the right, centred on the
heading line, only the buttons take clicks). [Sections.tsx](src/components/sections/Sections.tsx):
the heading moved inside `.work-carousel`, and the controls now come before
the cards in reading order.

**How it was checked.** Dev preview, measured: 1440 x 900, first card at
64px, about 2.75 cards, controls 113 to 157px centred on the heading (112
to 157px), cards end at 816px; arrows step 2, 3, 4, back to 3 with real
clicks; the last card reaches the 64px spot. 1024: first card at 64px, in
line with the heading. 768: 1.5 cards from 32px. 375: 80% card from 16px
with the next one peeking, controls below the cards. No horizontal page
scroll at any width.

## 2026-11-26, Recent work: every card opens its dialog right away

**Decision.** Fernanda asked that a click on any card open its project
dialog at once, without moving the carousel. The "tap a side card to bring
it to the current spot" behaviour is gone and every card's button is back
in the tab order. Arrows, arrow keys, swipe and the counter are unchanged.

**Why.** A side card that moved instead of opening read as broken, and
keyboard users could only reach one card at a time.

**What changed.** [index.astro](src/pages/index.astro): the capture phase
click handler, the tab order switching and the focus following code are
removed from the carousel script. [previewDialog.ts](src/scripts/previewDialog.ts):
focus goes back to the opener with `preventScroll`, so closing the dialog of
a half visible card does not scroll the track. [site.ts](src/styles/site.ts):
the side card pointer rule is removed. Comment updated in
[Sections.tsx](src/components/sections/Sections.tsx).

**How it was checked.** In the dev preview at 1024px, a real click on the
half visible third card opened "GreenScene Agritek" with the track still at
scroll 0; Escape closed it, focus returned to that card's button and the
track stayed at 0. All seven buttons have tab index 0.

## 2026-11-27, Recent work carousel aligned with the content column

**Decision.** Fernanda asked to fix the desktop carousel: a large empty gap
on the left, the counter and arrows at opposite edges, and side cards
that made it read as a row of columns. The current card now sits on the
content edge at every width, in line with the "Recent work" heading, with
the following cards running to the window edge and the last visible one
cut about halfway. Previous, the counter and next sit together on the
same edge.

**Why.** Centring the first card left half a card of empty space on its
left, and at 1440px the three visible cards were almost whole, so it
looked like a grid. Aligning with the content column matches every other
section, and a card cut at the window edge is the clearest carousel cue.
Phones already worked this way.

**What changed.** `.work-carousel` in `src/styles/site.ts`: one start
aligned layout. `--work-edge` is the content column's left edge, computed
like `.container` (gutter 16, 32 or 64px, max 1080px); it sets the track's
start padding and scroll padding. Card width: 80% on phones (unchanged),
one and a half cards from 768px, two and a half cards from 1024px at most
30rem. The end padding lets the last card reach the edge. The counter sits
between the arrows, centred in a fixed width with tabular figures so the
buttons never shift. `RecentWork` in `src/components/sections/Sections.tsx`
reorders the controls; comments in `src/pages/index.astro` updated (the
scroll math already read the snap alignment and scroll padding, so it is
unchanged). Handoff decision updated.

**How it was checked.** In `npm run dev`, first card left edge against the
heading's: 173 and 173 at 1440px, 64 and 64 at 1024, 32 and 32 at 768, 16
and 16 at 375. Visible share of cards 1 to 3: 100, 100, 54% at 1440 and
1024; 100, 53% at 768; phones keep the 300px card with the next one from
332px. Controls start on the same edge at every width. At 1440 × 900 the
section from its top to the arrows is 867px. After Next, after a side
card tap and at the last card, the current card settles back on the edge;
at 768 a side card tap moves it and a second tap opens its dialog. All
cards the same height, no horizontal page overflow. `npm run typecheck`,
`check:tokens`, `check:contrast` and `check:springs` pass. Not checked: a
real phone, a screen reader, Reduce Motion.

## 2026-11-26, Real projects in a flat carousel; hero, services and reply time

**Decision.** Fernanda approved, in this session: seven real projects in
Recent work, shown in a carousel instead of the three card grid, flat at
launch; hero headline option B; Services copy that combines the current
wording with the Notion V2 deliverables; "I'll reply as soon as I can.";
email only, no booking link; pricing unchanged. Full list in the
[handoff](docs/handoff.md), "Decisions of 2026-11-26".

**Why.** The three sample cards were the main launch blocker, and the
Notion Project Library had seven projects ready with images in
`image-sources/DONE`. A carousel keeps working as more projects are added.
The 3D side cards were estimated at 60 to 80% more work than a flat
carousel with a peek (a second, step based layout for desktop, because the
motion rule bans scroll linked motion, plus Safari and focus testing), so
they move to after launch. The headline keeps the first person voice while
reading as a small studio.

**What changed.**

- Images: seven covers converted from `image-sources/DONE/<project>/Cover.png`
  (1400 × 1050) to 800 × 600 WebP at quality 85, 4 to 50 KB each, in
  `public/images/project-*.webp`. The sample `project-1` to `project-3`
  files are removed. Slots and alt text in `src/data/images.ts`; the
  `IMAGES.md` table updated. The dialog can show the image up to 685px
  wide, so on sharp tablet screens it is slightly soft; a 1200 × 900
  export would fix that if wanted.
- Projects: `src/data/projects.ts` has the seven projects in this order:
  LED Light Therapy (Websites), FourBurgers & FourCafé (Print), GreenScene
  Agritek (Branding), The Big Win (Websites), Cardero Clothing (Branding),
  Fraser Valley Poultry (Websites), InThink Group (Branding). Card text
  from the Notion Project Library, trimmed to 22 and 110 characters.
  Hyphens removed for the no dashes rule: "Chinese speaking", "Chinese
  language", "Sub brand", "customer facing". Notion's "Modal
  introduction" is not used; the dialog has no place for it.
- Carousel: `RecentWork` in `src/components/sections/Sections.tsx`, styles
  `.work-carousel` in `src/styles/site.ts`, script in `src/pages/index.astro`
  next to the testimonial one, labels in `recentWork` in
  `src/data/section-copy.ts`. Scroll snap track the full page width.
  Phones: card 80% wide at the left gutter, the next one peeks in by about
  40px. From 768px: centred, 48% wide; from 1024px: 28rem or 34% wide.
  Arrow buttons ("Previous project", "Next project"), arrow keys on the
  track or a card, and a polite live counter "1 of 7". Only the current
  card's button is in the tab order and opens the dialog; a click on a
  side card brings it to the current spot. Smooth scrolling only with
  reduced motion off. Without the script the cards still swipe and open.
- Hero: "Small studio. Thoughtful design. And I'm right in your
  neighbourhood." in `src/data/site-copy.ts`.
- Services: the three card bodies in `src/data/section-copy.ts` now name
  landing pages and redesigns, simple guidelines, and menus, packaging,
  signs and social posts. Illustrations unchanged.
- Contact: `replyTime` is "I'll reply as soon as I can." in
  `src/data/contact-copy.ts`.
- Booking: the launch item is dropped from `README.md` and the handoff;
  `PUBLIC_BOOKING_URL` stays in the code, unset, documented as not used.
- Handoff: decisions, the domain renewal note and the after launch list
  (V2 footer, more projects, 3D effect).

**How it was checked.** In `npm run dev` at 375, 768, 1024 and 1440px:
first card in place, all seven cards the same height, no horizontal page
overflow; Next twice gives "3 of 7"; tapping a side card moves it without
opening a dialog; a real ArrowLeft press steps back and focus follows to
the new card's button; the current card opens its dialog and focus
returns to it on close; at the last card Next is disabled and focus moves
to Previous. At 1440 × 900 the section from heading to arrows is 843px
tall. Hero fold rule: main button ends at 535 of 667 (375px) and 560 of
568 (320px), both above the fold. Services cards stay level at 768px.
`npm run typecheck`, `check:tokens`, `check:contrast` (all 123 pairs pass)
and `check:springs` pass. `npm run build` stops only on the About draft.
`check:sync` fails on design system files changed in Portfolio-framer, not
in this change. Not checked: a real phone, a screen reader, Reduce Motion.

## 2026-11-22, Cursor source PNG kept only in image-sources

**Decision and why.** Keep source PNGs in `image-sources/` only, so the
project root has no stray artwork.

**What changed.** Removed `product-cursor.png` from the project root. It was
never in git, and an identical copy is already in
`image-sources/product-cursor.png`.

**Checked.** Both files had the same SHA-1 checksum before the root copy was
removed. `git status` shows no untracked files.

## 2026-11-14, Product artwork directly on sage

**Decision and why.** Remove the near-white backdrop so the three
illustration layers sit directly on the existing sage section.

**What changed.** Removed the backdrop pseudo-element in
`src/styles/site.ts`. It used `background.default` (`#FAFBFA`).

**Checked.** Verified the composition in the narrow browser preview.
The token check and preview build passed.

## 2026-11-14, Green cursor for Product teams

**Decision and why.** Use Fernanda's updated green cursor in the layered
product illustration.

**What changed.** Replaced `public/images/product-cursor.webp` with a
240 × 240 transparent WebP from the updated PNG in `image-sources/`.
The export is 4,480 bytes, down from 40,900 bytes.

**Checked.** Verified the dimensions, alpha channel, and green cursor in
the browser. The preview build passed.

## 2026-11-14, Final layered artwork for Product teams

**Decision and why.** Use Fernanda's three supplied PNGs as transparent
WebPs to reduce download size while keeping the separate animation layers.

**What changed.** Exported `product-browser.webp`, `product-cursor.webp`,
and `product-shapes.webp` into `public/images/` at their original slot
dimensions. Connected all three in `src/data/images.ts`. The original PNGs
are in `image-sources/`.

**Checked.** Verified the dimensions, alpha channels and browser rendering.
The three WebPs total 38,938 bytes, down from 739,827 bytes. The preview
build passed and reports no empty Product teams slots.

## 2026-11-14, Three artwork layers for Product teams

**Decision and why.** Split the composition into a sage browser with its
backing, a muted plum cursor, and a still group of shapes with a lavender
pill. Give the cursor a shorter, smaller drift than the browser.

**What changed.** Added three sized placeholders in `src/data/images.ts`
and placed them in `src/components/sections/Sections.tsx`. Set their
positions and motion in `src/styles/site.ts` and updated the slot list
in `docs/handoff.md`.

**Checked.** Verified all three labels and their positions in the browser.
Preview build, type, token, contrast and spring checks passed. The
production content guard reports all three empty slots. The full check
still stops at the known design-system sync mismatch.

## 2026-11-14, Parrotlet scaled up by 25%

**Decision and why.** Increase the bird by 25% at Fernanda's request
while keeping its perch near the upper-right roofline.

**What changed.** In `src/styles/site.ts`, widened the bird from 14% to
17.5% of the hero figure and anchored it from the bottom so the extra
height extends upward around the same perch.

**Checked.** Reviewed the narrow browser preview.
`npm run check:tokens` and `git diff --check` passed.

## 2026-11-14, Smaller parrotlet closer to the storefront

**Decision and why.** Halve the bird's size and bring it closer to the
roofline so it reads as part of the storefront composition.

**What changed.** In `src/styles/site.ts`, reduced the bird's width from
28% to 14% of the hero figure and shifted it down and inward.

**Checked.** Verified the placement in the desktop preview.
`npm run check:tokens` and `git diff --check` passed. Phone review remains open.

## 2026-11-14, Tighter storefront composition

**Decision and why.** Keep the storefront and laptop as the focal point.
Bring a smaller parrotlet closer to the roof and angle the evergreen
slightly to frame the storefront while preserving space for separate drift.

**What changed.** In `src/styles/site.ts`, adjusted the size and placement
of the bird and tree, rotated the tree five degrees, and added a soft
gradient to the arch using existing colours.

**Checked.** Reviewed the hero in the desktop preview. The preview build
and type, token, contrast and spring checks passed. The full check still
stops at the known design-system sync mismatch. Phone review remains open.

## 2026-11-14, Portrait-style drift for the hero and Product teams

**Decision and why.** Reuse the portrait tags' slow vertical drift to
give the existing illustrations the same motion. Offset the shop, bird
and evergreen so they move at different points in the cycle. Float the
Product teams illustration as one piece.

**What changed.** In `src/styles/site.ts`, softened the hero arch,
adjusted the bird and evergreen around the shop, and inset the product
illustration over a rounded light backing. In
`src/components/sections/Sections.tsx` and `src/pages/index.astro`, wired
both figures into the existing viewport observer. The CSS motion rule
honours Reduce Motion.

**Checked.** Reviewed both compositions in the desktop preview and
confirmed that the product illustration activates on entering view.
Preview build, type, token, contrast and spring checks passed. The full
check still stops at the known design-system sync mismatch.

## 2026-11-14, Handoff checked for a move to another chat or model

**Why.** Fernanda asked whether the changelog and handoff are current
enough to continue the project in a new chat or with another AI model.

**What was found.** Both files were updated in the last commit and the
working tree was clean, so nothing was missing from the record. Eight
statements in the docs no longer matched the code.

**What changed.** No page code.

- `docs/handoff.md`: a new "State of the repo" block at the top of
  Current next steps (last commit, no remote, `npm run check` stops at
  `check:sync` and which checks to run meanwhile, why `npm run build`
  fails on purpose). The "planned for 2026-11-10" date is removed. In the
  section table, About now sits after Recent work, as on the page, and
  the removed `RadioCards.tsx` is no longer named. Three older decisions
  in section 3 are marked superseded (radio card form, static Recent work
  cards, the five field form). The audit table says the About portrait is
  in. The backend plan's Sheet columns match the fields the form sends.
- `README.md`: `PUBLIC_FORM_ENDPOINT` lists the fields the form sends
  now: `name`, `email`, `message`, `plan`, `_subject`.
- Open items above: the review item names the About section too.

**Checked.** Section order read from `src/pages/index.astro`; the posted
fields from `src/components/ContactForm.tsx`; `RadioCards` and
`needOptions` appear nowhere in `src`. `npm run typecheck`,
`check:tokens`, `check:contrast` and `check:springs` pass; `check:sync`
reports the two files behind, as listed in the open items. Not changed:
`AGENTS.md`, which carries the same two instructions as `CLAUDE.md` for
tools that read that file.

## 2026-11-13, About photo is 4:3 on small phones

**Why.** Fernanda compared the 16:9 and 4:3 crops at 320px and chose 4:3:
it shows her shoulders, for 45 to 55px more height.

**What changed.** `.about__photo` in `src/styles/site.ts` is 4:3 at every
width below 768px, and 4:5 from 768px as before. The 426px breakpoint,
which only existed for 16:9, is removed. `IMAGES.md` and `docs/handoff.md`
follow. The image, the tags and the motion are unchanged.

**Checked.** In the local preview at 425, 390, 375 and 320px: photo 290 ×
218 (238 × 179 at 320px), 17px or more above the forehead line and 64px
or more under the chin, no tag on the face, no sideways scroll.
`npm run typecheck` and `check:tokens` pass.

## 2026-11-13, About portrait added and cropped by screen width

**Why.** Fernanda supplied the photograph and asked that it not take too
much height on phones: 4:5 on desktop, 4:3 on tablet where the layout
suits it, and a test of 16:9 against 4:3 on small phones.

**What changed.**

- Image: `image-sources/about-portrait.png` (800 × 1000, untouched)
  converted to `public/images/about-portrait.webp`, lossy WebP at quality
  90, 800 × 1000, 47 KB. Not resized or cropped; the unused alpha channel
  is dropped. `src/data/images.ts` points to it, with alt text describing
  the photo.
- Ratios, one file with `object-fit: cover` (`.about__photo` in
  `src/styles/site.ts`): 16:9 up to 425px, 4:3 from 426 to 767px, 4:5 from
  768px. `object-position: 54% 6%`, measured on the photograph: her face
  is right of centre in the top third.
- Tablet differs from the request on purpose. From 768px the photo sits
  beside the text in a column 174 to 242px wide. At 4:3 it would be 174 ×
  131px there, so the whole 4:5 portrait is kept from 768px, not from
  1024px. 4:3 applies to the stacked layout from 426 to 767px.
- 16:9 against 4:3 on small phones: both keep the whole face. 16:9 is 45
  to 55px shorter (photo 163px tall at 375px wide against 218px) with
  26px under the chin; 4:3 also shows the shoulders. 16:9 is used, since
  the aim was a shorter section. No extra maximum height was needed: the
  figure is already capped at 340px wide, so the photo is at most 163px
  tall at 16:9 and 218px at 4:3.
- Tags: below 1024px they now sit across the top and bottom edges of the
  blush card instead of on the photo, where they covered her forehead and
  chin in the wide crops and on the small tablet portrait. From 1024px
  they stay on the photo's top right and bottom left corners, the top one
  raised from `space.6` to `space.3`. The sparkle is unchanged. Nothing is
  hidden at any width, and the motion is as before.
- `ImagePlaceholder` takes `ratio="css"` so a stylesheet can set the box
  shape. The About copy and the dialog are unchanged; the dialog shows the
  whole portrait.

**Checked.** At 1440, 1024, 768, 425, 390, 375 and 320px in the local
preview: the face is whole at every width (12px or more above the
forehead line, 22px or more under the chin), no tag or sparkle touches
it, no decoration is clipped, no sideways scroll. The WebP was compared
with the PNG (44.6 dB PSNR) and a crop of the face inspected: no visible
artifacts. `npm run typecheck`, `check:tokens`, `check:springs` and
`check:contrast` pass; `npm run build:preview` no longer reports an empty
portrait slot. The PNG's checksum is the same before and after. Not
checked: a real phone.

## 2026-11-13, About section moved onto the page

**Why.** Fernanda approved moving it, and asked for the copy lengths and
the photo's name and format so she can supply both.

**What changed.**

- `About` in `src/components/sections/Sections.tsx`, placed after Recent
  work in `src/pages/index.astro`: photo on a blush card, heading, two
  sentences and "More about me", which opens the shared dialog. The two
  tags and the sparkle she chose sit on the photo's edges, decorative and
  hidden from screen readers. Light grey background, between white and
  pale sage, so no two neighbours match.
- Copy in `about` in `src/data/section-copy.ts`, with a length guide:
  heading up to 36 characters, intro up to 170, button one to three
  words, dialog title up to 24, two paragraphs up to 200 each, tags up to
  24 each. The wording is still the draft, flagged `draft: true`: the
  dialog shows a "Draft copy" badge and the production build stops until
  it is set to `false` (`scripts/check-placeholders.mjs`).
- New image slot `about-portrait` in `src/data/images.ts`, empty for now:
  `public/images/about-portrait.webp`, 800 × 1000 (4:5), lossy WebP, not
  transparent, up to 100 KB. Row added to `IMAGES.md`. The empty slot also
  stops the production build.
- Styles moved to `src/styles/site.ts`; the small observer that starts the
  decorations is inline in `index.astro`. Three pairs added to
  `scripts/check-contrast.mjs`.
- Removed: `src/pages/prototype/` and `src/components/prototype/`. No
  prototype pages are left.
- No About link in the header: it holds six links on one row.

**Checked.** In the local preview: photo slot 311×389 at 1440 and 1280px,
174×218 at 768px, 278×348 at 360px, up to 349×437 in the dialog; no
sideways scroll at 360px; the dialog opens with focus on Close and shows
the draft badge. `npm run typecheck`, `check:tokens`, `check:springs` and
`check:contrast` pass. `npm run build:preview` reports the empty portrait
slot and the draft copy. Not checked: a real portrait under the tags, a
real phone, a screen reader.

## 2026-11-13, About photo: tags and a sparkle chosen

**Why.** Fernanda compared the three directions and chose B.

**What changed.** The prototype at `/prototype/about` now shows only the
chosen treatment: "16+ years of design" on the top edge, "Based in
Vancouver, BC" on the bottom edge and one sparkle in the accent colour.
Directions A (floating icons) and C (layered card and the parrotlet) and
their styles are removed; they are in git at commit `ad2237c`. Files:
`src/components/prototype/AboutPreview.tsx`,
`src/components/prototype/workPreviewCSS.ts`,
`src/pages/prototype/[name].astro`. `docs/handoff.md` records the choice.
The live page is unchanged: the section still waits for a portrait and
approved wording.

**Checked.** At 1440px and 320px in the local preview: the three pieces
stay inside the screen (4px to 316px at 320px wide), no sideways scroll,
text and button not covered. `npm run typecheck` passes. Not checked:
against a real portrait.

## 2026-11-13, contact form reduced to a three field first contact

**Why.** Fernanda wants starting a conversation to be effortless for
owners who do not know yet what they need. The detail moves to a discovery
questionnaire she sends after the first reply (progressive disclosure).

**Decided by Fernanda.** "Request this plan" keeps its plan as a note in
the message, not a field. The section heading stays "Tell me about your
business.", which matches the main button; "Have an interesting problem to
solve?" was not adopted because it reads as product team language.

**What changed.**

- Fields: Name, Email and Message, all required. The service picker and
  the business name are removed (`src/components/ContactForm.tsx`).
  `src/components/RadioCards.tsx` and its contrast pairs are removed with
  them.
- "Request this plan" now adds a removable line above the message,
  "Asking about: Website and branding", included in the composed message
  and in what is posted. `needOptions` is gone; a plan's `need` in
  `src/data/plans.ts` is that line's text.
- Copy (`src/data/contact-copy.ts`): lede "Tell me a little about your
  business or your idea. You don't need to have everything figured out
  yet." Fernanda's draft said "what you're working on"; "your business or
  your idea" is closer to how a shop owner would put it. Message
  placeholder as she wrote it, with a helper "A few lines is enough." and
  its own error line. The button stays "Send message" with an arrow drawn
  as an icon, so it is not read aloud.
- The no backend state is unchanged: "Your message is ready", with copy
  and email options, and it says nothing was sent.
- Docs: `docs/handoff.md` gains "Client onboarding: two stages" and the
  removed fields list; `docs/editing-copy.md` and `README.md` follow.

**Checked.** In the local preview at 375px: an empty submit shows three
inline errors tied to their fields and moves focus to Name; a wrong email
gets the format message; a valid submit shows "Your message is ready" with
focus on its heading and the composed text, including the plan line; no
sideways scroll. `npm run typecheck`, `check:tokens`, `check:springs` and
`check:contrast` pass (the plan note is 15.46:1). Not exercised: the
sending, sent and failed states, which need an endpoint; their code is
unchanged. `npm run check` as a whole still stops at `check:sync` (see the
open items).

## 2026-11-13, About photo: three decoration directions to compare

**Why.** Fernanda likes the mini About as it is and wants the photo area a
little more playful, without changing the section. She asked for specific
ideas and a prototype to compare before choosing.

**What changed.** Prototype only, at `/prototype/about` in `npm run dev`.
The page now shows today's section and then three directions, each with
two or three pieces on the corners and edges of the photo so the middle
stays clear:

- A. Floating icons: the `icon-logos` and `icon-websites` illustrations at
  opposite corners.
- B. Tags and a sparkle: "16+ years of design" and "Based in Vancouver, BC"
  (both restate the hero proof line) and one sparkle in the accent colour.
- C. Layered card and the parrotlet: a lavender card tilted behind the
  photo, and the hero bird perched on the top edge.

Each piece arrives once when the photo comes on screen, then drifts slowly
up and down by `space.2`. CSS only, plus one IntersectionObserver; no
library. Nothing moves with reduced motion. Files:
`src/components/prototype/AboutPreview.tsx`,
`src/components/prototype/workPreviewCSS.ts`,
`src/pages/prototype/[name].astro`. The live page and Nest Atlas are
unchanged.

**Not done on purpose.** Scroll linked parallax. The page's motion rule is
"no scroll linked motion and no parallax" (`src/scripts/pageMotion.ts`), so
the drift is time based. It can be reopened if Fernanda wants it.

**Checked.** At 1440px and 320px: every piece stays inside the screen (4px
to 316px at 320px wide), no sideways scroll, the text and the "More about
me" button are not covered, and the decorations are hidden from screen
readers and cannot be clicked. `npm run typecheck` passes. Not checked:
the pieces against a real portrait, since none is in the project yet.

## 2026-11-13, Recent work cards open the project preview dialog

**Why.** Fernanda asked to move the approved dialog onto the page and to
refine the cards: show enough to create interest, reveal more when asked.
She decided the two open points: every dialog ends with the button to the
form, plus a quieter link when the project has a real destination; and the
backdrop keeps the mix of existing tokens (`background.inverse` at
`effects.opacity.subtle`), with no new token.

**What changed.**

- Cards (`RecentWork` in `src/components/sections/Sections.tsx`): one
  structure for every card, image, title on one line, category badge, one
  outcome sentence, then "View project" with an arrow pinned to the bottom
  edge. The title is the button and covers the whole card, so each card is
  one tab stop. The image is decorative on the card; its alt text is read
  in the dialog.
- Dialog: category, featured image, title, outcome, "What was needed",
  "What I delivered", the form button and an optional project link. A
  native `<dialog>`, a full screen sheet on phones and a centred panel from
  768px. Built here from the Badge, Button, Link, Surface, SystemIcon and
  Text atoms. Nest Atlas has no dialog component and none was added.
- Data: `src/data/projects.ts` gains `id`, `needed`, `delivered` and an
  optional `link`, plus a length guide (title up to 22 characters, outcome
  up to 110). Empty fields show labelled sample text from `recentWork.sample`
  in `src/data/section-copy.ts`, and the dialog shows a "Sample content"
  badge. No client, project or outcome was invented.
- The production build still stops on incomplete projects, and now also on
  the "Sample content" badge and on a title or outcome over its limit
  (`scripts/check-placeholders.mjs`).
- Styles moved from the prototype into `src/styles/site.ts`; the open and
  close script is `src/scripts/previewDialog.ts`, shared with the About
  prototype. `ImagePlaceholder` takes an optional `alt` for one use.
- Removed: `/prototype/work-dialog`, `WorkPreview.tsx` and
  `placeholderProjects.ts`. The page is now the place to review it.
- Hover on a card grows its image slightly (`effects.scale.active`), only
  with a mouse and with reduced motion off.

**Checked.** In the local preview at 1440px and 375px: three cards of the
same height (507px and 501px), titles on one line, the cue at the same
distance from the bottom edge, no sideways scroll. A click opens the
dialog, focus moves to Close, Escape closes it and focus returns to the
card. On a phone the dialog fills the screen and its body scrolls.
`npm run typecheck`, `check:tokens`, `check:springs` and `check:contrast`
pass; the nine new pairs are 4.73:1 or better. `npm run build:preview`
reports the three sample projects. Not checked: a real phone and a screen
reader.

## 2026-11-13, temporary handoff consolidated and removed

**Why.** `docs/FREELANCE_LANDING_HANDOFF.md` was a temporary exploration
file, never meant to be a second source of truth. All seven audit
decisions are made.

**What changed.** `docs/handoff.md` gained the section "Temporary handoff
audit: outcomes", a table of every proposal with its outcome and where it
is recorded. Section 8's note about the file is updated. The file was
never in git. It was moved to the macOS Trash instead of being deleted
for good, because the copy in Downloads no longer existed and this was
the only one.

**Checked.** Every approved decision appears in `docs/handoff.md`: the
project preview dialog (one image, medium length), the testimonial
carousel, the lavender token, the heading, the card colours, client work
only, the mini About, and the deferred Astro idea. `docs/` no longer
holds the temporary file, and it is in `~/.Trash`.

**Left out on purpose.** The temporary file's code sketches, its Framer
component plan and its phase list, none of which apply to this Astro
page; and the proposals marked "Not adopted" in the table.

## 2026-11-13, keep the mini About section with its dialog

**Why.** Fernanda reviewed the prototype and decided to keep the section
and the "More about me" dialog.

**What changed.** Docs only. `docs/handoff.md` records the decision and
what is needed before it moves to the live page: a real portrait, her
approved wording, and the same dialog work as the project preview. The
open item above is updated. The live page is unchanged.

**Checked.** Read the handoff note against the prototype files it names.

## 2026-11-13, prototype a mini About section

**Why.** The temporary handoff proposes a short About section with a
"More about me" dialog. Fernanda wants to see it before deciding. This is
an exploration, not an approval.

**What changed.** A second dev only prototype at `/prototype/about`:
`src/components/prototype/AboutPreview.tsx`, styles added to
`workPreviewCSS.ts`, and `src/pages/prototype/[name].astro` now serves
both prototypes. The section has a placeholder photo on a blush Surface,
the heading "A real person behind the pixels.", two draft sentences and a
secondary button. The dialog is the same one as the project preview, with
two short draft paragraphs, the usual contact button and a portfolio
link. The draft copy only restates facts already on the page (16+ years,
8+ years of UX and UI including EA and ProtoPie, Vancouver). The live
page is unchanged.

**Checked.** In the preview at 1024 and 375px: the button opens the
dialog, focus moves inside, Escape closes it and focus returns to the
button, the page behind does not scroll, no sideways scroll, no console
errors. `typecheck` and `check:tokens` pass, and `npm run build:preview`
output has no prototype page. Not checked: a real phone and a screen
reader.

## 2026-11-13, Recent work is client work only

**Why.** The temporary handoff suggested a "client" or "concept" label so
practice pieces could sit beside real projects. Fernanda will show real
client work only.

**What changed.** Docs only: the decision is in `docs/handoff.md`. No
status field or label is added to `src/data/projects.ts`.

**Checked.** `src/data/projects.ts` has no status field today.

## 2026-11-13, three tones per card row

**Why.** Fernanda wants the Services page warmer and more colourful than
the portfolio. Services already used three tones; Plans and Recent work
only alternated cream and sage, and blush was unused.

**What changed.** `src/data/plans.ts`: the third plan, Website and brand,
is blush (was cream). `src/data/projects.ts`: the third project is sky
(was cream); the dialog prototype's placeholder data matches. Existing
Nest Atlas surface tones only, no new token. `scripts/check-contrast.mjs`
now measures every card pair on sage, cream, sky and blush. Section
backgrounds are unchanged.

**Checked.** `check:contrast` passes: on blush, body text 6.91:1, headings
and prices 13.79:1, check icons and the best value border 4.68:1; on sky,
6.98:1, 13.93:1 and 4.73:1. `typecheck` passes. In the preview at 1280px
the Plans row reads cream, sage, blush and Recent work cream, sage, sky,
with no sideways scroll and no console errors.

## 2026-11-13, testimonials heading and intro

**Why.** The split layout has room for a heading and one line. Fernanda
chose from four options.

**What changed.** `testimonialsCopy` in `src/data/section-copy.ts`: the
heading is "Good work. Happy clients." (was "What my clients say.") and
the intro is "A few words from people I've designed for." The handoff
records it.

**Checked.** In the preview at 1024 and 375px the heading and intro show
beside and above the card with no sideways scroll. No dashes in the copy.
`typecheck` passes.

## 2026-11-13, testimonial carousel: fixes from testing

**Why.** The first test run stalled part way through the reviews, and on
phones two reviews touched while one slid in.

**What changed.** In `src/pages/index.astro` the script now measures where
each review starts, remembers the review a button press is heading for so
quick presses each count as one step, and settles on the review on screen
once scrolling stops. `src/styles/site.ts` adds a gap between reviews.
`docs/handoff.md` records the layout, the lavender token and the open
wording.

**Checked.** In the preview at 1024, 768 and 375px: next goes 1 to 8 with
the counter and the review on screen in step, the next button disables at
8 and focus moves to previous, quick presses each count, the left and
right arrow keys move one review, scrolling by hand updates the counter,
the layout stacks below 1024px with no sideways scroll, buttons are 44px,
and no console errors. The smooth slide is set only inside
`prefers-reduced-motion: no-preference`. `typecheck`, `check:tokens`,
`check:contrast` and `check:springs` pass; `check:sync` fails as before on
Button and Tokens only. `npm run build:preview` passes. Not checked: a
real phone, a screen reader, and the smooth slide itself, because the
preview pane was in the background and did not animate reliably.

## 2026-11-12, testimonials as a split carousel on lavender

**Why.** Fernanda approved the editorial split layout: heading on the
left, one review at a time in a rounded lavender card on the right. The
Services page may be warmer than the portfolio, so lavender is this
page's own surface token and Nest Atlas is unchanged.

**What changed.** `Testimonials` in `src/components/sections/Sections.tsx`
is now a scroll snap track with every review in the HTML, previous and
next buttons (the Nest Atlas `IconButton` atom, copied through
`src/design-system/SYNC.md`) and a counter, following the structure of
Nest Atlas `KindWordsCarousel`. Quotes are unchanged. New
`src/data/serviceTokens.ts` holds `surfaces.lavender`, emitted as
`--services-surfaces-lavender` by `src/styles/tokenVars.ts`. Styles in
`src/styles/site.ts`, the script in `src/pages/index.astro`, labels in
`src/data/section-copy.ts`, the scroll reveal selector in
`src/scripts/pageMotion.ts`, six new pairs in
`scripts/check-contrast.mjs`. The grid styles are gone.

**Checked.** `typecheck`, `check:tokens`, `check:contrast` (text.secondary
11.46:1, text.primary 5.74:1, button edge 3.17:1, focus ring 3.89:1 on
lavender) and `check:springs` pass. In the preview at 1280px the layout
renders, the first review shows, the controls appear and there is no
sideways scroll. **Not verified:** stepping through all reviews with the
buttons and arrow keys (one scripted run stalled at 4 of 8, likely a
background tab artefact; the scroll handler was simplified afterwards and
not rerun), phone and tablet layouts, reduced motion, a screen reader.

## 2026-11-12, preview dialog text length: medium

**Why.** Fernanda chose the medium example from the prototype. It fits a
phone with little scrolling.

**What changed.** Docs only. `docs/handoff.md` and the open item above
record the length each real project is written to: one outcome sentence,
about two sentences on what was needed, about four delivered items.

**Checked.** Compared the wording with placeholder project 2 in
`src/components/prototype/placeholderProjects.ts`.

## 2026-11-12, keep the project preview dialog

**Why.** Fernanda used the prototype and decided to keep the interaction.
This replaces the Scope v2 decision that Recent work cards never open
anything (C12 in the handoff).

**What changed.** Docs only. `docs/handoff.md` records the decision, what
is needed before the dialog moves to the live page, and the two extra
fields each project will need. The open item above is updated. No page,
style or data file changed; the live page keeps the static cards until
the real projects are in.

**Checked.** Read the handoff note against the prototype files it names.

## 2026-11-12, preview dialog prototype: one image

**Why.** Fernanda compared the two layouts and chose one image over the
small gallery. Whether the dialog goes on the live page is still open.

**What changed.** The gallery is removed from the prototype: the layout
switch, the thumbnails, the counter and their script and styles. Each
placeholder project now has one image. Files:
`src/components/prototype/WorkPreview.tsx`, `workPreviewCSS.ts`,
`placeholderProjects.ts` and `src/pages/prototype/[name].astro`. The live
page is unchanged.

**Checked.** In the preview: the dialog opens with one image, a click
outside closes it, focus returns to the card, no console errors.
`typecheck` passes.

## 2026-11-12, prototype a project preview dialog

**Why.** The temporary handoff proposes that Recent work cards open a
short preview. Fernanda wants to see and use it before deciding, and to
compare one image with a small gallery. This is an exploration, not an
approval. The static cards from Scope v2 stay on the page.

**What changed.** A dev only page, `src/pages/prototype/[name].astro`,
opened at `/prototype/work-dialog`. It lists no pages in a production
build. `src/components/prototype/` holds the cards and dialogs
(`WorkPreview.tsx`), the styles (`workPreviewCSS.ts`) and the placeholder
content (`placeholderProjects.ts`): three labelled placeholder projects
with short, medium and long text, using the sample artwork. The dialog is a
native `<dialog>` built from the Badge, Button, Surface, Text and
SystemIcon atoms and token variables. A switch at the top changes between
one image and a three image gallery. Phones get a full screen sheet; from
768px it is a centred panel. `Sections.tsx`, the live styles and the data
files are unchanged.

**Checked.** In the preview at 1280 and 375px: a card opens its dialog,
Tab stays inside it, Escape, the Close button and a click outside close
it, focus returns to the card, the page behind does not scroll, thumbnails
change the image and the counter, and the long example scrolls inside the
sheet with no sideways scroll. `typecheck`, `check:tokens`,
`check:contrast` and `check:springs` pass; `check:sync` still fails as
before. `npm run build:preview` output has no prototype page. Not checked:
a real phone, a screen reader, and the new colour pairs in the contrast
script.

**For Fernanda.** The design system has no scrim colour, so the backdrop
mixes `background.inverse` with `effects.opacity.subtle`. If the dialog
stays, that needs a token decision. On phones the two badges and the Close
button share a tight row.

## 2026-11-12, record the Astro and SiteGround idea as a future exploration

**Why.** Fernanda wants to keep the architecture research without
committing to it. Status: future exploration, not approved, not scheduled,
not in progress. It stays out of the open items above and out of the next
steps.

**What changed.** Docs only. `docs/handoff.md` gained section 8, which
records this page as a possible first Astro and SiteGround experiment: what
was verified, what the page would need, and where it sits in the possible
sequence. The full record lives in
`~/Developer/Portfolio-framer/docs/portability.md`, and the "Framer exit"
row of that repo's `docs/backlog.md` points to it. No code, configuration,
deployment, DNS, hosting or Framer change was made.

**Checked.** Read both records side by side: same status line, same five
phases, same dates. `git status` shows only the two docs changed here.

## 2026-11-12, keep the edited testimonial quotes

**Why.** Fernanda confirmed the edits. This replaces the earlier
decision to keep every quote word for word.

**What changed.** No new edits. `src/data/testimonials.ts` keeps
"Fernanda is the perfect Freelancer" (was "The perfect Freelancer") and
the capital letters in David's and Tamilchelvan's quotes. The open item
is closed and `docs/handoff.md` records the decision.

**Checked.** Read the three quotes in the file against the commit
`8e39961`.

## 2026-11-12, commit the work since V3

**Why.** Everything after the V3 contact form commit lived only in the
working tree. The project rule is one commit per change on `main`.

**What changed.** No page or copy edits. The existing work went into
separate commits: V4 contrast and FAQ controls, V5 static Recent work
cards, V6 illustrations, the header hamburger, full width FAQ cards,
product skill chips, the copy files with the service area and FAQ
wording, the testimonial wording, and the docs. The copy file split
and the FAQ and service area wording share one commit, since the
wording now lives in the new files. Two open items were added above:
the design system copy is behind, and the testimonial wording needs a
yes.

**Checked.** `typecheck`, `check:tokens`, `check:contrast` and
`check:springs` pass on the final state. `check:sync` fails because
Portfolio-framer moved ahead for `Button.tsx` and `Tokens.tsx`; nothing
in `src/design-system` was edited here. Only the final commit was
checked: the commits in between share files and were not built one by
one. The local preview was opened after the commits.

## 2026-11-09, plan contact form delivery with Google Sheets

**Why.** Keep a record of inquiries and send Fernanda an email while
avoiding a paid automation subscription if the free quotas cover usage.

**What changed.** Added the recommended Sheets and Apps Script flow,
the Zapier option and staging checks to `docs/handoff.md`. Linked the
backend plan from the launch checklist in `README.md`. Implementation
and deployment remain open.

**Checked.** Read the existing form's JSON request and response handling
and checked the published Google, Zapier and hosting quotas.

## 2026-11-09, reconcile the handoff and launch checklist

**Why.** Give the next session a clear starting point and separate
finished implementation from content inputs and launch verification.

**What changed.** `docs/handoff.md` records V1 to V6 status and the
subsequent header, FAQ, service-area, chip and copy-file updates.
`README.md` gives content, staging and real-device checks their own
checklist items. The open items above point to those lists and retain
the Figma frame and usage meters as earlier plan carryovers.

**Checked.** Compared the open content items and responsive header
notes with the current source. Checked the updated links and checklist
against the recorded phase decisions.

## 2026-11-09, organize editable page copy

**Why.** Make it easier to find and edit wording without opening the
page or form components.

**What changed.** Split `src/data/content.ts` into `site-copy.ts`,
`section-copy.ts`, `plans.ts`, `questions.ts` and `contact-copy.ts`
in the same folder. Existing imports still work through `content.ts`.
The FAQ still reads prices and timelines from the plans. Added
`docs/editing-copy.md` and linked it from the README and handoff.

**Checked.** `npm run check` and `npm run build:preview` passed.
Compared rendered text, links, image sources and alt text, metadata
and form placeholders with the previous preview. They matched.

## 2026-11-09, use design system chips for product skills

The product section presents its six skills as medium soft pill chips.
`src/components/Chip.tsx` and `site.ts` adapt the static style from the
portfolio's `Components/UI/Chips.tsx` for Astro. `Sections.tsx` uses
the chip inside each list item. The contrast check measures the chip
label against its own fill at 7.95:1.

Project checks and the preview build passed. The browser showed all
six labels without horizontal overflow at 320 and 1440px. The chips
are plain labels in the accessibility list.

## 2026-11-09, update redesign and questionnaire copy

The FAQ directly asks about redesigning an existing website or logo.
The preparation answer explains that Fernanda sends a brief
questionnaire before the first conversation and helps the client gather
materials after the call. The wording lives in `src/data/content.ts`.
Project checks and the preview build passed. The browser showed the new
wording in the 12-question FAQ.

## 2026-11-09, clarify the FAQ and plan quote

The FAQ groups price, deposit and recurring costs before questions
about timing, preparation, revisions, ownership and support. The copy
uses the same wording as Plans and How it works for quotes, first
conversations and launch handover. The revision answer records two
rounds per phase and explains extra charges. Clients can discuss
post-launch help during the project conversation. The answer leaves
support terms to that discussion.

The copy lives in `src/data/content.ts`. Prices and timing still come
from the plan data. The README and handoff track the remaining launch
copy.

Project checks and the preview build passed. Verified the question
order and the price and revision answers at 375px.

## 2026-11-09, name both service areas

The Services intro names Greater Vancouver and the Fraser Valley so
businesses in both regions can see they are served. The location FAQ
keeps Vancouver, BC as Fernanda's base and notes her work in both areas.
The page description and structured data use the same regions from
`src/data/content.ts`. `Sections.tsx` renders the Services intro, and
`index.astro` uses the regions in the business markup.

Project checks and the preview build passed. Verified the Services
intro, FAQ answer, and metadata in the browser at 375px.

## 2026-11-09, FAQ cards span the content container

The Questions cards now fill the content container to use the open
space on the right. In `site.ts`, the reading-width cap applies to the
answer paragraphs. The browser confirmed that the cards match the
container at 1440 and 375px, with no horizontal overflow. Project
checks and the preview build passed.

## 2026-11-09, header CTA before the hamburger

The hamburger sits to the right of the header CTA when both appear.
The visible Menu label is hidden across the hamburger layouts, with
the accessible name and 44px tap target intact. `Sections.tsx` groups
the controls in visual and keyboard order, and `site.ts` sets the gap.
Project checks and the preview build passed. Verified phone, 770px,
1279px and 1280px layouts, and keyboard navigation from CTA to Menu.

## 2026-11-09, hamburger menu on small screens

Phones can reach the same six section links as tablets through the
header Menu. The label and hamburger icon appear below 1280px, and the
menu scrolls when the viewport is too short to show every link.
`Sections.tsx` supplies the icon, `site.ts` sets the responsive layout,
and `index.astro` documents the existing dismissal behaviour.

Project checks and the preview build passed. The browser showed a 44px
tap target at 320 and 375px, full navigation at 1280px, and no horizontal
overflow at the tested widths. Enter opened the menu, Escape closed it
and restored focus, and tapping Services closed it and jumped to the
section. The hero CTA remained above the fold at 320 × 568.

## 2026-11-09, V6: install the final illustrations

Converted Fernanda's two source PNGs to optimized transparent WebP.
The evergreen is 256 × 384 and 7,790 bytes. The footer mountains are
240 × 160 and 5,388 bytes. Both retain the original alpha channel.
`src/data/images.ts` points the existing decorative slots to the files
in `public/images/`. The launch checklist and asset guides record the
artwork as installed.

Project checks and the preview build passed. Both files loaded in the
browser at 375 and 1440px and kept the reserved slot dimensions.

## 2026-11-09, documentation handoff

The current launch work is at the top of `docs/handoff.md`, and the old
linked-card plan is marked as superseded. The root README describes the
current production checks and outstanding content. The image folder
points to `IMAGES.md` for export and alt text instructions so the two
guides do not drift.

Checked the handoff against the project data and placeholder checker.

## 2026-11-09, V6: reserve room for two Vancouver illustrations

The evergreen sits behind the left side of the shop, away from the bird.
The mountains and wave sit to the left of the existing footer line.
Both slots use the existing image component and are decorative. The
footer has enough bottom padding on phones to clear the fixed CTA.

`Sections.tsx`, `src/data/images.ts` and `site.ts` define the slots and
placement. `IMAGES.md` and `docs/handoff.md` record the export specs.
`README.md` adds both illustrations to the launch checklist.

`npm run check` and the preview build passed. The placeholder guard
reported both illustration IDs. At 375 and 1440px all 13 existing
images loaded and the 15 slot sizes were stable. The browser showed no
horizontal overflow at the measured widths, and the hero CTA remained
above the fold at 320 × 568 and 375 × 667.

## 2026-11-09, V5: show the full card layout in previews

Recent work shows the title, category badge, and outcome line even while
the real project copy is being prepared. Empty fields use neutral labels
from `src/data/content.ts` in `src/components/sections/Sections.tsx`.
The production build still flags all three incomplete projects.

## 2026-11-09, V5: recent work cards

**Decision and why.** Keep three static cards under "Recent work" and
keep "Work" in the navigation. Each card has an image, a project or
client title, a category badge, and one outcome sentence. The preview
shows the sample images and omits empty fields. Fernanda plans to finish
this section before launch, so it has no interim status message.

**What changed.** Simplified the cards in `Sections.tsx`, the data in
`src/data/{content,projects,images}.ts`, and the styles and motion in
`site.ts` and `pageMotion.ts`. Removed the obsolete link contrast
checks. The placeholder check reports cards that lack project copy or
descriptive image alt text.

**How it was checked.** `npm run check` passed. The preview build passed,
and the production build reported all three incomplete project cards.
At 375 and 1440px, the three 4:3 slots held their dimensions and
positions before and after image loading. The browser found no controls
or tab stops inside the cards.

## 2026-11-09, V4: supporting copy and FAQ controls

**Decision and why.** Use `text.primary` for the process intro and step
descriptions and the Product teams intro. Contrast on sage rises from
4.60:1 to 7.75:1. Keep the outlined portfolio button so it reads as a
secondary action. Use `emphasisLarge` for FAQ questions to make them
easier to scan at the same 18px size. Give the FAQ summaries the same
sage hover and pressed fills as secondary buttons.

**What changed.** `src/components/sections/Sections.tsx`,
`src/styles/site.ts` and `scripts/check-contrast.mjs`. The shared design
system values and the empty token override list stay as they were.

**How it was checked.** `npm run check` passed, including 104 page
contrast pairs. The FAQ question text and chevron measure 15.46:1 on
hover and 13.70:1 when pressed. The preview showed the expected type and
colours at 375 and 1440px. At 375px, Enter opened the native FAQ with
its focus ring visible, and the tested Tab target settled fully above
the sticky CTA. The new FAQ feedback uses static fills. Reduced motion
was reviewed in code. Switching the setting during motion and checking
on real phones remain open.

## 2026-11-09, Scope v2 (planning and V1 start)

### V3: shorter contact form

**Decision.**
- Fields, in order: Name (required), Email (required), "What do you need
  help with?" (required), Business name (optional), Short message
  (optional).
- Choices: Website, Logo and branding, Website and branding, Print and
  marketing, Not sure yet.
- The budget question and the "App or product design" choice are gone.
  Fernanda chose to remove budget; it moves to her questionnaire.
- New lede: "Have a project in mind, or just an idea? Tell me a little
  about it and I'll get back to you."
- Wording Claude wrote, open to change: the error "Pick what you need
  help with. If you're unsure, pick Not sure yet.", and "Needs help with"
  as the line in the composed message.
- Sending is unchanged: "Your message is ready" with a copy button.

**Why.** Scope v2 section 6: the form felt long for a first inquiry.

**What changed.** `src/data/content.ts` (choices, labels, lede, each
plan's `need` renamed to match, budget options removed),
`src/components/ContactForm.tsx` (field order, need is validated, budget
removed from the form, the message and the posted JSON, a plan button
clears the need error), `src/components/RadioCards.tsx` (required marker,
error text with the design system's ErrorText, `radiogroup` role with
`aria-required`, `aria-invalid` and `aria-describedby`),
`docs/handoff.md`.

**How it was checked.** `npm run check` passes. In the browser, keyboard
only at 375px: an empty submit shows three errors, focus goes to Name and
only the first error is an alert; with name and email filled, focus goes
to the first choice and its error is the alert; Space and arrow keys pick
a choice and the error clears; submit shows "Your message is ready" with
focus on its heading and "Needs help with: Logo and branding" in the
message. "Request this plan" preselects the matching choice for all
three plans and clears the need error. Input types and autocomplete:
name, email, organization. 320px: choices in one column, 48px tall, no
sideways scroll; 1440px: two columns. Not checked: a real send (no form
service), and a screen reader.

### V2: each services card has its own background

**Decision.** Websites stays sage, Logos and branding stays cream, Print
and marketing becomes sky (`surfaces.light.sky`, #DCE8ED). Fernanda chose
sky over the proposed blush.

**Why.** Scope v2 section 4: two cards shared cream, so the three did not
read as separate services. All three are existing surface tokens; no
token value changed and no override was added.

**What changed.** `src/data/content.ts` (third card's tone, `sky` allowed
for service cards), `scripts/check-contrast.mjs` (two pairs for the sky
card: body text and heading), `docs/handoff.md`.

**How it was checked.** Contrast on sky: heading 13.93:1, body 6.98:1
(sage 14.02 and 7.03, cream 14.95 and 7.49). `npm run check` passes.
Services row check, folded in from phase 2, in the browser: 375px stacked
at 343px wide; 768px one card per row with the 96px icon beside the text;
1440px three across at 344px, equal height. Icons 96 by 96 at every
width, no sideways scroll, no services slot in
`node scripts/check-placeholders.mjs`. This closes phase 2.

### V1 copy: hero, services, pricing, process and recurring costs

**Decision.** Fernanda approved every pick:
- Hero lede: "Custom websites and branding for Vancouver small
  businesses. I'll guide you from first idea to launch, without the
  agency hassle."
- Services cards rewritten around the benefit (easy to use; looks
  professional; everything looks like one business), plus one line under
  the cards: "Need it all to feel connected? I can bring your website,
  branding and print together, and guide you through each decision."
- Under the plans: "Every project starts with a clear scope and quote, so
  you know what to expect before we begin." joins the extras line as one
  paragraph.
- How it works: step 2 opens "We talk for about 30 minutes, free."; step
  4 opens "Once you're happy,".
- Questions: new "Who pays for the domain, hosting and other
  subscriptions?" after the cost question; the cost answer no longer
  lists hosting and domain as quoted separately.

**Why.** Scope v2 sections 1, 4, 7 and 8, and Fernanda's facts for Q8.
The free 30 minute chat sits in step 2 because no button can book it yet.
"Packaging" was left out of the print card: it is not a service on the
page.

**What changed.** `src/data/content.ts` (the copy, new `services.note`),
`src/components/sections/Sections.tsx` (the line under the service
cards), `src/styles/site.ts` (that line shares the spacing of the line
under the plans, `space-6`), `docs/handoff.md`.

**How it was checked.** `npm run check` passes. No dash in any new line.
Hero fold rule: main button ends at 532 of 667px (375x667) and 558 of
568px (320x568), heading 116 to 332 at both; "See plans" is below the
fold at both sizes now, which the rule allows. No sideways scroll at 320,
375 and 1440px. Services line and plans paragraph seen at 1440px, hero at
375px. Header row from 768 to 1279px not rechecked: its button did not
change.

### Booking link setting, with no change to the page yet

**Decision.** The main button (header, hero, phone sticky bar) reads its
label and target from one place. With `PUBLIC_BOOKING_URL` set to an
`https` address it says "Book a free chat" and opens that page. Empty, it
stays "Tell me about your business" and goes to the form. The lines after
Testimonials and Questions always go to the form.

**Why.** Fernanda's answers to Q1 to Q4 (no booking page yet; keep the
form wording until there is one; three places switch, two stay; three
word button with no hyphen). The label never promises a booking the page
cannot make.

**What changed.** `src/data/content.ts` (`mainAction`, `FORM_HREF`, form
wording kept for the two lines), `src/components/sections/Sections.tsx`
(three buttons read `mainAction.href`), `src/env.d.ts`, `.env.example`,
`README.md` (variable row, launch checklist line).

**How it was checked.** `npm run check` passes. Preview build with no
link: same count of "Tell me about your business" (13) and of form links
(9) as before the change, no "Book a free chat". With a test `https`
address: three "Book a free chat" buttons, three links to it, the two
lines still on the form. With a `javascript:` value: ignored. Not checked:
the longer or shorter label in the header row and phone bar by eye; do it
when a real link is set.

### Scope v2 saved and planned

**Decision.** Fernanda's new scope is the plan: page goal is a free 30
minute chat first and a short inquiry second; phases V1 to V6; project
cards stay placeholders with no links; no token overrides.

**Why.** Fernanda's scope of 2026-11-09, approved the same day.

**What changed.** `docs/scope-v2.md` (the scope, word for word),
`docs/handoff.md` (conflicts, phases, questions and answers, asset list,
decisions, page goal). That session edited `docs/` only, so this entry
was written at the start of V1.

**How it was checked.** `npm run check` passes; every relative link in
both docs resolves.

## 2026-11-09, phase 4 (real images in)

### Recent work stays at three cards

**Decision.** Three project cards. The fourth image is not used.

**Why.** Fernanda chose three; the row is three across.

**What changed.** `public/images/project-4.webp` removed so an unused
file does not ship. The original stays in `image-sources/project-4.png`.
`docs/handoff.md` (phase 5 row).

**How it was checked.** `npm run check` passes; nothing references
`project-4`.

### Recent work back on the page

**Decision.** The Recent work section returns after Services, with its
"Work" nav link. Its copy stays placeholder until Fernanda supplies it.

**Why.** Fernanda asked for the section back now that the project images
exist. Reverses "Recent work hidden" (seventh round).

**What changed.** `src/pages/index.astro` (section imported and rendered,
the hiding note removed), `src/data/content.ts` (nav link),
`scripts/check-contrast.mjs` (the three work card pairs return),
`IMAGES.md` and `public/images/README.md` (project rows no longer say
hidden), `docs/handoff.md`.

**How it was checked.** Dev server at 1440x900 and 375x667: section sits
between Services (grey) and How it works (pale sage) on white, three
cards across on desktop and stacked at 343px on the phone, the three
project images load, nothing scrolls sideways, "Work" is in the nav.
`npm run check` passes, with the work card pairs at 4.76:1 or better.
`npm run build` stops on the section's placeholder text, as intended.

### Alt text for the hero shop and the share image

**Decision.** `hero-shop`: "Illustration of a small neighbourhood shop with an awning and a laptop out front." `og-image`: "Illustration of a woman beside a computer screen showing a website."

**Why.** The old wording described art that was not drawn (a sign over
the door; no figure). Fernanda approved both suggestions.

**What changed.** `src/data/images.ts` (two `alt` values), `IMAGES.md`
and `public/images/README.md` (the two rows), `docs/handoff.md`.

**How it was checked.** `npm run check` passes. `npm run build:preview`:
the built page carries the new `hero-shop` text and still lists only the
two copy facts. The `og-image` text is not in the build yet: the share
image tags only appear once `SITE_URL` is set (launch), so it is unseen
until then.

### Favicon slot uses the 32px PNG

**Decision.** The `favicon` slot points at `/favicon-32.png`. No SVG.

**Why.** Fernanda chose the PNG she delivered over exporting an SVG.

**What changed.** `src/data/images.ts` (favicon `src`, size 32),
`src/pages/index.astro` (the page links the PNG once, not twice),
`IMAGES.md` and `public/images/README.md` (favicon row), `docs/handoff.md`.

**How it was checked.** `npm run check` passes. `npm run build:preview`
lists no empty image slot; the built page has one `rel="icon"` link, to
`/favicon-32.png`.

### Delivered PNGs converted and wired to their slots

**Decision.** Every PNG Fernanda put in `public/images/` is converted to
its slot's format and the slots point at the files. Originals move out of
`public/` so they never ship. The `favicon` slot stays empty: it wants an
SVG and only a 32px PNG came. Alt text is unchanged (hers to approve).

**Why.** Fernanda asked for the right formats, optimized for web. The
files were already at the export sizes in `IMAGES.md`, so nothing was
resized.

**What changed.**
- `public/images/`: 14 WebP files at quality 86 (`hero-shop` 51 KB,
  `hero-parrotlet` 14 KB, `product-teams` 55 KB, icons and steps 5 to 7 KB,
  `project-1` to `project-4` 14 to 38 KB) and `og-image.jpg` (34 KB,
  flattened on its own background colour). All under their limits.
- `public/favicon-32.png` (1.8 KB) and `public/apple-touch-icon.png`
  (19 KB), recompressed and moved up from `public/images/`. `favicon.png`
  was a byte for byte copy of `favicon-32.png`, so it is not used.
- `src/data/images.ts`: `src` set for every slot except `favicon`.
- `.gitignore`: `image-sources/` (the 18 original PNGs, 8.7 MB).
- `docs/handoff.md`: rows 3 and 4 and the phase 2 status.

**How it was checked.** Dev server: all 10 images on the page load at
their natural sizes, no `data-empty-slot` left; hero, services and steps
looked at in the browser. `npm run check` passes. `npm run build` now
stops only on the two copy facts and the `favicon` slot. Not rerun: the
375 and 1440px layout shift check of phase 4, and the phase 2 check.

## 2026-11-09, phase 3 session 4 (facts into plain wording)

### Session 4 close: handoff updated

**Decision.** Phase 3 session 4 recorded as done except two facts. The
handoff's "Next session" now starts with those two facts, then row 3.

**Why.** End of session steps Fernanda asked for.

**What changed.** `docs/handoff.md` (next session starting point, row 2
status, phase 3 status, a decisions line for the plans facts, meter
columns now cover session 4), this file's open items.

**How it was checked.** `npm run check` passes. `npm run build:preview`
lists 2 copy placeholders (rounds of changes answer, reply time) and 12
empty image slots; no "Placeholder" badge or "$XXX" price is left.

### Optional budget question in the contact form

**Decision.** A "Budget (optional)" group sits between "What do you need"
and "Message", with six radio cards: Under $1,000, $1,000 to $2,500,
$2,500 to $4,000, $4,000 to $6,000, $6,000 and up, Not sure yet. Nothing is
picked by default and the form sends without it. The choice goes into the
composed message ("Budget: ...", or "Not given") and into the JSON the form
posts once an endpoint is set. The contact reply time is still blank, so
its placeholder stays.

**Why.** Fernanda's scope item 4. Radio cards match the "What do you need"
group, so the form keeps one look and every option is a 44px target.

**What changed.** `src/data/content.ts` (new `budgetOptions` and
`form.budget`), `src/components/ContactForm.tsx` (new `budget` value,
radio card group, message line and posted field).

**How it was checked.** Dev server at 320x568: picked "$1,000 to $2,500",
filled a test name and email, sent; the ready panel's message read
"Budget: $1,000 to $2,500". At 320, 375 and 1440: no sideways scroll, no
target under 44 by 44 (each budget card 48px tall), two columns of cards
at every width. The hero is untouched by this change. `npm run check`
passes.

### Questions: cost, deposit, project length and file ownership answered

**Decision.** Four answers now use Fernanda's facts only. Cost: the three
starting prices, then "Print production, photography, copywriting, hosting
and domain costs are quoted separately." Deposit: 50% to start, the rest
before final delivery or launch. How long: each plan's weeks, marked as
estimates that assume timely feedback and content. Files: hers once the
final invoice is paid, except third party fonts, stock assets and platform
licences. The rounds of changes answer stays a placeholder: Website and
Website and brand have no number yet. The four approved answers are
unchanged.

**Why.** Fernanda's scope item 3; a blank fact keeps its placeholder.

**What changed.** `src/data/content.ts` (`questions`; each plan's
`turnaround` is now just the weeks, read by both the card and the "How
long" answer; new `plans.turnaroundLead`, "Takes about"; a note on the
rounds answer recording Logo and brand's 2 rounds), `src/components/sections/Sections.tsx`
(the turnaround line reads `turnaroundLead`). The cards still read "Takes
about 2 to 3 weeks" and so on.

**How it was checked.** Dev server at 320x568, 375x667 and 1440x900 with
every question open: no sideways scroll, no target under 44 by 44, H1 and
main button above the fold. Answers read back from the page match the
facts. `npm run check` passes.

### One source for the plan prices

**Decision.** Each starting price is set once, as a number
(`startingPrice`) on its plan in `src/data/content.ts`. The plan cards and
the cost answer in Questions both read it and format it the same way
("$2,400 CAD"). The cost answer now names all three starting prices.

**Why.** Fernanda's scope: store the prices once and reuse them everywhere,
so a price change is one edit and the page never disagrees with itself.

**What changed.** `src/data/content.ts` (`startingPrice` replaces `price`;
new `formatPrice`; the cost answer is built from `plans.items`),
`src/components/sections/Sections.tsx` (the card price reads
`formatPrice`). No other place on the page shows a price.

**How it was checked.** Dev server at 320x568, 375x667 and 1440x900: the
cards read "from $950 CAD", "from $2,400 CAD", "from $3,100 CAD"; the cost
answer reads the same three numbers; no sideways scroll, no small targets,
H1 and main button above the fold. `npm run check` passes.

### Plan cards with real prices, lines, turnaround and inclusions

**Decision.** The three plan cards show Fernanda's starting prices ($950,
$2,400, $3,100 CAD), her "Best for" line, a turnaround line ("Takes about
2 to 3 weeks" and so on) and her inclusions, in the same card layout. The
"Placeholder" badges are gone. The "Most chosen" flag became "Best value"
and is on for Website and brand only. A line under the cards says flyers,
brochures and extra pages are priced separately.

**Why.** Fernanda's confirmed facts for phase 3 session 4. "Takes about"
marks the turnaround as an estimate, as she asked.

**What changed.** `src/data/content.ts` (`plans`: prices, `bestFor`,
`included`, `turnaround`, `bestValue`, `bestValueBadge`, new `extras`;
`placeholderBadge` and `mostChosen` removed), `src/components/sections/Sections.tsx`
(Plans renders the badge only on the best value card, plus the extras
line), `src/styles/site.ts` (an empty badge row hides when cards stack and
keeps one badge of height side by side, so plan names line up;
`plans__extras` spacing).

**How it was checked.** Dev server at 320x568, 375x667 and 1440x900: no
sideways scroll, no target under 44 by 44, H1 and main button above the
fold at 375x667 and 320x568 (H1 ends at 332px, button at 507px). Plan
names line up from 768px up. `npm run check` passes.

## 2026-11-08, plan for 2026-11-09 confirmed

### Order of tomorrow's plan

**Decision.** Fernanda kept the seven rows in the order given: meters,
phase 3 session 4 facts, services icons, phase 4 batch 2 images, Figma
phase 8, phase 5 Recent work, deferred launch work. Nothing dropped.

**Why.** Her answer to the end of session question.

**What changed.** `docs/handoff.md`, "Next session" section: the line
waiting for her answer now records the choice. No page changes.

**How it was checked.** `npm run check` passes.

## 2026-11-08, Figma batch 1 (services row atoms)

### Services row read for Figma

**Decision.** Fernanda chose to match the card tones to the page. Read
from the page: sage, cream, cream. The row uses two design system atoms:
Surface (each card, flat) and Text (h2 heading, h3 card titles, sub card
bodies). Surface and Text, plus Eyebrow, are now components in the Figma
file "Fernanda Design System", page "Atoms". Figma batches 2 to 11 are
parked until this page launches.

**Why.** Figma phase 8 rebuilds this row from design system components and
diffs it against the page, so the Figma side needs exactly the atoms the
row uses, in the order the page shows.

**What changed.** Nothing in this repo's code. Figma: Text (20 styles),
Eyebrow and Surface (2 elevations by 9 fills), every value bound to a
design system variable. Portfolio-framer: `docs/figma-sync.md` (batch 1
result, the row facts, parked batches) and a new local
`scripts/figma-parity.mjs`. This file and `docs/handoff.md`, section 1.

**How it was checked.** The rendered page on the dev server (current
`main`, port 4322) and the import lines of `Sections.tsx`, read only. In
Figma: the variable digests matched before the build; the parity script
found zero differences between the Figma properties and the component
metadata; a flat Surface measures 24px padding and 12px radius, as on the
page. A stale dev server from an older checkout still answers on port 4321
with the old four card grid; use the current one when diffing.

## 2026-11-08, ninth round (phase 3, session 3)

### Phase 3, session 3 handoff and plan for tomorrow

**Decision.** The handoff gets a "Next session" plan for 2026-11-09 at
the top: seven items in order, each with an estimate from the phase table,
what it is blocked on and what Fernanda can prepare tonight. Phase 3
status says all section copy is final and only facts are left.

**Why.** Fernanda asked for a plan she can act on tonight. The fact list
for session 3 came in blank, so every fact stays a placeholder.

**What changed.** `docs/handoff.md`: new "Next session" section, phase 3
status (section 1), meter cells (section 5), and the meta description
note removed from section 7 (done this round). This file: meters item
covers sessions 1 to 3; meta description item removed.

**How it was checked.** `npm run check` passes. `npm run build:preview`
lists 29 placeholders: 3 "Placeholder" badges, 3 prices, 6 plan lines
("Best for" and turnaround), 4 Questions answers, the reply time and 12
empty image slots. Every relative link in `docs/handoff.md` resolves.

### Meta description follows the hero lede

**Decision.** `site.description` now reads: "Websites and logos for small
businesses in Vancouver, BC, made to help customers find you. Tell me
about your business." (was "...Vancouver, BC. Clear, easy to use design
that helps customers find you. Tell me about your business.").

**Why.** Fernanda asked for it to match the session 2 hero lede. It keeps
"Vancouver, BC" for local search and ends on the call to action. 119
characters, inside the usual search snippet length.

**What changed.** `src/data/content.ts`, `site.description`. The meta
description, `og:description` and `twitter:description` all read it.

**How it was checked.** `npm run check` passes; no dashes. In the dev
server all three meta tags show the new text. The page itself is
unchanged, so no layout check was needed.

### Contact copy

**Decision.** Claude picked and applied:
- Email line: "Or email me at" (was "Prefer email? Write to me at").
- Message helper: "Say what you do and who your customers are." (was
  "What your business does and who your customers are is plenty.")
- Kept: heading "Tell me about your business.", lede "A few lines is
  enough. I'll reply with ideas and next steps.", every other form label,
  error and state. The reply time stays `TODO(Fernanda)`: no fact given.

**Why.** Shorter, and the helper no longer repeats the lede's "a few
lines is enough" right above it.

**What changed.** `src/data/content.ts`, `contact.emailIntro` and
`form.message.helper`.

**How it was checked.** `npm run check` passes; no dashes. Dev server at
320, 375 and 1440px: new text shows, nothing scrolls sideways. Targets at
320px: email link 229 by 44, fields 238 by 48, radio cards 236 by 46,
send button 238 by 51. The only element under 44px is the spam trap field
(visually hidden, `aria-hidden`, not focusable), which no visitor sees.

### Product teams body

**Decision.** Claude picked and applied, per Fernanda's ask for this
session: "I'm also a product designer, with 8+ years of UX and UI work in
games and software, including EA and ProtoPie. My portfolio shows how I
work." (was "...8+ years in UX/UI across games and software, including
work at EA and ProtoPie. If you need design for a product, my full
portfolio shows how I work."). Heading, skills list, label and "See
product work" are unchanged.

**Why.** Same facts, fewer words; "UX and UI" reads easier than "UX/UI".
The heading already asks if they build a product, so the "If you need
design for a product" clause repeated it. No new facts.

**What changed.** `src/data/content.ts`, `productTeams.body`.

**How it was checked.** `npm run check` passes; no dashes. Dev server at
320, 375 and 1440px: new text shows, nothing scrolls sideways, "See
product work" is 288 by 51, 343 by 51 and 214 by 51px. Hero H1 and main
button still end at 332 and 507px at 375x667.

## 2026-11-08, eighth round (phase 3, session 2)

### Phase 3, session 2 handoff

**Decision.** The handoff records session 2. Fernanda settled the 320x568
fold: the rule only needs the H1 and the main button above the fold, and
the H1 never changes because it mirrors her poster. Options F1 to F3 are
dropped.

**Why.** The next session starts from one file, with the fold question
closed.

**What changed.** `docs/handoff.md`: phase 3 status and next starting
point (section 1), the H1, fold rule, "quote" and session 2 copy
decisions (section 3), meter cells (section 5), open issues refreshed with
the new hero positions and the meta description (section 7). This file:
open items for the facts, the meta description and the meters; the fold
item is closed.

**How it was checked.** `npm run check` passes. Every relative link in
`docs/handoff.md` still points to an existing file.

### Questions copy

**Decision.** Fernanda chose (A, B, A, B, in table order):
- Heading: kept, "Questions."
- "Do I need to know anything about design or websites?": question kept;
  answer "No. Tell me about your business and I'll explain each step in
  plain words."
- "I already have a website or a logo. Can you help?": "Yes. I can work
  with what you have, or start from scratch."
- "Where are you based?": kept.
- The cost answer (set earlier this round) and "Still unsure?" are
  unchanged. The four answers on deposit, rounds of changes, timing and
  file ownership stay `TODO(Fernanda)` until she sends the facts.

**Why.** Shorter answers that say the same thing in everyday words.

**What changed.** `src/data/content.ts`, `questions`, two answers.

**How it was checked.** `npm run check` passes; no dashes. In the dev
server at 320, 375 and 1440px, with every question opened at 320px: the
new answers show, nothing scrolls sideways, and the smallest target in
the section is 44px (the "Still unsure?" link; question toggles are 57px
tall and up).

### Plans copy

**Decision.** Fernanda took the recommended option for each part:
- Heading: "Pick a starting point. I'll adjust it to fit your business."
  (was "We'll")
- Website plan: "A clear website that works on phones", "Your hours,
  address and phone number, easy to find", "I show you how to update it
  yourself"
- Website and brand plan: "One look on your sign, cards and website" (was
  "One consistent look online and in print")
- Line under the cards: link "Tell me about your business. I'll suggest
  one." (was one sentence with "and")
- Kept: Logo and brand items, "Request this plan", "Not sure which one
  fits?", plan names.

**Why.** "I" because Fernanda works alone. Concrete words a shop owner
uses (address, phone number, sign, cards) instead of "location", "contact
details" and "consistent look". Two short sentences read faster than one
long link.

**What changed.** `src/data/content.ts`, `plans`. Prices, "Best for" and
turnaround are still `TODO(Fernanda)` and wait on her facts.

**How it was checked.** `npm run check` passes; no dashes. In the dev
server at 320, 375 and 1440px the new copy shows and nothing scrolls
sideways. Targets: plan buttons 238 by 51px at 320, 293 by 51 at 375, 294
by 51 at 1440; the line link 288 by 50, 343 by 50 and 383 by 44. At
1440px the three cards stay equal (344 by 487px) with their buttons level.

### Hero lede

**Decision.** Fernanda chose L-B: "Websites and logos for small
businesses, made to help customers find you." (was "Websites and logos for
small businesses. Clear, easy to use, and made to help customers find
you."). The H1, eyebrow, both buttons and the proof line stay as they
are. The H1 mirrors her poster and is not to change.

**Why.** Same promise in fewer words.

**What changed.** `src/data/content.ts`, `hero.lede`. The meta
description in `site.description` still says "Clear, easy to use design";
it was not part of this pick.

**How it was checked.** `npm run check` passes; no dashes. Positions from
the top of the page, in the dev server:
- 375x667: lede still 3 lines (the last word wraps); H1 116 to 332px, main
  button 456 to 507, See plans 523 to 574, proof line 598 to 638. Same as
  before, all above the fold.
- 320x568: lede 3 lines (was 4); main button 456 to 507 (was 481 to 532),
  See plans 523 to 574 (was 548 to 600), now above the fold too; proof
  line 598 to 638, below it.
- 390x844: main button 388 to 439, proof line 530 to 569 (25px higher).
- 1440x900: lede on one line, both buttons 428 to 479, proof line 503 to
  523.
Nothing scrolls sideways; both buttons are 51px tall and full width on
phones.

### One word for the final price: "quote"

**Decision.** Fernanda chose "quote" (W2) in all three places:
- How it works, step 2: "I ask a few questions, suggest what you need,
  and send a clear quote."
- Plans line: "These are starting prices. Your quote depends on what you
  need." (was "Prices are starting prices. The final quote depends on
  what you need.")
- Questions, "How much does it cost?": "The plans above show starting
  prices. After we talk, I send a clear quote for what you need."

**Why.** The page used "price" in one place and "quote" in two for the
same thing. One word reads as one promise; shop owners already ask for a
"quote".

**What changed.** `src/data/content.ts`: `steps` item 2, `plans.sub`, and
the cost answer in `questions`.

**How it was checked.** `npm run check` passes; no dashes in the new copy.
In the dev server at 320, 375 and 1440px all three lines show, "clear
price" and "final quote" are gone, nothing scrolls sideways, and no link,
button or question toggle in How it works, Plans or Questions is under 44
by 44px. The Plans line is 2 lines at 375px.

## 2026-11-07, seventh round (phase 3)

### Phase 3, session 1 handoff

**Decision.** The handoff records phase 3 session 1 and where the next
session starts. The hero proof line stays as it was: Fernanda chose it
over three short client quotes.

**Why.** The next session should start from one file, and the 320x568
fold problem found today needs a decision before more hero copy lands.

**What changed.** `docs/handoff.md`: phase 3 status and next starting
point (section 1), four new decisions (section 3), the phase 3 row's meter
cells (section 5), three open issues (section 7). This file: open items
for the meters, the fold and "quote" or "price".

**How it was checked.** `npm run check` passes. The hero positions are
from the dev server at 375x667, 390x844 and 320x568.

### How it works copy

**Decision.** Fernanda took the recommended option for each part:
- Heading: "Four steps, no design skills needed."
- Intro: "Tell me what you do. I'll handle the rest and explain each step."
- Step 1 body: "Use the form below or email me. A few lines about your
  business and your customers is enough."
- Step 2 body: "I ask a few questions, suggest what you need, and send a
  clear price."
- Step 3 body: "You see it take shape and tell me what to change."
- Step 4: title "You're ready to go", body "I launch your website or send
  your files, and show you how to use them."
- Step titles 1 to 3 unchanged.

**Why.** Same meaning, fewer words, and words a shop owner already uses:
"price" over "quote", "you're ready to go" over "handover", "skills" over
"knowledge".

**What changed.** `src/data/content.ts`, `steps`.

**How it was checked.** `npm run check` passes; no dashes in the new copy.
In the dev server at 320, 375 and 1440px the new text shows, nothing
scrolls sideways, and the section has no link or button under 44 by 44px.
At 1440px the four steps stay one row of equal 246 by 285px cards; step 1
is the only title on two lines, as before.

### Testimonials copy and cards

**Decision.** Fernanda chose:
- Cards: no stars (option A), and no hidden "5 out of 5 stars" text.
- Heading: "What my clients say." (was "What past clients say.")
- Closing line: kept, "Ready to start?" with the link "Tell me about
  your business".
- Ola's label: "Website graphics" (was "Website graphics (WordPress)").
- Quotes: unchanged, word for word. "The perfect Freelancer" stays the
  featured quote for now.

**Why.** Stars read as a rating, which the page does not show. The quotes
carry the proof on their own. "My clients" is warmer and shorter. A small
business owner may not know what WordPress is.

**What changed.**
- `src/components/sections/Sections.tsx`: the stars and their hidden text
  are removed from each card; the unused `Star` import goes too.
- `src/data/content.ts`: `testimonialsCopy.heading`; `starsLabel` removed.
- `src/data/testimonials.ts`: Ola's `projectType`.
- `src/styles/site.ts`: the `.stars` rule is removed, and `.quote` now has
  two rows (`1fr auto`) instead of three, so the name still sits at the
  bottom of each card.
- `scripts/check-contrast.mjs`: the pair "Star and check icons" is renamed
  "Check icons"; the plan check marks are the only icons left on it.

**How it was checked.** `npm run check` passes. In the dev server at 320,
375 and 1440px: no stars or star text in the section, the new heading and
label show, nothing scrolls sideways, and no link or button in the section
is under 44 by 44px. Cards are 288px wide at 320, 343px at 375, and at
1440px the featured card spans two columns (712px) with 344px cards
beside and below it.

### Commit rule: directly to main

**Decision.** Fernanda asked for commits to go directly to `main`, one
commit per change, with no branches.

**Why.** The branch then fast forward step added nothing on a solo repo.

**What changed.** `docs/handoff.md`, section 4: the commit rule. Claude's
saved memory note says the same.

**How it was checked.** `npm run check` passes.

### Recent work hidden

**Decision.** Fernanda chose to hide Recent work for now and keep its code
(option A). The "Work" nav link goes too, and so do the work card colour
pairs in the contrast check.

**Why.** There are no projects to show yet, and an empty section with
placeholder cards hurts trust more than no section. Keeping the code makes
it a one line return. The contrast check should only report pairs that are
on the page.

**What changed.**
- `src/pages/index.astro`: `RecentWork` is no longer imported or rendered;
  a comment says how to bring it back.
- `src/data/content.ts`: the `{ label: "Work", href: "#work" }` nav link is
  removed. The `recentWork` copy stays.
- `scripts/check-contrast.mjs`: the three work card pairs ("See the
  project" label, its hover colour, the card focus ring) are removed.
- `IMAGES.md`, `public/images/README.md`: the project rows say "Recent
  work (hidden for now)".
- `docs/handoff.md`: section 2 table and phase 5 note the section is
  hidden.
- Kept as they were: `RecentWork` in `Sections.tsx`, the `.project-card`
  styles, its motion hook, `src/data/projects.ts`, the image slots and the
  build guard.

**How it was checked.** `npm run check` passes (contrast group 1 has no
failures). In the dev server at 320, 1024 and 1440px: no `#work` section,
the nav lists Services, How it works, Plans, Testimonials, Questions, and
nothing scrolls sideways. Backgrounds from Services down: grey, pale sage,
grey, white, grey, pale sage, dark; no two neighbours match.

## 2026-11-07, sixth round (phase 2)

### Services row

**Decision.** Fernanda chose:
- Layout: phones stack the three cards. From 768 to 1023px each card takes
  a full row with the icon beside the text. From 1024px, three across.
- Icons: her own illustrations, in the existing image slots. Not design
  system icons.
- Copy: the tightened version (below). The heading stays.
- Links: none.

**Why.** Three cards in the old two column grid left the third alone on a
second row. Three columns at 768px would leave about 15 characters a line,
so tablet gets full rows instead. No links keeps one call to action; the
plans just below have their own buttons, and Print has no plan. The
illustrations match the hero art.

**What changed.**
- `src/data/content.ts`, the three card bodies:
  - Websites: "A clear website that works well on phones, shows what you
    do, and makes it easy for customers to reach you."
  - Logos and branding: "A logo, colours and fonts that make your business
    easy to recognize, on your sign, your cards and online."
  - Print and marketing: "Flyers, brochures, business cards and other
    printed pieces that match your logo, ready for the printer."
  The JSON-LD offers read the same text.
- `src/components/sections/Sections.tsx`: the list is `service-grid`, and
  each card wraps its title and body in `service__text` so the tablet
  layout can put the icon beside them.
- `src/styles/site.ts`: new `.service-grid`, `.service`, `.service__text`
  rules; `.grid-2` and `.card-stack` removed (Services was their only
  user).
- `src/scripts/pageMotion.ts`: the scroll reveal selector follows the new
  class.

**How it was checked.** `npm run check` passes; no dashes in the new copy.
Measured in the dev server: at 375px three stacked 343px cards; at 768px
three full rows (689px) with the 96px icon left of the text; at 1024px
three 278px cards in one row; at 1440px three 344px cards of equal height.
Nothing scrolls sideways at any width. The three icon slots are still
empty, so phase 2 stays open (see open items).

### Design system: Tokens.tsx recopied

**Decision.** `src/design-system/DesignSystem/Tokens.tsx` is recopied,
unchanged, from Portfolio-framer `master` at `e873d82`.

**Why.** `npm run check:sync` failed with `behind`: the source changed
today (one eyebrow letter spacing, 0.08em; overline 0.06em). This page
only reads `letterSpacing.eyebrowWide` (the Eyebrow atom and the step
numbers), which stays 0.08em, so nothing on the page changes. Overline is
not used here.

**What changed.** `src/design-system/DesignSystem/Tokens.tsx` and
`src/design-system/SYNC.md` (date, SHA-256 and the commit line).

**How it was checked.** Read the source diff and `docs/live-changes.md`
first; `npm run check`, including `check:sync`, passes.

## 2026-11-07, fifth round (phase 1)

### Section structure

**Decision.** Every section was audited against the page goal and
Fernanda decided each one. All sections stay. The "App and software design"
services card is cut. Product teams moves from after Recent work to just
before Contact. Recent work stays right after Services. New order: Header,
Hero, Services, Recent work, How it works, Plans, Testimonials, Questions,
Product teams, Contact, Footer. The full verdict table is in
`docs/handoff.md`, section 2.

**Why.** The goal is a message about a website or logo, with product work
as a secondary path. The app card said the same thing as Product teams and
pulled the wrong audience into the main path. Product teams sat in the
middle of the main sell, before visitors had seen how it works or the
prices. Fernanda chose to put it before Contact rather than after it, so
product visitors find it before the form.

**What changed.**
- `src/data/content.ts`: the fourth services card is removed. The JSON-LD
  `knowsAbout` and `makesOffer` follow it, since they read the same list.
- `src/data/images.ts`, `IMAGES.md`, `public/images/README.md`: the
  `icon-uxui` slot is removed.
- `src/pages/index.astro`: `ProductTeams` moved to after `Questions`.

**How it was checked.** `npm run check` passes. In the dev server at 375
and 1440px: the section order is as above, Services has three cards, and
nothing scrolls sideways. At 1440px the third services card sits alone on
a second row (see open items; phase 2).

### Backgrounds after the move

**Decision.** How it works turns pale sage (`section--tint`) and Questions
turns light grey (`section--subtle`). From Services down: grey, white,
sage, grey, white, grey, sage, dark. No two neighbours match.

**Why.** After the move, Recent work and How it works were both white, and
Questions and Product teams were both pale sage, so each pair ran together.
Fernanda picked the swap over leaving them.

**What changed.**
- `src/components/sections/Sections.tsx`: the two section classes.
- `scripts/check-contrast.mjs`: new pairs for the step number
  (`brand.primary[700]` on `brand.primary[100]`, 5.25:1) and the step line
  on pale sage (5.25:1). Step headings and body text on pale sage were
  already covered by the tint section pairs. The FAQ cards keep their white
  fill, so their pairs did not change.
- `IMAGES.md`, `public/images/README.md`: step icons now sit on the pale
  sage section.

**How it was checked.** `npm run check:contrast` group 1 passes with 0
below minimum; no token overrides needed. Section backgrounds were read
from the rendered page.

### Dev server launch config

**What changed.** `.claude/launch.json` (new) runs `npm run dev` so the
desktop app's browser pane can preview the page.

## 2026-11-07, fourth round

### Phased workflow and a handoff file

**Decision.** The rest of the work runs in phases of one session each,
tracked in a new `docs/handoff.md`. Remaining work is section structure,
copy, final images and project links. Form, hosting, launch checklist,
device testing and the springs move wait until launch.

**Why.** Each session can start from one file instead of rereading the
whole changelog, and token use per phase gets measured against an estimate.
The services cards row comes first (phase 2) because Figma phase 8 diffs
against it.

**What changed.**
- `docs/handoff.md` (new): identifiers, what exists, decisions with
  pointers to this file, rules (including copy with no dashes and the
  services row rule), the page goal, a phase table with estimate, actual
  context growth, 5 hour and weekly meter columns, check and done criteria,
  the deferred list and open issues.
- `CLAUDE.md`: new "Reference files" section pointing to `docs/handoff.md`.
- This file: two open items (deferred list, phase 8 frame gap).

**How it was checked.** Every relative link and anchor in
`docs/handoff.md` resolves to a file or heading; `npm run check` passes.

### Phase 0 meters not measured

**Decision.** Phase 0's three meter columns say "Not measured".

**Why.** The meters were not read during phase 0, and a blank cell would
look like a gap still to fill. Measuring starts with phase 1.

**What changed.** `docs/handoff.md`, phase table, row 0.

**How it was checked.** Docs only; the row was read back after the edit.

## 2026-11-07, third round

### Motion library, and how it loads

**Decision.** Page motion uses Motion (motion.dev) 14.10.1 and no other
animation library, through its plain JavaScript API: `animate` from
`motion/mini` (the Web Animations API build), plus `hover`, `press`,
`inView`, `stagger` and `spring`. Not the React `motion` component.

**Why.** Every section is static HTML; only the contact form is a React
island. Motion's plain API covers hover, press, inView and stagger without
React, and measured 8.8 KB gzipped for exactly these pieces. The React
component with layout and exit animations measured 37 to 52 KB gzipped and
would only run inside the form. Two things the docs and the source showed
that shaped the code: plain `animate` does not check reduced motion on its
own, and `press` gives `tabindex="0"` to any element that is not a link,
button or input, so press is only ever attached to those.

**What changed.**
- `package.json`: `motion` 14.10.1, pinned.
- `src/scripts/motionKit.ts`: shared helpers for the page and the form.
  Every value is read from the token CSS variables (durations, easings,
  `effects.scale`, spacing), so nothing is hardcoded and the page script does
  not bundle `Tokens.tsx`. `motionOK()` is checked before every effect.
- `src/scripts/pageMotion.ts`: the page effects.
- `src/pages/index.astro`: a small loader. When reduced motion is off, it
  imports `pageMotion.ts` once the browser is idle (at most 2s later), so
  Motion never competes with the first paint. The form island imports the
  same helpers, and the build shares one Motion chunk between them.
- `data-motion` on `<html>` marks that Motion has loaded. Every CSS motion
  rule Motion takes over is scoped to `:root:not([data-motion])`, so it stays
  as the fallback before Motion loads, if it never loads, and with reduced
  motion (the attribute is never set then).
- README: the intro says which JavaScript the page ships.

**JavaScript added** (gzipped, from `dist/_astro`):

| | Previous round | This round |
|---|---|---|
| At load (module, deferred) | none, inline scripts only | loader 1.2 KB |
| After idle, only without reduced motion | none | Motion and page effects 10.1 KB (`motionKit` 7.6 KB, `pageMotion` 2.5 KB) |
| Form island, lazy (600px before the form) | 58.2 KB | 59.5 KB (form 12.2 to 13.5 KB; React unchanged), Motion shared |
| Added on a page view | | 11.2 KB, under the 15 KB budget |

Lighthouse's total page weight went from 118.4 KB to 130.4 KB (transfer
size, with headers).

**How it was checked.** See "Checks for the third round".

### Hover and press

**Decision.** Buttons, work cards, plan cards and radio cards answer a
hover and a press with Motion. On touch screens there is press feedback
only.

**Why.** A visible answer to a tap makes the page feel quick. Hover only
effects mean nothing on a phone, and Motion's `hover` already ignores the
fake hover a tap sends; it is also only bound on devices that hover.

**What changed.** `pageMotion.ts`, `motionKit.ts`, `RadioCards.tsx`,
`ContactForm.tsx`, `src/styles/site.ts`.
- Buttons: scale to `effects.scale.active` (1.03) on hover and
  `effects.scale.pressed` (0.97) on press, through the separate `scale`
  property. While Motion is in charge, the Button's own pressed transform
  stands down (a site rule, the design system copy is untouched) so the two
  never stack. Hover and press share one state, so letting go while still
  hovered goes back to the hover look.
- Work cards: rise `space.1` (4px) on hover, press in on tap.
- Plan cards: rise on hover. A plan card is not a link, so only its button
  presses it in, and the whole card presses (the button inside does not
  press on its own, so the two never stack).
- Radio cards: press in on tap, Enter or Space. The press is detected on the
  input, never the label. The existing border colour hover stays as it was.
- Fix found while testing: the transparent radio input had the native round
  hit area, so taps near a card's corners landed on the label. It is now a
  plain box (`appearance: none`), and the whole card hits the input.

### Questions and radio cards: layout

**Decision.** Opening a question slides its answer in and moves the
questions below to their new place. On the radio cards, the selection ring
slides from the old choice to the new one.

**Why.** The jump on open made it hard to see what changed. A ring that
travels shows the choice moved. Height cannot animate under the transform
and opacity rule, so the answer takes its full height at once and
everything below it slides from where it was.

**What changed.**
- Questions (`accordion()` in `pageMotion.ts`): on open, the answer fades
  and rises `space.2` into place and the items below glide down with
  `translate`. On close, the answer fades out first, then the item closes
  and the items below glide up. A tap while it is closing opens it back up.
  Each item stays a native `details`, so Enter, Space and find in page work
  as before.
- Radio cards (`RadioCards.tsx`): with Motion, the checked card's 2px
  `border.strong` edge is drawn by one ring that slides (translate, shape
  spring) and presses in with its card. Without Motion or with reduced
  motion, the card draws its own edge as before and the ring is hidden. The
  ring follows arrow keys and moves with its card when the columns change.

### Messages and the sticky bar: in and out

**Decision.** Form messages and the sticky bar animate both in and out.

**Why.** A message that vanishes in one frame is easy to miss, and one that
appears with a short rise reads as the answer to what you just did.

**What changed.**
- `ContactForm.tsx`: the "Message sent" and "Your message is ready" panels,
  the send failed alert and the field errors fade and rise in. They fade and
  sink out: the failed alert when a field is edited, a field error once its
  field is fixed, the ready panel when going back to edit (the form then
  animates back in). Focus still moves to the panel heading.
- Sticky bar (`stickyBar()` in `pageMotion.ts`): springs in and fades out
  on each change, then hands back to the CSS state. Its hidden state now uses
  the `translate` property.
- The header Menu stays a native `details` element and is unchanged.

### SVG: step lines, chevrons and the sent check mark

**Decision.** The step lines draw across when the steps come on screen,
the question chevrons turn on a spring, and "Message sent" gets a check
mark that scales in.

**Why.** The line shows the steps lead from one to the next. The check is
the clearest sign the message went.

**What changed.**
- The line between steps is now an inline SVG in `Sections.tsx` (stroke
  `border.strong`, `borderWidth.hairline`), in the same place as the old CSS
  line (158px wide at 1440px). With Motion it draws from its left end with
  `scale`, 350ms, starting 100ms after the steps and 50ms apart. Drawing the
  stroke itself would animate `stroke-dashoffset`, which breaks the transform
  and opacity rule, so it scales instead. Lines on screen when Motion loads
  are left alone. Desktop only, as before.
- Chevrons: turn with the `rotate` property on the text spring, at the tap
  (not after the answer has faded). Find in page also turns them.
- Check mark: lucide `Check` in `semantic.success.strong`, before the "Message
  sent" heading, `aria-hidden`. Scales and fades in 100ms after its panel.
  New colour pair in `check:contrast`: 4.63:1 on `semantic.success.soft`
  (needs 3:1).

### Scroll reveals

**Decision.** Service cards, steps and testimonials fade and rise into
place the first time they come on screen, with a small stagger.

**Why.** It gives the long scroll on a phone a little life without slowing
anything down.

**What changed.** `reveals()` in `pageMotion.ts`: opacity and a `space.3`
(12px) rise on the text spring. Cards that arrive together are staggered
50ms apart, capped at 150ms in all. Only cards still below the screen when
Motion loads are hidden first, so nothing on screen ever disappears, and
without JavaScript nothing is hidden at all. The headline and the buttons
never move. No scroll linked effects and no parallax. This replaces the
CSS reveal of the steps and service icons: the `data-reveal` script in the
head, its IntersectionObserver and its CSS are gone.

### Springs

**Decision.** Two springs, both settling in under 400ms, and no bounce on
anything with text.

**Why.** A spring answers a tap more naturally than a fixed curve, but a
long or bouncy one makes text wobble and feels slow.

**What changed.** `src/scripts/springs.ts`, both on
`motion.duration.normal` (200ms visual duration):

| Spring | Used for | Bounce | Settled (within 0.5%) | Finished | Overshoot |
|---|---|---|---|---|---|
| text | buttons, cards, panels, messages, reveals, chevrons | 0 | 283ms | 390ms | 0% |
| shape | radio ring, check mark | 0.15 | 258ms | 377ms | 0.63% |

Exits and fades use a 200ms ease out or in, and the step lines 350ms ease
in and out. New `npm run check:springs` runs both through Motion's spring
generator and fails over 400ms or on any text overshoot. It is part of
`npm run check` and listed in the README.

### Reduced motion: the FAQ chevron

**Decision.** With reduced motion, the chevron turns instantly, as before.

**Why.** The keyboard pass with reduced motion caught one 160ms chevron
transition. Scoping its CSS fallback to `:root:not([data-motion])` made it
outrank the rule that switched it off.

**What changed.** `src/styles/site.ts`: the chevron transition now sits
inside `prefers-reduced-motion: no-preference`, and the separate reduce rule
is gone. Its own commit.

### Checks for the third round

Headless Chrome against `npm run build:preview` served by `astro preview`.

- Widths 320 × 568, 375 × 667, 768 × 1024, 1024 × 768 and 1440 × 900, each
  with Motion, with reduced motion and with JavaScript off, after a full
  scroll: no horizontal scroll, no target under 44 by 44px, no element left
  at opacity 0, no infinite animation, no page errors.
- H1 and main button, unchanged from the last round: 116 to 332px and 456 to
  507px at 375 × 667, 116 to 332px and 481 to 532px at 320 × 568. Both at
  opacity 1 with no animation, in every mode.
- Reduced motion: Motion never loads, `data-motion` is never set, and no CSS
  animation, transition or Web Animation started during load, a full scroll
  or the keyboard pass.
- JavaScript off: every section and card shown, step lines drawn.
- Each effect was checked running and settled: buttons, work and plan cards
  on hover and press, on desktop and touch (no hover on touch); radio press
  and ring (click and arrow keys); question open, close and reopen while
  closing; field errors in and out; failed alert in and out; ready panel out
  and form back in; sent panel and check mark (with a test endpoint); sticky
  bar in and out; step lines; reveals. Inline styles are cleared once each
  settles.
- Keyboard, Tab from the top: 31 stops at 375px and 37 at 1440px, the same
  as before. Every stop has a 2px focus ring. The radio cards are one stop
  and arrow keys move the selection and the ring. Enter opens and Space
  closes a question. No element got `tabindex="0"` from Motion.
- `npm run check`: types, tokens, contrast (96 page pairs pass), sync and
  springs pass.
- Throttled mobile Lighthouse 13.6.0 (simulated slow 4G, 4× CPU), three runs:

| | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| Previous round (bdf677d) | 100, 100, 100 | 0.8s, 0.8s, 0.8s | 0, 20, 0 ms | 0, 0, 0 |
| This round | 100, 100, 100 | 0.8s, 0.8s, 0.8s | 60, 0, 70 ms | 0, 0, 0 |

  Accessibility, best practices and SEO are 100 on every run. The TBT comes
  from one unattributed style and layout task of about 115ms at 0.75s, the
  same length in the previous round's runs. Motion's own scripts take 6 to
  9ms of scripting, so the change is where that task lands in each run, not
  new work.

- Taps, timed with the longest Event Timing duration of each interaction:
  375 × 812, touch, 4× CPU slowdown, three runs each. The previous commit
  (e934315) was built and timed with the same script, because the last
  round's numbers came from a different method. Under 200ms is good INP.

| Tap | Previous commit (ms) | This round (ms) |
|---|---|---|
| Hero main button | 40 / 40 / 40 | 40 / 32 / 48 |
| Radio card | 48 / 48 / 48 | 56 / 48 / 48 |
| Send message, empty form | 64 / 80 / 64 | 64 / 64 / 64 |

  A second set for this round gave 32 / 40 / 40, 48 / 64 / 48 and
  56 / 64 / 64: the same as before, within noise.

**Not checked.** Safari, Firefox and real phones (only Chrome, headless).
No screenshots this round: the effects were measured, not looked at by eye.

**Seen but not changed.**
- At 375 × 667 a work card is 535px tall and the space between the header
  and the sticky bar is 530px, so a focused card is cut by 5px at one edge.
  This was already the case before this round.
- The step lines keep an inline `scale: 1` after drawing. It changes
  nothing on screen.
- The hero picture's one time rise on load stays a CSS animation, as it was.
- With a question opening, the questions below it slide, but the section's
  bottom edge and the contact section move at once.

## 2026-11-07, second round

### Screenshots stay out of git

**Decision.** The `screenshots/` folder is ignored by git.

**Why.** The before and after screenshots are for review on this machine.
They change every round and would only add weight to the repository.

**What changed.** `.gitignore` has a new line, `screenshots/`.

**How it was checked.** `git status` no longer lists `screenshots/`, and the
files are still in the folder.

### Checks for the second round

**Decision.** The three changes above were checked together on the built
page before they were committed as done.

**Why.** Each change touches a part a visitor uses on the way to the form:
the header, the colours and the form itself.

**What changed.** Nothing beyond the three entries above.

**How it was checked.**
- Widths 320, 375, 768, 1024, 1279 and 1440px, with and without reduced
  motion: no horizontal scroll, no target under 44 by 44px, no page errors.
- Keyboard: the header (skip link, then Menu and the button from 768 to
  1279px, the six links and the button at 1440px), the radio cards (one tab
  stop, arrow keys move, focus ring) and the sticky bar on phones (second tab
  stop, in view with a focus ring, Enter goes to the form and the next Tab
  is Name; inert while the form is on screen) all work as in the entries
  above.
- Reduced motion: no running animations and no element with a transition.
- `npm run check`: types, tokens, contrast (95 page pairs pass, no
  overrides) and sync all pass.
- Throttled mobile Lighthouse 13.6.0 (simulated slow 4G and 4x CPU), three
  runs against `npm run build:preview` served by `astro preview`:

| | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| Previous round (808633e) | 100, 100, 100 | 0.8s, 0.8s, 0.8s | 0, 0, 30 ms | 0, 0, 0 |
| This round | 100, 100, 100 | 0.8s, 0.8s, 0.8s | 0, 20, 0 ms | 0, 0, 0 |

  Accessibility, best practices and SEO are 100 on every run.

### Header from 768 to 1279px: one row with a Menu button

**Decision.** From 768 to 1279px the six section links sit behind a "Menu"
button, so the name, the menu and "Tell me about your business" fit on one
row. From 1280px nothing changes. Below 768px nothing changes either: the
header shows the name only and the sticky bar carries the button.

**Why.** The links dropped to a second row, which made the header 112px
tall on tablets and small laptops and pushed the hero down. Three options
were measured:
- Tighter nav spacing. Does not fit: the row needs 1018px with the current
  gaps and 898px with no gaps at all, against 704px at 768 and 896px at 1024.
- A Menu button for the links below 1280px. Fits with room to spare (the row
  needs about 570px), every link stays one tap or one Enter away, and the
  main button keeps its place. Chosen.
- Moving the button under the nav. Still two rows, and the main button drops
  out of the first glance.

The menu is a native `details` element, so it opens with a tap, Enter or
Space even before any script runs, and screen readers hear a button that
says whether it is open.

**What changed.**
- `src/components/sections/Sections.tsx`: the link list is one `NavList`,
  used in the row nav (1280px and up) and in the menu panel (768 to 1279px).
  Only one of the two is displayed at any width, so the links are never
  heard or tabbed twice.
- `src/styles/site.ts`: Menu button 44px high and at least 44px wide, with
  the focus ring, a `brand.primary[100]` fill on hover and while open, and a
  chevron that turns when open (only when motion is welcome). Panel under
  the button: `background.default`, `border.default` edge, `radius.container`,
  `elevation.card`. Each link in it is 44px high. The two row header rules and
  the larger `scroll-padding-top` for tablets are gone, because the header is
  one row at every width now.
- `src/pages/index.astro`: a short script closes the menu when a link in it
  is used, on Escape (focus goes back to Menu), and on a tap or focus outside.
- `src/data/content.ts`: `header.menu` is "Menu".

**How it was checked.** Headless Chrome, with and without reduced motion:

| Screen | Header before | Header after | Row |
|---|---|---|---|
| 768px | 112px, two rows | 68px, one row | name, Menu, button |
| 1024px | 112px, two rows | 68px, one row | name, Menu, button |
| 1279px | 112px, two rows | 68px, one row | name, Menu, button |
| 1440px | 68px | 68px, unchanged | name, six links, button |

- At 768, 1024 and 1279px: Tab order is skip link, Menu (91 by 44px), header
  button. Enter opens the menu, Tab goes through the six links (each 122 by
  44px, with a focus ring), and Tab past the last one moves to the header
  button and closes the menu. Escape closes it and puts focus on Menu. Enter
  on "Plans" closes it and the Plans section starts at 92px, below the 68px
  header. A click outside closes it.
- No horizontal scroll and no target under 44 by 44px at 320, 375, 768, 1024,
  1279 or 1440px. No page errors.
- Reduced motion: no animations running, no element with a transition, the
  chevron turns instantly.
- Screenshots in `screenshots/` (not committed): `before-header-768.png`,
  `-1024`, `-1279`, `-1440` and `after-header-768.png`, `-1024`, `-1279`,
  `-1440`, plus `after-header-768-menu-open.png` and the same for 1024 and
  1279.

### Token overrides back to the design system values

**Decision.** The page uses the design system's colours as they are. A local
token override is only allowed when a pair the page actually uses fails AA,
and then by the smallest change that passes.

**Why.** The previous round darkened six tokens so they passed on every
light surface, including pairs the page never shows. That moved the sage
palette further than the page needs. Checked pair by pair, nothing on the
page fails with the original values.

**What changed.**
- `src/data/tokenOverrides.ts`: the list is empty. The override mechanism and
  its import order check stay, with a comment on when to use it.
- `scripts/check-contrast.mjs` reports two groups. 1: the 95 pairs the page
  uses, with where each is used. All must pass, and it lists the ones within
  5% of their minimum. 2: the other 120 pairs of the token matrix, for
  information only. `--markdown` now prints the failing pairs of group 2.
- README: the `check:contrast` line describes the two groups.

| Token | Original value | Previous override | Now | Page pair that needed it |
|---|---|---|---|---|
| `text.muted` | #6E6E6E | #656565 | reverted | none. Lowest on the page: input placeholder on `background.subtle`, 4.65:1. Helper and "(required)" on `background.default`, 4.92:1 |
| `text.onTint` | #57745B | #516C55 | reverted | none. Only on `brand.primary[100]` (tint sections, image slot labels), 4.60:1 |
| `semantic.error.strong` | #A94F4F | #A14B4B | reverted | none. Send failed message on `semantic.error.soft`, 4.59:1. Field errors on `background.default`, 5.17:1. Invalid field edge on `background.subtle`, 4.88:1 (needs 3:1) |
| `semantic.info.strong` | #4C6F8F | #486987 | reverted | none. Not used on the page |
| `semantic.success.strong` | #427859 | #3E7053 | reverted | none. Not used on the page |
| `semantic.warning.strong` | #896829 | #7F6126 | reverted | none. Not used on the page |

The 39 failing pairs that are not on the page are listed under "Colour
pairs to avoid in new sections" in the open items.

**How it was checked.**
- The script's page list was checked against the rendered page: headless
  Chrome at 375 and 1440px collected the colour and nearest painted
  background of every visible text element, placeholder, field border,
  button border and icon, with every FAQ open, after an empty submit, after a
  failed send and in the "ready" state. Every pair that involves one of the
  six tokens is in the script's page list. `info`, `success` and
  `warning.strong` were not painted anywhere.
- `npm run check:contrast`: group 1, 95 pairs, 0 below minimum, no overrides
  in use. Group 2, 120 pairs, 39 below minimum (information only). Exit 0.
- Built page: `--color-text-muted` is #6E6E6E, no #656565, #516C55 or
  #A14B4B left. After an empty submit, the helper text renders
  `rgb(110, 110, 110)` and the error text `rgb(169, 79, 79)`.
- Screenshots to compare, in `screenshots/` (not committed):
  `colors-previous-overrides-375.png` and `-1440.png` (main at 808633e, with
  the six overrides), `colors-original-values-375.png` and `-1440.png` (now).

### Sixth radio card: App or product design

**Decision.** "What do you need" has a sixth card, "App or product design",
between "Print" and "Not sure", and the cards go to one column when the
group is narrow.

**Why.** Startups are the secondary audience and had no option that fit
them. With six cards in two columns, the longer label wrapped to three lines
on phones and "Not sure" broke onto two lines at 320px, so rows had uneven
heights.

**What changed.**
- `needOptions` in `src/data/content.ts` has the new value. It has no plan:
  the plans still map to Logo, Website, and Logo and website.
- `src/components/RadioCards.tsx`: the options sit in a frame that is a size
  container. Two columns when the group is at least `breakpoints.phone`
  (480px) wide, one column below that. This follows the group's own width,
  because the form column is narrower at 768px than at 600px. The rule that
  stretched an odd last card across both columns is gone, since six is even.
  The comment now says "2 of 6".

**How it was checked.** Headless Chrome, after the form had loaded:

| Screen | Group width | Columns | Card heights |
|---|---|---|---|
| 320px | 238px | 1 | all 48px |
| 375px | 293px | 1 | all 48px |
| 480px | 398px | 1 | all 48px |
| 600px | 518px | 2 | all 48px |
| 768px | 343px | 1 | all 48px |
| 1024px | 449px | 1 | all 48px |
| 1279px | 550px | 2 | all 48px |
| 1440px | 546px | 2 | all 48px |

No horizontal scroll and no clipped label at any width. At 375px:
- Tab from Email lands on the checked card, the next Tab leaves the group
  (one stop). Arrow Right from Print moves focus and selection to "App or
  product design", again to "Not sure", Arrow Left back. 2px focus ring on
  the focused card.
- Empty submit with the new option checked: focus on Name, Name and Email
  marked invalid, the option stays checked. Bad email: focus on Email.
- No endpoint: the ready text says "What do you need: App or product
  design".
- With a test endpoint: the posted JSON has `need: "App or product design"`
  and "Message sent" gets focus. With the endpoint returning 500: the
  failure alert shows under the button and the option stays checked.
- Each "Request this plan" button still checks Logo, Website, or Logo and
  website. No page errors.

## 2026-11-07

### Changelog rule in CLAUDE.md

**Decision.** Every interaction that changes something in this project ends
with a new dated entry in this file.

**Why.** The reasoning behind each design change stays next to the code, so
later changes can build on it instead of undoing it.

**What changed.** New `CLAUDE.md` in the project root with that one rule.

**How it was checked.** Read back after writing: one rule, no other content.

### Mobile first layout

**Decision.** A visitor who scans the poster sees the headline, the main
button and a line of proof on the first screen, and every control is big
enough to tap.

**Why.** Most visitors arrive on a phone from the QR code. If the first
screen does not say what this is and what to do next, they leave. Small
targets cause mis taps, which feel like a broken page.

**What changed.**
- Header on phones (under 768px): the name only. The nav and the header
  button start at 768px. From 768 to 1279px the nav sits on a second row,
  because the name, six links and the longer button only fit on one row from
  1280px (`layout.maxWidth.wide`). `src/styles/site.ts`. (Second round: the
  second row is replaced by a Menu button, see "Header from 768 to 1279px".)
- Sticky bottom bar on phones with "Tell me about your business", linking to
  the form. It hides while the form is on screen. It also hides while the
  hero's own button is on screen, so the first screen shows the proof line
  instead of a second copy of the button (this goes one step past the brief;
  say if you want it shown from the start). A keyboard user can still reach
  it right after the skip link: it slides in when it gets focus. While the
  form is on screen it is also `inert`, so it is out of the tab order.
  `StickyCta` in `src/components/sections/Sections.tsx`, the script in
  `src/pages/index.astro`, styles in `src/styles/site.ts`.
- Tap targets: nav links, the email links, the footer links and the text
  call to action links are at least 44 by 44px (`size.touchTarget`). Full
  width buttons on phones may wrap to two lines instead of running off the
  screen.
- Phones keep space above the sticky bar (`scroll-padding-bottom`), so a
  focused field is never scrolled in under it.

**How it was checked.** Headless Chrome, layout measured with reduced
motion:

| Screen | Headline | Main button | Proof line | Hero picture |
|---|---|---|---|---|
| 375 × 667 | 116 to 332px | 456 to 507px | 598 to 637px, on screen | starts at 669px, just below |
| 375 × 812 | same | same | on screen | 669 to 1030px, partly on screen |
| 320 × 568 | 116 to 332px | 481 to 532px | 623px, below the first screen | below |

At 320 × 568 the headline and button fit, but the proof line does not. No
horizontal scroll at 320, 375, 768, 1024, 1280 or 1440px. No interactive
element under 44 by 44px at any of those widths (radio inputs measured by
their card).

### Call to action wording and placement

**Decision.** Every call to action says "Tell me about your business", the
same words as the poster, and goes straight to the form.

**Why.** The poster asks visitors to tell her about their business. Using
the same words on the page confirms they are in the right place. "Get in
touch" is vaguer. Linking to the form itself, not the section heading above
it, saves a scroll on phones.

**What changed.**
- Header button and hero main button now say "Tell me about your business"
  and link to `#contact-form`. "See plans" stays as the hero's second button.
- "Not sure which one fits?" under the plans is followed by a real link,
  "Tell me about your business and I'll suggest one."
- New lines after the testimonials ("Ready to start? Tell me about your
  business") and after the questions ("Still unsure? Tell me about your
  business").
- Recent work: each card is one link, with a visible "See the project"
  label, an arrow and a focus ring. Its accessible name is the project title
  plus "See the project".
- Copy in `src/data/content.ts` (`header`, `hero`, `stickyCta`, `ctaLines`,
  `plans.note`, `recentWork.link`). Markup in
  `src/components/sections/Sections.tsx`. Project links in
  `src/data/projects.ts`.

**How it was checked.** Built page text: no "Get in touch" left. Keyboard
pass (below). Accessibility tree: a work card reads as a link named
"TODO(Fernanda): ... See the project" until the titles are written.

### Plan buttons and form prefill

**Decision.** "Request this plan" is a filled primary button. It takes the
visitor to the form with the matching need already chosen.

**Why.** Choosing a plan is a strong signal of intent. A filled button
shows it is the main action on the card. Prefilling saves a step and
confirms the choice.

**What changed.**
- The three plan buttons use the primary Button and link to `#contact-form`.
  `src/components/sections/Sections.tsx`.
- Plan to need: Logo and brand → "Logo", Website → "Website", Website and
  brand → "Logo and website". `src/data/content.ts`.
- New config `plans.mostChosen` (default `null`) with the badge label "Most
  chosen" replaces the per plan `recommended` flags.

**How it was checked.** At 375px, tapping "Request this plan" on Website
scrolled to the form (form top at 92px, under the header) and the "Website"
radio card was checked, before and after the form's JavaScript loaded.

### Form and radio cards

**Decision.** "What do you need" is a set of five radio cards, and every
form state has its own plain message in the place it applies to.

**Why.** A dropdown hides the choices behind a tap and is fiddly on phones.
Five cards show every option at once and each one is a large target. Error
and send messages next to the field or button they belong to are easier to
connect than one message at the top.

**What changed.**
- New `src/components/RadioCards.tsx`. Native radios in a `fieldset` with a
  `legend`, so the browser gives one tab stop and arrow key selection, and
  screen readers name the group. Each input covers its card. Visible focus
  ring (`outline.focusRing`). Checked: 2px `border.strong` edge, a
  `brand.primary[100]` fill and a check. Options: Logo, Website, Logo and
  website, Print, Not sure (`needOptions` in `src/data/content.ts`). The
  helper line is tied to the group with `aria-describedby`.
- `src/components/Select.tsx` is removed (nothing used it after this). README
  table of local components updated.
- "Send message": full width, at least 48px tall
  (`size.touchTarget` plus `space-1`).
- States in `src/components/ContactForm.tsx`:
  - Focus: the design system's focus ring on every field and card.
  - Field errors: under the field, tied with `aria-describedby`, field marked
    `aria-invalid`, focus moves to the first wrong field (unchanged).
  - Sending: spinner on the button, `aria-busy`, "Sending message"
    announced.
  - Success: "Message sent" panel, focus on its heading.
  - Send failure: the message now sits right under the button, has
    `role="alert"` and is tied to the button with `aria-describedby`. It
    clears as soon as a field is edited.

**How it was checked.** Headless Chrome at 375px:
- Arrow Right from "Website" moved focus and selection to "Logo and
  website"; Arrow Left twice moved them to "Logo".
- Empty submit: focus on Name, `aria-invalid="true"`. Name is described by
  its error. Email is described by its helper and its error.
- Failure, with a build that posts to an address that does not exist: alert
  under the button, button `aria-describedby="contact-failed"`, text in
  `semantic.error.strong`.
- Sending (fetch held for 1.5s): `aria-busy="true"`, "Sending message" in the
  live region. Then success: focus on "Message sent", panel faded in.
- Button measured 293px wide (the full form) and 51px tall.

### Hierarchy and type sizes

**Decision.** The hero headline is clearly the largest and heaviest text on
the page. Reading text is 16px, and helper and footer text never go under
14px.

**Why.** A clear first heading tells a visitor where to start. Small text is
hard to read on a phone held at arm's length.

**What changed.**
- Hero H1: `typography.h2` size times 1.5, weight `typography.emphasis`
  (500) against the headings' 300. It measures 36px on phones (section
  headings 24px) and 48px from 1024px (section headings 32px). The hero
  column is no longer a size container, so the H1 and the section headings
  scale against the same width. `src/styles/site.ts`.
- Badges on plans and project cards: `md` (14px) instead of `sm` (12px).
- Testimonial project type line: 14px (`typography.bodyS`).
- Services: "UX and UI design" is now "App and software design". The JSON-LD
  service list picks it up.
- "Building a product or an app?": the skill chips are flat text tags (no
  fill, no pill, a small dot before each). The button says "See product
  work".

**How it was checked.** Computed styles: H1 36px/500 at 320 and 375px,
46px at 768px, 48px at 1024 and up. Body 16px, helper and footer text 14px.
Two smaller roles stay as the design system sets them: the eyebrow and
"Step 1" labels (13px, `typography.eyebrow`) and the labels inside empty
image slots (12px, only until the art arrives).

### Contrast token fixes

**Superseded** by "Token overrides back to the design system values" in the
second round of 2026-11-07. The six overrides below were reverted.

**Decision.** Every text token reaches 4.5:1 on every light background and
surface token, and fixes are made to the token value, not per element.

**Why.** Text that is hard to read loses visitors and fails WCAG 1.4.3. The
page did not use any failing pair, but a fix at token level keeps the next
section from using one by accident.

**What changed.**
- `src/data/tokenOverrides.ts`: six colour values, applied to the
  primitives before `Tokens.tsx` loads, so `theme`, the `:root` variables
  and every atom's CSS get the new value. Imported first by
  `src/pages/index.astro` and by `src/components/ContactForm.tsx` (the island
  is bundled on its own). `src/styles/tokenVars.ts` fails the build if the
  import order is ever wrong. The values must also go into Portfolio-framer
  (open items).
- `scripts/check-contrast.mjs` now also measures the full token matrix:
  - 9 light text tokens on 13 light backgrounds (`background.default`,
    `background.subtle`, the five `surfaces.light` tones, `brand.primary[100]`
    and `[200]`, the four `semantic.*.soft`).
  - `text.onDark` and `text.onSemantic` on `background.inverse`,
    `background.inverseBrand` and the three `action.primary` fills.
  - The input border (`border.control`) and the ghost button border
    (`border.strong`) on all 13 light backgrounds, at 3:1.

  The page pairs it measured before are still there, plus new ones for the
  radio cards, work cards, tags and links.
- Not measured: `text.disabled` (disabled controls are exempt) and
  `border.default` (decorative card edges, not a control border).

**Before and after.** 153 token pairs: 39 below the minimum before, 0 after.
The 39 that failed (all text, minimum 4.5:1):

| Token | Before | After |
|---|---|---|
| `text.muted` | #6E6E6E | #656565 |
| `text.onTint` | #57745B | #516C55 |
| `semantic.error.strong` | #A94F4F | #A14B4B |
| `semantic.info.strong` | #4C6F8F | #486987 |
| `semantic.success.strong` | #427859 | #3E7053 |
| `semantic.warning.strong` | #896829 | #7F6126 |

| Text token | On | Before | After |
|---|---|---|---|
| `text.muted` | `surfaces.light.sage` | 4.11:1 | 4.70:1 |
| `text.muted` | `surfaces.light.cream` | 4.38:1 | 5.01:1 |
| `text.muted` | `surfaces.light.blush` | 4.04:1 | 4.62:1 |
| `text.muted` | `surfaces.light.sky` | 4.08:1 | 4.67:1 |
| `text.muted` | `surfaces.light.stone` | 3.99:1 | 4.56:1 |
| `text.muted` | `brand.primary[200]` | 4.01:1 | 4.59:1 |
| `text.muted` | `semantic.error.soft` | 4.37:1 | 4.99:1 |
| `text.muted` | `semantic.info.soft` | 4.47:1 | 5.11:1 |
| `text.onTint` | `surfaces.light.sage` | 4.17:1 | 4.67:1 |
| `text.onTint` | `surfaces.light.cream` | 4.45:1 | 4.98:1 |
| `text.onTint` | `surfaces.light.blush` | 4.10:1 | 4.59:1 |
| `text.onTint` | `surfaces.light.sky` | 4.15:1 | 4.64:1 |
| `text.onTint` | `surfaces.light.stone` | 4.05:1 | 4.53:1 |
| `text.onTint` | `brand.primary[200]` | 4.08:1 | 4.56:1 |
| `text.onTint` | `semantic.error.soft` | 4.44:1 | 4.96:1 |
| `semantic.error.strong` | `surfaces.light.sage` | 4.32:1 | 4.67:1 |
| `semantic.error.strong` | `surfaces.light.blush` | 4.25:1 | 4.59:1 |
| `semantic.error.strong` | `surfaces.light.sky` | 4.29:1 | 4.64:1 |
| `semantic.error.strong` | `surfaces.light.stone` | 4.19:1 | 4.53:1 |
| `semantic.error.strong` | `brand.primary[200]` | 4.22:1 | 4.56:1 |
| `semantic.info.strong` | `surfaces.light.sage` | 4.25:1 | 4.64:1 |
| `semantic.info.strong` | `surfaces.light.blush` | 4.18:1 | 4.56:1 |
| `semantic.info.strong` | `surfaces.light.sky` | 4.23:1 | 4.61:1 |
| `semantic.info.strong` | `surfaces.light.stone` | 4.13:1 | 4.50:1 |
| `semantic.info.strong` | `brand.primary[200]` | 4.16:1 | 4.53:1 |
| `semantic.success.strong` | `surfaces.light.sage` | 4.16:1 | 4.64:1 |
| `semantic.success.strong` | `surfaces.light.cream` | 4.44:1 | 4.95:1 |
| `semantic.success.strong` | `surfaces.light.blush` | 4.09:1 | 4.56:1 |
| `semantic.success.strong` | `surfaces.light.sky` | 4.14:1 | 4.61:1 |
| `semantic.success.strong` | `surfaces.light.stone` | 4.04:1 | 4.50:1 |
| `semantic.success.strong` | `brand.primary[200]` | 4.07:1 | 4.53:1 |
| `semantic.success.strong` | `semantic.error.soft` | 4.43:1 | 4.93:1 |
| `semantic.warning.strong` | `surfaces.light.sage` | 4.15:1 | 4.65:1 |
| `semantic.warning.strong` | `surfaces.light.cream` | 4.43:1 | 4.96:1 |
| `semantic.warning.strong` | `surfaces.light.blush` | 4.08:1 | 4.57:1 |
| `semantic.warning.strong` | `surfaces.light.sky` | 4.12:1 | 4.62:1 |
| `semantic.warning.strong` | `surfaces.light.stone` | 4.03:1 | 4.51:1 |
| `semantic.warning.strong` | `brand.primary[200]` | 4.06:1 | 4.54:1 |
| `semantic.warning.strong` | `semantic.error.soft` | 4.41:1 | 4.94:1 |

Borders on inputs and ghost buttons already passed and are unchanged:
`border.control` 3.77:1 at its lowest (on `surfaces.light.stone`), 4.39:1
on the input fill; `border.strong` 4.62:1 at its lowest. The full table of
all 153 pairs prints with
`node --import ./scripts/ts-loader-register.mjs scripts/check-contrast.mjs --markdown`.

**How it was checked.** `npm run check:contrast`: token matrix 0 below
minimum, 95 page pairs 0 below minimum. Built page: `--color-text-muted` is
#656565 and no #6E6E6E is left in the HTML. After the form loads in the
browser, its helper text renders `rgb(101, 101, 101)` (#656565) and its error
text `rgb(161, 75, 75)` (#A14B4B). `npm run check:sync` still passes: the
copied design system files are unchanged.

### Testimonials

**Decision.** The reviews closest to what a local business buys come first,
each with one plain line saying what the project was.

**Why.** A bakery owner looking for a logo or a website trusts reviews of
logos and websites most. A row of skill tags per review was noise, and
"Former client" with "Logo design" says enough.

**What changed.**
- Heading: "What past clients say." The sub line is removed (see the
  Freelancer.com entry).
- Order: Former client (logo, now the featured card), Jeffrey (logo and
  flyer), Brennan (website mockup), Ola (website graphics), then David,
  Tamilchelvan, Stephen, Marcus. `src/data/testimonials.ts`.
- The `skills` tags are removed from the data and the cards. Each card shows
  the name and one `projectType` line.
- Stars: the five icons are `aria-hidden` and visually hidden text reads "5
  out of 5 stars" (it was `role="img"` with an `aria-label`).
- Quotes are unchanged, word for word.

**How it was checked.** Screenshot at 1440px: featured logo review first,
one line per card. Built HTML has "5 out of 5 stars" as text in each card.

### Motion

**Partly superseded** by the third round of 2026-11-07: Motion (motion.dev)
now runs the interactive states, and the CSS rules below stay as the
fallback before it loads. The step and service icon reveals are replaced by
Motion reveals of the whole cards.

**Decision.** Motion answers what the visitor does first. A little
decoration follows, and none of it ever gets in the way of reading or
tapping.

**Why.** Feedback on taps and opens makes the page feel responsive. Long
or constant motion distracts, costs battery and can make some people feel
unwell. A headline or button that fades in late reads as a slow page.

**What changed** (`src/styles/site.ts`, `src/components/RadioCards.tsx`,
the reveal script in `src/pages/index.astro`):
- Removed: the 26s gradient drift, the endless float on the hero art, the
  hero parallax, the scroll linked fade up on every section and the scroll
  linked line fill. The gradient is now static.
- Interactive states:
  - Buttons lift slightly on hover and press in on tap (the design system's
    own pressed scale).
  - Work cards rise 4px on hover and press in on tap.
  - FAQ: the chevron turns, and the answer fades in on open and fades out on
    close (fade in only where `::details-content` is not supported).
  - Radio cards: the check pops in and the card presses in.
  - Form: the sent, ready and failed panels fade and rise in.
  - Sticky bar: slides away and back.
- Decoration:
  - The hero picture fades and rises once on load. It starts at
    `effects.opacity.subtle`, not 0, so it still counts for LCP.
  - The four steps rise into place 100ms apart the first time they come on
    screen, and the connector line draws across with them.
  - Service icons rise once when their card comes on screen.
- Every effect uses `transform` and `opacity` only, with
  `motion.duration` tokens: 160, 200 or 350ms. Nothing loops, nothing
  flashes, and nothing is tied to the scroll position. The headline and
  buttons never animate.
- Reduced motion: none of it runs and every state change is instant.

**How it was checked.** Headless Chrome at 1440px, recording every animation
and transition that started during load, a full scroll and an FAQ open and
close:
- No preference: only transform and opacity transitions on the steps, the
  icon slots and the FAQ chevron, plus the one 350ms `rise-in` on the hero
  art. 0 infinite animations. H1 and main button at opacity 1 with no
  transform right after load.
- Reduced motion: nothing started, no animation declared, no transition
  declared on any element.

Not changed: the design system's own Button, Link and field styles still
fade colour, border and shadow over 160ms on hover and focus. Those rules
are in the read only copy. They are short and only follow an action.

### Freelancer.com references removed

**Decision.** The page does not mention Freelancer.com and shows no rating
or review count.

**Why.** Your direction. The reviews speak for themselves, and a platform
name sends visitors off the page.

**What changed.**
- Removed the testimonials sub line ("Reviews from my freelance work on
  Freelancer.com. Rated 5.0 across 16 reviews.") and the profile link.
- Removed the `FREELANCER_PROFILE_URL` variable from `src/pages/index.astro`,
  `src/env.d.ts`, `.env.example` and the README.
- The header comment in `src/data/testimonials.ts` no longer names the
  platform.
- One quote still contains the word: "WOW, The perfect Freelancer, fast,
  ...". It is the client's own wording and quotes are never reworded, so it
  stays. Tell me if you would rather feature a different review or drop that
  one.

**How it was checked.** Built HTML: no "Freelancer.com", "Rated" or "16
reviews". `grep -ri freelancer` over `src/` finds only that quote and the
word "freelancer" in David's quote.

### Performance: Lighthouse and tap timing

Throttled mobile Lighthouse 13.6.0 (simulated slow 4G and 4× CPU), three
runs each, against `npm run build:preview` served by `astro preview`:

| | Performance | LCP | TBT | CLS |
|---|---|---|---|---|
| Before (main at d2bee59) | 100, 100, 100 | 0.8s, 0.8s, 0.8s | 0, 0, 0 ms | 0, 0, 0 |
| After | 100, 100, 100 | 0.8s, 0.8s, 0.8s | 0, 0, 30 ms | 0, 0, 0 |

After: accessibility, best practices and SEO are 100 on every run too.

Lighthouse cannot report INP on a page load, so taps were timed directly:
headless Chrome at 375 × 812, 4× CPU slowdown, the longest Event Timing
duration of each interaction, three runs. Under 200ms is good INP.

| Tap | Before (ms) | After (ms) |
|---|---|---|
| Hero main button | 32 / 32 / 32 | 32 / 24 / 16 |
| FAQ question (open) | 24 / 24 / 32 | under 16 / 24 / 16 |
| Request this plan | 24 / 24 / 40 | 24 / 16 / 24 |
| "What do you need" | not timed (native dropdown) | 24 / 16 / 24 (radio card) |
| Send message, empty form | 48 / 40 / 48 | 48 / 64 / 40 |

Keyboard pass, Tab from the top of the page through the footer:
- 375px: 31 stops, the sticky bar second (after the skip link).
- 1440px: 37 stops.
- Every stop shows a 2px focus ring. With instant scrolling, none was
  hidden under the header or the sticky bar.
- The radio cards are one stop and arrow keys move within them.
- Enter and Space open and close each FAQ item.
- Enter on the sticky bar jumps to the form, and the next Tab is Name.

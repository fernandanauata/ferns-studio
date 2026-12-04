# Studio Ferns

One page for Studio Ferns (named Ferns Studio until 2026-12-03), Fernanda Nauata's freelance web and logo design, for small
businesses across Greater Vancouver and the Fraser Valley. People arrive
from a QR code on a poster, mostly on phones.

Astro with static output, plain CSS on the design system's CSS variables,
React only for the design system atoms. Every section renders to static HTML;
the contact form is the only island that ships JavaScript (`client:visible`).
Page motion uses Motion (motion.dev) through its plain JavaScript API
(`src/scripts/pageMotion.ts`, `src/scripts/motionKit.ts`). It loads once the
browser is idle and only when reduced motion is off; the page reads and works
the same without it.

## Run and build

Needs Node 22.23.4 or later.

```bash
npm install
npm run dev            # http://localhost:4321
npm run build:preview  # build that allows placeholders, for review
npm run preview        # serve dist/
npm run build          # production build: fails while placeholders remain
```

Environment variables (copy `.env.example` to `.env`):

| Variable | What it does |
|---|---|
| `SITE_URL` | Canonical address, such as `https://example.ca`. Turns on the canonical tag, absolute Open Graph URLs, the sitemap and the sitemap line in robots.txt. |
| `PUBLIC_FORM_ENDPOINT` | Where the contact form posts JSON. `/api/contact` is the site's own Worker ([contact-backend](contact-backend/), set up with [contact-form-setup.md](docs/contact-form-setup.md)); it gets `id`, `name`, `email`, `message`, `plan` and the spam check fields. Any other service that accepts a JSON POST and answers 2xx works, with `_subject` instead. Empty: the form shows "Your message is ready" with a copy button and never says it was sent. |
| `PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key for the form's spam check, used only with `/api/contact`. Public. Its secret is the Worker's runtime Secret `TURNSTILE_SECRET_KEY`, never set here. |
| `PUBLIC_BOOKING_URL` | Not used: the page is email only (Fernanda, 2026-11-26); leave it empty. If ever set to a booking page, a full `https` address: the header, hero and phone bar buttons say "Book a free chat" and open it. Empty: they keep "Tell me about your business" and go to the form. The lines after Testimonials and Questions always go to the form. |

Design decisions, open items and how each change was checked: [CHANGELOG.md](CHANGELOG.md).

## Checks

| Command | What it checks |
|---|---|
| `npm run check:tokens` | No hex colour anywhere in `src/` outside `src/design-system/` and `src/data/`. |
| `npm run check:placeholders` | Runs inside `npm run build`. Fails on unfinished copy, sample prices, empty image slots, or incomplete Recent work cards. `ALLOW_PLACEHOLDERS=1` reports without failing (that is what `build:preview` sets). On its own it checks `dist/`; `node scripts/check-placeholders.mjs <folder>` checks another folder. |

`npm run build` (`scripts/build.mjs`) builds into `.dist-tmp/`, runs
`check:placeholders` on it, and only then replaces `dist/`. If the build or
the check fails, it deletes `.dist-tmp/` and any older `dist/` and exits
with an error, so a failed build never leaves a `dist/` that could be
deployed. With `ALLOW_PLACEHOLDERS=1` the check only reports, so the build
still moves to `dist/`.
| `npm run check:contrast` | Two groups. 1: every text and background pair the page uses, with where it is used. These must pass (fails the check). 2: the rest of the token matrix (every text token on every background token of its family, and the input and ghost button borders on every light background), for information only, so later sections avoid the failing ones. Measured with `calculateContrastRatio` from `Tokens.tsx`. Text needs 4.5:1, large text and non text UI 3:1. |
| `npm run check:sync` | The copied design system files still match `SYNC.md` and the source repo. |
| `npm run check:springs` | Runs each spring in `src/scripts/springs.ts` through Motion's spring generator with its duration token. Fails if one takes longer than 400ms to finish, or if the text spring overshoots at all. |
| `npm run typecheck` | `astro check` with Astro's strict TypeScript preset, over the pages, components, data and the copied design system. |
| `npm run check` | All of the above except placeholders. |

Type checking uses `typescript` 6.0.3 and `@astrojs/check` 0.9.12 (dev
dependencies). TypeScript 7 is not supported by `@astrojs/check` yet.
`@types/react` 18.3.31 and `@types/react-dom` 18.3.7 are pinned to match the
React 18.3.1 runtime (the design system's version), so the checker flags any
React 19 only API. Keep the types on the same major version as `react`.

Approved dev dependencies (approved by Fernanda on 2026-11-06): `typescript`,
`@astrojs/check`, `@types/react` and `@types/react-dom`.

## Placeholders

Images: every slot lives in `src/data/images.ts` as
`{ id, src: null, alt, width, height }`. To use the real artwork, put the file
in `public/images/` and set `src`, such as `src: "/images/hero-shop.webp"`.
Nothing else changes: width and height reserve the space, so the page does not
shift. Keep `alt` true to the final image; decorative images keep `alt: ""`.

Which files to make, at what size and format, and where each one goes:
[IMAGES.md](IMAGES.md). `og-image` needs `SITE_URL` for its absolute URL.

Recent work: fill in the title, category, one outcome sentence, what was
needed and the delivered items per project in `src/data/projects.ts`.
Replace the sample images and add descriptive alt text in
`src/data/images.ts`. The preview shows labelled sample text for empty
fields. The production build flags any incomplete project.

The contact reply time still has `TODO(Fernanda)` copy in
`src/data/contact-copy.ts`.

## Where to edit copy

The [copy editing guide](docs/editing-copy.md) maps each page section to
its file and shows how to edit and preview the copy.

## Design system

`src/design-system/` holds files copied unchanged from
`~/Developer/Portfolio-framer`. They are never edited here. The list, source
paths, copy date and hashes are in `src/design-system/SYNC.md`.

Reused: Button (with Spinner and SystemIcon), Link, Text, Eyebrow, Badge,
Surface, FormLabel, HelperText, ErrorText, TextInput, FormField, and
`Tokens.tsx` with the generated `TokenPrimitives.ts`.

Tokens reach the page two ways: `allCSSVars` from `Tokens.tsx` is written to
`:root` at build time (`src/styles/tokenVars.ts`), plus fonts, typography and
semantic spacing, which `allCSSVars` does not include, under the same naming
rule. No values are invented. Breakpoints come from `breakpoints.*` in the
stylesheet module. The page never mounts PageTone, so the tone is sage
everywhere.

Fonts: Inter from `@fontsource/inter` (latin, weights 300, 400, 500, 600),
plus an "Inter Display" `@font-face` on the same files so the token font stack
resolves. `font-display: swap`; 300 and 400 are preloaded.

### Syncing with the design system

1. `npm run check:sync`. It prints `behind` for each file whose source changed.
2. Read the change in the source repo, then copy the file again unchanged at
   the same path under `src/design-system/`. Copy any new file it imports too.
3. Update the date, hash and commit in `SYNC.md`.
4. `npm run check`, `npm run build:preview`, and look at the page.

The source repo is read only from here. Set `DS_SOURCE` if it lives somewhere
other than `~/Developer/Portfolio-framer`.

### Local components (candidates for the design system)

| Component | Why it is local | What it would need in the system |
|---|---|---|
| `src/components/Textarea.tsx` (`Textarea`, `TextareaField`) | FormField handles one line of text only. Textarea is in `docs/deferred-atoms.json`; this page is the consumer its trigger asks for. | Same styling as TextInput, `resize: vertical`, `colorScheme: light`. |
| `src/components/DarkLink.tsx` | Link has no on dark style; its primary[700] text and sage focus ring fail on inverseBrand. | An `isOnDark` prop on Link: text.onDark and outline.focusRingOnDark, like Button. |
| `src/components/ImagePlaceholder.tsx` | Page specific. | Stays local. |
| `src/components/Chip.tsx` | The portfolio Chip lives in a Framer module. This adapter uses its static medium soft pill style. | A shared Chip module that can run in Astro and Framer. |

The contact form sits on a light Surface inside the dark contact section,
because FormLabel (text.secondary), HelperText (text.muted) and the sage focus
ring are built for light surfaces.

## SEO and structured data

Title, description, canonical (from `SITE_URL`), Open Graph and Twitter tags,
`lang="en-CA"`, `robots: index, follow`, theme colour `background.default`,
one `ProfessionalService` JSON-LD block (no prices, no street address, no
reviews or ratings). `robots.txt` is generated at build; `@astrojs/sitemap`
writes `sitemap-index.xml` and `sitemap-0.xml` when `SITE_URL` is set.

Nothing on the page or here promises search rankings.

## Launch checklist

See the [Phase A handoff](docs/handoff.md#phase-a-checklist) for account steps, verification records and Design HQ updates.

### Completed and verified

* [x] A1 audit. A2 search and social metadata, city level structured data, poultry titles and alt text, favicon and footer bird photo are live.
* [x] Hero and footer illustrations, seven real projects with galleries and alt text, final About copy and contact reply wording.
* [x] Cloudflare domain and DNS, Turnstile hostnames, production canonical, HTTPS redirects, robots file and sitemap. The test host serves `noindex`, Search for Agents is off and Git ignores local Worker variables.
* [x] Contact form and spam protection. Production confirmed all three package prefills and the TEST inquiry package ID in column H. Fernanda confirmed the production TEST alert emails arrived.
* [x] Cloudflare Web Analytics is live and the Analytics Engine write binding passed a live probe. A4 account instructions are in the handoff.
* [x] Updated the Design HQ hub card, Landing Page Brief, Release Gates, Master Tasks, Decision Log, build changelog and Project Library entries 04 and 05. [Design HQ update details](docs/handoff.md#design-hq-updates-for-fernanda)

### Implemented, awaiting verification

* [ ] Test iPhone Safari and Android. Check navigation, package buttons, form, FAQ, carousel swipe, project dialogs, gallery thumbnails, screen reader announcements and changing Reduce Motion during an animation.
* [ ] Run mobile Lighthouse against production.
* [ ] Verify the separate Sheet and shared secret if a staging form is set up.

### Requires my action

* [ ] Approve keeping the current Studio Ferns text as the interim wordmark. Approval is also needed for the Workers Builds change and any further push.
* [ ] Verify the Search Console Domain property and import it into Bing Webmaster Tools after verification, subject to the sitemap hold.
* [ ] Confirm eligibility and verify the Google Business Profile for Studio Ferns with the home address hidden.
* [ ] Confirm that `hello@studioferns.ca` receives and can reply to mail. Fernanda is the privacy officer. The [privacy decisions](docs/handoff.md#privacy-page-decisions) record the confirmed retention periods.
* [ ] Approve The Big Win credit wording. Create the Cloudflare Account Analytics Read API token. Confirm Workers test host use and decide when to sync the six design system files.
* [ ] Optionally archive unused Apps Script deployments after checking their IDs and callers. The production deployment is labelled.

### Blocked

* [ ] After the interim wordmark is approved and implemented, confirm `npm run build` passes and verify the text in both locations. Switch Workers Builds from `npm run build:preview` to `npm run build` after approval. The full `npm run check` waits for the design system sync.
* [ ] After the strict production build passes and both wordmarks are verified live, submit `https://studioferns.ca/sitemap-index.xml` to Google, submit it to Bing if missing and request Google indexing for `https://studioferns.ca/`.
* [ ] Set up Bing Places after Google Business Profile verification and once the home address can be kept hidden through publication.
* [ ] Add the privacy page, footer link and form notice after the hello inbox works. Update The Big Win credit once wording is approved. Verify stored Analytics Engine counts once the token is ready.

Astro collects anonymous usage data by default; run `npx astro telemetry disable` to turn it off on this machine.

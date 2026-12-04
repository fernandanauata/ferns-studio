# Handoff

Read this first in every session. It says what the project is, what is
done, what was decided, the rules, and the work left in phases. Design
decisions and their checks live in [CHANGELOG.md](../CHANGELOG.md); this
file points to them instead of repeating them.

## Phase A: launch hardening (started 2026-12-04)

**Status as of December 4, 2026.** A1, A2 and A3 are complete. The A2
and A3 releases are live. A4 records the account steps and launch status.
The strict Workers build deployed the interim wordmark and The Big Win
credits. Both are verified on production. Search Console and Bing
Webmaster Tools ownership are verified. Google received the sitemap
submission and home page indexing request.
The approved package price layout is live and verified. The privacy page,
footer link and form notice are live and verified on production
(2026-12-04), with the birds popover sparkle: [Phase B](#phase-b-privacy-page-and-form-notice).
Left for Fernanda: a Search Console URL inspection for `/privacy`.

### Phase A checklist

#### Completed and verified

* A1 audited the live site, crawl rules, form, content and Git history.
* A2 shipped the approved search and social copy, city level structured data,
  poultry project titles and alt text, ICO favicon and footer bird photo.
  The hero and footer illustrations, seven project galleries, About copy and
  contact reply wording are already in place.
* Cloudflare hosts the production domain and DNS. Both HTTP hostnames redirect
  to bare HTTPS. The production canonical, robots file and sitemap are live.
  The Workers test host serves `noindex`. Search for Agents is off. Local
  Worker variable files are ignored by Git.
* The contact form and Turnstile are live. The production TEST inquiry saved
  the package ID in column H. Fernanda confirmed that the production TEST
  inquiries delivered their alert emails. All three production package links
  prefill the form.
* Cloudflare Web Analytics is live. A production probe verified the Analytics
  Engine write binding. A4 instructions are below. Commit `a49b946` was
  pushed to `main` with Fernanda’s approval.
* Workers Builds deployed `07cb81f` using `npm run build` with zero
  placeholders. Chrome verified both wordmarks and The Big Win card and
  dialog credits on production. [Workers Builds result](https://github.com/fernandanauata/ferns-studio/runs/145371498840)
* Workers Builds deployed the package price update in `5f46bce`. Chrome
  verified regular Body S at 14 px, an 8 px title to price gap and a 16 px
  gap below the price at 375, 768 and 1440 px. Cards and buttons aligned
  within each shared row. No site console errors were observed.
  [Workers Builds result](https://github.com/fernandanauata/ferns-studio/runs/145383921925)
* Fernanda verified the Search Console Domain property through the domain
  name provider, submitted `https://studioferns.ca/sitemap-index.xml`, and
  requested home page indexing. She imported the site into Bing Webmaster
  Tools from Search Console and confirmed it is verified.
* Fernanda tested `hello@studioferns.ca` and confirmed that it routes to
  her Gmail through Cloudflare Email Routing. The privacy page, footer
  link and form notice are unblocked and are the next phase.

#### Implemented, awaiting verification

* Check Google sitemap processing and home page indexing. Check whether
  Bing imported or discovered the sitemap index. Fernanda checks the
  sitemap status on 2026-12-05; search listings are otherwise done for now.
* Search Console URL inspection for `/privacy`: in progress (Fernanda,
  2026-12-04).
* Run a mobile Lighthouse audit on production and finish the real device
  checks on iPhone Safari and Android. Check navigation, package buttons,
  form, FAQ, carousel swipe, project dialogs, gallery thumbnails, screen
  reader announcements and changing Reduce Motion during an animation.
* Verify the Sheet and shared secret isolation if a staging form is set up.

#### Requires my action

* Replace text wordmark with final studio logo. This is future artwork work.
* Submit the sitemap in Bing Webmaster Tools if it is missing. Confirm
  eligibility and verify the Google Business Profile with the address hidden.
  Done for now (Fernanda, 2026-12-04).
* Decided 2026-12-04: keep the Workers test host as it is; it already
  serves `noindex`.
* Decide when to sync the six
  design system files listed in the changelog.
* Create a Cloudflare Account Analytics Read API token for the SQL counts.
  Keep the token private. [Cloudflare token setup](https://developers.cloudflare.com/analytics/analytics-engine/sql-api/), [Reporting query](contact-form-setup.md#a3-analytics-counts)
* The production Apps Script deployment is labelled. Optional cleanup is to
  match its deployment ID and archive any other deployments only after you
  confirm they have no callers.

#### Blocked

* The full `npm run check` still stops at six design system sync differences.
* Bing Places waits for a verified Google Business Profile and confirmation
  that the address can stay hidden through publication.
* Reading Analytics Engine counts waits for the reporting token.

### Interim wordmark release

Production Chrome captures at 375, 768 and 1440 pixels showed the text
“Studio Ferns” in both slots. The header uses the existing heading style
and the footer uses white text on dark green. Both are links to the top
of the page. The shared component now treats the text as intentional.

1. The shared `StudioLogo` component uses the existing text, styles and
   link behavior. Loading the final SVG remains supported, and the
   general placeholder check still runs.
2. The strict `npm run build` passed with the production canonical URL,
   the contact endpoint and a Turnstile test site key. Chrome verified both
   links, their accessible names and focus at 375, 768 and 1440 pixels.
3. Fernanda changed Workers Builds to `npm run build`. The approved push
   of `a819ab7` and `07cb81f` reached `main`. The Cloudflare build log
   shows the strict command and a passing check with zero placeholders.
   [Build log](https://dash.cloudflare.com/37295962b21bc6ab7bd20d5a13505d2b/workers/services/view/ferns-studio/production/builds/aca4cb95-f646-44e0-82be-417c1b2f84fd)
4. Production Chrome verified the wordmarks, exact credits, dialog
   dismissal and focus return at 375, 768 and 1440 pixels. There were
   no uncaught page errors or console errors from Studio Ferns code.
   The Cloudflare Turnstile frame emitted console entries at error level
   with `NaN` and `{}` values at all three widths.

### Privacy page decisions

* Studio Ferns keeps inquiries from people who do not become clients for
  2 years, then deletes them. Apply the policy to the Sheet and inbox copies.
* Client records are kept for 6 years from the end of the tax year they
  relate to.
* Fernanda Nauata is the privacy officer for Studio Ferns. Use
  `hello@studioferns.ca` as the privacy contact. Fernanda tested receipt
  through Cloudflare Email Routing to Gmail.
* The next phase will add the privacy page, footer link and form notice using
  the verified inbox and confirmed retention rules.
* Studio Ferns is a BC business, so BC PIPA applies.
* The form collects name, email, message, the selected plan and the package
  ID. The Sheet also records when it arrived, a submission ID and whether
  the alert email went out (`contact-backend/Code.gs`). The Sheet sits in
  Fernanda's personal Google account and Gmail sends her an alert.
  Cloudflare Turnstile runs on the form. The Worker reads the visitor's IP
  address to rate limit sends and passes it to Turnstile; it does not store
  it (`contact-backend/worker.mjs`).
* Analytics: Cloudflare Web Analytics (no cookies) and Workers Analytics
  Engine counts with no personal data (`contact-backend/analytics.mjs`
  writes the event name, plan, path and source only).
* No marketing emails. No selling or sharing of data. Processors: Google
  (Sheets, Gmail) and Cloudflare (hosting, Turnstile, Email Routing).

### Phase B: privacy page and form notice

**Status: live and verified on production (2026-12-04).**

In the Notion brief this phase is called "Privacy page", because the
brief's own Phase B means legal and business setup.

Planned, built and pushed 2026-12-04 (`29c94b3`, with the sparkle in
`d2967a2`). Fernanda approved the search description. The page copy lives
in [privacy-copy.ts](../src/data/privacy-copy.ts) (the draft file was
deleted); "Last updated" is December 4, 2026, the go live date. Left: a
Search Console URL inspection for `/privacy` (Fernanda's account) and the
lawyer items below. Records: the CHANGELOG entries "Phase B: privacy
page, form notice and hello@studioferns.ca" and "Phase B production
verification".

**Production verification (2026-12-04).**

* Passed: `/privacy` returns 200 with no redirect, with the approved
  title, description, canonical, `og:url`, `index, follow` and "Last
  updated: December 4, 2026". `/privacy/` and `/privacy.html` redirect
  (307) to `/privacy`; HTTP and `www` redirect (301). The sitemap lists
  `/` and `/privacy`. The home page has the form notice under the send
  button and the footer Privacy link. `hello@studioferns.ca` is in the
  contact section, the footer and the JSON-LD; the old address is gone.
  The birds popover opens with the sparkle on both pages (click at 1440,
  tap at 375). No console errors at 1440 or 375.
* Not checked on production: Reduce Motion (checked on the local build
  with headless Chrome), a screen reader and a real phone.
* Note: the browser pane logged info level, report only Content Security
  Policy messages for the site's script files. The site sends no CSP
  header or meta tag (checked with curl), so the policy comes from the
  pane, not the site.
* Open: Search Console URL inspection for `/privacy` (in progress,
  Fernanda).
* Follow up release, verified 2026-12-04 (`f5c44d3`, `20a3043`): the
  Turnstile sentence is on `/privacy` with "Last updated: December 4,
  2026"; the popover sparkle plays the softer entrance (`sparkle-grow` and
  `sparkle-fade`, 350ms delay, 600ms) on both pages and is still with
  reduced motion; the About sparkle is unchanged; no console errors.

**Fernanda's answers (2026-12-04).**

* Switch the site to `hello@studioferns.ca` everywhere. Added to the build
  list in B4.
* 2 step verification is on for the Google account that holds the Sheet.
  The page names it as the safeguard.
* "Last updated" is the date the page goes live.
* The lawyer items stay open (below) and do not block the build.
* The form notice is option B (2026-12-04).
* Reply to access, correction and deletion requests within 30 days.
  Source: BC PIPA section 29 (respond within 30 days), with section 31
  allowing an extension of up to 30 more days. Fernanda supplied the
  source; it is no longer a lawyer question.

#### B1. Privacy page outline (`/privacy`)

Aim for about 500 words, a two minute read. One H1, short H2 sections,
short paragraphs, no tables.

1. **Privacy at Studio Ferns** (H1), then "Last updated" with the date.
   Opening: "I'm Fernanda Nauata. I run Studio Ferns in Vancouver, BC, and
   I'm the person responsible for your privacy here. This page explains
   what I collect, why, where it's kept and how you can reach me about it."
2. **What I collect.** Through the contact form: your name, email, message,
   and the plan or package you picked, if any. I also note when it arrived.
   If you email me, I get whatever you include. To keep out spam, Cloudflare
   Turnstile checks your browser, and your IP address is used briefly to
   limit repeated sends. I don't keep it.
3. **Why I collect it.** To reply to you and talk about your project. If
   you become a client, to do the work and keep business and tax records.
   That's it. I don't send marketing emails, and I never sell or share your
   details.
4. **Your consent.** Sending the form means you agree to this use. You can
   withdraw that at any time by emailing me (see the limits under "How
   long I keep it").
5. **Where it's stored.** Form messages go to a Google Sheet in my Google
   account, and I get an email alert in Gmail. The site runs on Cloudflare,
   which also handles the spam check and forwards email sent to
   hello@studioferns.ca. Google and Cloudflare may store or process your
   details outside Canada, including in the United States, where different
   laws apply. Link each company's privacy policy.
6. **Site analytics.** Cloudflare Web Analytics counts visits without
   cookies. I also count how often the form is sent and which plan was
   picked, with no names or contact details.
7. **How long I keep it.** If we don't work together, I delete your message
   and details from the Sheet and my inbox after 2 years. If you become a
   client, I keep your records for 6 years from the end of the tax year
   they relate to.
8. **Seeing, correcting or deleting your details.** Email me and I'll tell
   you what I hold, fix anything that's wrong, or delete it, except records
   I must keep by law. I reply within 30 days (BC PIPA section 29).
9. **Questions or concerns.** Email hello@studioferns.ca. If I can't
   resolve it, you can contact the Office of the Information and Privacy
   Commissioner for British Columbia (link to oipc.bc.ca).
10. **Changes to this page.** I'll update the date at the top when
    something changes.

**For a lawyer to check, not to guess (open, does not block the build):**

* Whether implied consent from sending the form is enough under PIPA, or a
  checkbox is needed. The plan assumes a notice and no checkbox.
* Whether federal PIPEDA also applies because details cross borders to
  Google and Cloudflare, and whether the cross border wording is enough.
* Any fee for access requests, and what to say if a client asks for
  deletion during the 6 year period. (The 30 day reply is settled by
  PIPA section 29; see the answers above.)
* Whether the 6 year rule covers all client records or only financial
  ones, and whether contracts need a different period.
* Whether the page needs to name breach handling or safeguards, and how.
* Done 2026-12-04, fact check of the Turnstile and Web Analytics
  sentences against Cloudflare's documentation: both are accurate (see the
  CHANGELOG entry "Cloudflare fact check of the privacy page"). Fernanda
  approved adding "To do this, Cloudflare looks at technical details from
  your browser, such as your IP address." and took the Turnstile question
  off this list (2026-12-04).

**Confirmed by Fernanda (2026-12-04):** 2 step verification is on; the
site switches to `hello@studioferns.ca`; "Last updated" is the go live date.

#### B2. Form notice

One line under the send button, inside `.form-submit` in
`src/components/ContactForm.tsx`, shown in the editable state only (not
the sent or ready panels). **Chosen: option B** (2026-12-04).

* **Option A.** "I only use your details to reply to you.
  <link>How I handle your details</link>"
* **Option B.** "<link>Read my privacy page</link> to see how I store and
  delete your details."

The email field helper already says "I only use it to reply to you.", so
option A repeats it and option B does not. Copy lives in `form.privacyNotice` in
`src/data/contact-copy.ts`.

Use the `HelperText` atom style for size and colour and the design system
`Link` atom (the form sits on a light `Surface`, so not `DarkLink`). The
link opens in the same tab; the form already saves the package choice, so
a visitor can come back. Check the notice colour on the surface passes
`check:contrast`; add the pair to the script if it is new.

#### B3. Footer, sitemap and head

* **Footer.** Add a "Privacy" `DarkLink` to `site-footer__row` in
  `SiteFooter` (`src/components/sections/Sections.tsx`), with the label in
  `footer.privacy` in `src/data/site-copy.ts`. It shows on both pages.
* **Title.** "Privacy | Studio Ferns".
* **Description.** "How Studio Ferns collects, uses and stores the details
  you send through the contact form, and how to see, correct or delete
  them." (Fernanda to approve.)
* **Canonical.** `https://studioferns.ca/privacy`, built from `Astro.site`
  like the home page. Set `build.format: "file"` and `trailingSlash:
  "never"` in `astro.config.mjs` so the build writes `dist/privacy.html`,
  Cloudflare serves `/privacy` with no redirect, and the canonical and
  sitemap URL match. Confirm the home page canonical stays `/`.
* **Sitemap.** `@astrojs/sitemap` already lists every page when
  `SITE_URL` is set, so `/privacy` is added with no config. `robots.txt`
  needs no change. Keep `index, follow`.
* **Open Graph.** Reuse the site image; `og:title` and `og:url` for this
  page. No JSON-LD on this page.

#### B4. Files, reuse and checks

**Files to touch.**

* New `src/layouts/BaseLayout.astro`: the shared `<head>` moved out of
  `src/pages/index.astro` (fonts, token CSS and `siteCSS`, favicon, theme
  colour, robots, canonical and Open Graph from props). The home page then
  uses it with no change to its output; diff `dist/index.html` before and
  after.
* New `src/pages/privacy.astro`: the layout, a simple header, the page
  content and `SiteFooter`, plus the footer year script.
* New `src/data/privacy-copy.ts`: all page copy, like the other copy files.
* New `PrivacyPage` (or `PrivacyContent`) component in `Sections.tsx`,
  using the `Text` atom for H1, H2 and body roles.
* `src/components/sections/Sections.tsx`: give `StudioLogo` an `href`
  prop (default `#top`, `/` on the privacy page); footer link.
* `src/components/ContactForm.tsx` and `src/data/contact-copy.ts`: notice.
* `src/data/site-copy.ts`: footer label, privacy title and description.
* `src/styles/site.ts`: a small `.privacy` block (reading width and
  spacing) using existing tokens only.
* `astro.config.mjs`: build format and trailing slash.
* `src/data/site-copy.ts`: change `site.email` to `hello@studioferns.ca`.
  That one value updates the contact intro, footer, form failure, ready
  and copied messages, the mailto fallback and the JSON-LD email
  (`git grep` found no other copies in `src`). Confirm in `dist` that the
  old address no longer appears.
* Done: deleted `docs/privacy-copy-draft.md` once its text was in
  `src/data/privacy-copy.ts`.
* `CHANGELOG.md`, this file, `docs/editing-copy.md` (where the privacy
  copy lives).

**Reuse.** `Text`, `Link`, `HelperText`, `Surface` atoms; `DarkLink`;
`SiteFooter`; `StudioLogo`; `.container` and `.section`; spacing, type and
colour tokens. The privacy header shows only the logo (linking home) and a
"Back to Studio Ferns" link, not the landing nav, whose `#` links would
not work on another page, and no sticky bar.

**Checks.**

1. `npm run typecheck`, `check:tokens`, `check:contrast`, `check:springs`
   and `check:placeholders` (`check:sync` is still blocked by the six
   design system files).
2. Strict build with `SITE_URL=https://studioferns.ca`. Confirm
   `dist/privacy.html` exists, its title, description, canonical and
   robots tags, the sitemap entry, and that `dist/index.html` is unchanged
   apart from the footer link and form notice.
3. Search the new copy for every dash character (hyphen, en and em dash).
   Search `dist` for `contact@fernandanauata.com`; expect none. Open the
   Google, Cloudflare and OIPC links and confirm they resolve.
4. Browser pane at 375, 768 and 1440 px: footer link on both pages, form
   notice under the button, keyboard focus and visible focus rings,
   accessible link names, no console errors.
5. Done 2026-12-04 apart from the Search Console URL inspection request:
   production checks that `/privacy` returns 200 with no redirect, the
   canonical and the sitemap entry. Results under "Production
   verification" above.

### The Big Win approved credits

Fernanda confirmed that branding refers to The Big Win campaign identity.
Her role covered art direction, English copywriting, WordPress implementation,
marketing visuals, social media images and campaign identity. Someone else
handled localization. The agency was In Suits Marketing.

**Card.** Campaign identity and WordPress implementation for In Suits Marketing.

**Dialog.** For In Suits Marketing, I created The Big Win campaign identity,
led art direction, wrote the English copy, built the giveaway page in WordPress,
and created marketing visuals and social media images. Localization was handled
separately.

Both approved credits are verified on production.

### A4 Google Search Console

**December 4, 2026 status.** Fernanda verified ownership through the domain
name provider, submitted `https://studioferns.ca/sitemap-index.xml`, and
requested indexing for `https://studioferns.ca/`. Sitemap processing and
the indexed status still need confirmation. The setup steps follow for reference.

1. Sign in to [Search Console](https://search.google.com/search-console) with
   the Google account you will use to manage the site. In the property
   selector choose **Add property**, select **Domain**, enter `studioferns.ca`
   and select **Continue**. [Google ownership guide](https://support.google.com/webmasters/answer/9008080)
2. If the verification dialog offers Cloudflare, choose it and select
   **Start verification**. Sign in to Cloudflare and authorize the DNS
   change shown. This is simpler because the wizard adds the record for you.
   The options shown for your domain determine whether you can use this path.
   [Google automatic verification](https://support.google.com/webmasters/answer/9008080)
3. For manual verification, choose **Any DNS provider** if there is a
   provider menu, select **TXT** and copy the entire value Google gives you.
   In Cloudflare select `studioferns.ca`, then **DNS → Records → Add record**.
   Set **Type** to `TXT`, **Name** to `@`, **Content** to the copied value and
   **TTL** to **Auto**. Save it as a new record. Return to Search Console and
   select **Verify**. If Google cannot find it yet, check the root TXT records
   in Google Admin Toolbox and retry after DNS has updated. Keep the record
   after verification.
   [Cloudflare DNS records](https://developers.cloudflare.com/dns/manage-dns-records/how-to/create-dns-records/), [Google TXT troubleshooting](https://support.google.com/webmasters/answer/9008080)
4. Look for the ownership confirmation. Select the `studioferns.ca` Domain
   property and open **Settings → Ownership verification**. Confirm your
   account is shown as a verified owner. [Google ownership settings](https://support.google.com/webmasters/answer/9008080)

**Sitemap and home page indexing steps**

1. In the Domain property open **Sitemaps**. Paste the full URL
   `https://studioferns.ca/sitemap-index.xml` into **Add a new sitemap** and
   select **Submit**. The index already lists `sitemap-0.xml`. Check that
   the submitted index shows **Success**. Open its row for details if Google
   reports a fetch or parsing error. [Google Sitemaps report](https://support.google.com/webmasters/answer/7451001)
2. Enter `https://studioferns.ca/` in **URL Inspection**. Select
   **Test live URL**, check that Google can fetch and index the page, then
   select **Request indexing**. Check the URL later in **URL Inspection**
   for its indexed status. Google decides whether and when it is indexed.
   [Google URL Inspection](https://support.google.com/webmasters/answer/9012289)

### A4 Bing Webmaster Tools

**December 4, 2026 status.** Fernanda imported the site from Search Console
and confirmed that Bing shows it as verified. Check **Sitemaps** next and
submit the sitemap index if it is missing.

1. After Search Console verifies the domain, sign in to
   [Bing Webmaster Tools](https://www.bing.com/webmasters). Choose **Add a
   site** and the option to import from Google Search Console. Sign in with
   the verified Google account, grant access, select the Studio Ferns site
   and choose **Import**. Bing verifies the imported site automatically.
   Check that it appears in the site selector. Bing can import sitemaps during
   setup and on later checks.
   [Microsoft site import guide](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b?action=learn&source=helpdocvnext&type=verificationtrouble)
2. Open **Sitemaps** for Studio Ferns. If Bing imported or discovered the sitemap
   index, check its processing status. If it is missing, select **Submit
   sitemaps**, enter `https://studioferns.ca/sitemap-index.xml` and submit it.
   Check the result in the same report. [Microsoft Sitemaps guide](https://www.bing.com/webmasters/help/sitemaps-3b5cf6ed)

### A4 Google Business Profile

1. Confirm that you visit or serve clients in person at their locations in
   Vancouver. Google requires in person customer contact during stated hours
   and defines a service area business as one that visits or delivers to
   customers without receiving them at its own address. Remote work can be
   part of the business. If you only meet at third party venues, check your
   setup with Google support before creating the profile. Google lists ongoing
   services or meetings at locations you lack authority to represent as
   ineligible. [Google eligibility](https://support.google.com/business/answer/13763036), [Google service area rules](https://support.google.com/business/answer/9157481)
2. Search Google Maps for Studio Ferns. Claim an existing profile if there
   is one. Otherwise use [Add your business](https://business.google.com/add).
   Use **Studio Ferns** as the entire business name, with no location, service
   keywords or tagline. Enter `https://studioferns.ca/` as the website.
   [Google setup guide](https://support.google.com/business/answer/2911778), [Google name rules](https://support.google.com/business/answer/3038177)
3. Choose the option for a business that serves customers at their locations.
   Answer **No** if asked whether customers can visit your business address.
   Enter the real home address only if Google explicitly asks for it privately
   for verification. Never publish it or use a made up address, mailbox or
   virtual office. In **Edit profile → Location → Business location**, turn
   off **Show business address to customers** and save if the control appears.
   Pause setup if the profile would display your home address. Keep the
   address out of public photos, description and directions.
   [Google address controls](https://support.google.com/business/answer/2853879), [Google address rules](https://support.google.com/business/answer/3038177)
4. In **Edit profile → Location → Service area**, add Vancouver and any other
   places where you actually serve clients in person. Google allows up to 20
   cities, postal codes or other supported areas. There is no radius setting.
   Keep the overall area within about 2 hours of driving from your base.
   Use the description to explain the remote option, for example, “Studio
   Ferns designs websites and brands. I meet clients in person in Vancouver
   and also work with clients remotely.” [Google service area rules](https://support.google.com/business/answer/9157481), [Google description rules](https://support.google.com/business/answer/3038177)
5. In **Edit profile → Business category**, choose the most specific primary
   category that describes your main work. Try **Website designer** if it is
   offered in your account and web design is the main service. Use **Graphic
   designer** as an additional category if it is offered and accurately
   represents the branding work. Use only the few categories needed.
   [Google category guide](https://support.google.com/business/answer/7249669)
6. Set regular customer facing hours if you keep them. If you operate only
   by appointment, leave regular hours unset. Use special hours for holiday
   changes if you publish regular hours. [Google hours rules](https://support.google.com/business/answer/3038177), [Google profile settings](https://support.google.com/business/answer/3039617)
7. Select **Get verified** and follow the options Google offers. Google
   chooses the methods and may require more than one. If asked for a video,
   open the profile on your phone and choose **Get verified → Business video**.
   Record and upload one continuous, unedited take of at least 30 seconds.
   Show a nearby street sign or landmark,
   your work setup or materials, and proof you run Studio Ferns, such as a
   business document that shows its name. Cover client details, tax or ID
   numbers and other private information. Keep the video in the private
   verification flow. After Google confirms verification, check the live
   listing in Search and Maps while signed out. Confirm the service area is
   right and the home address does not appear. [Google verification methods](https://support.google.com/business/answer/7107242), [Google video requirements](https://support.google.com/business/answer/14271705)

### A4 Bing Places

1. After Google verifies the profile, search Bing Maps for an existing
   Studio Ferns listing. Microsoft supports **Import from your Google
   Business Profile**, but the import can include the address and move the
   listing into verification and publishing. Import only if you can confirm
   the address will stay hidden before publication. Otherwise claim the
   existing listing or select **Create a new business** to add it manually.
   Set the address to hidden before starting verification, since verification
   can trigger publication. Pause and contact Bing support if you cannot
   confirm the address is hidden. Microsoft may need the real address
   privately for verification. [Microsoft import and sync](https://www.bing.com/forbusiness/help/syncGoogleBusinessProfile), [Microsoft listing setup](https://www.bing.com/forbusiness/help/createYourListing), [Microsoft address privacy](https://www.bing.com/forbusiness/help/frequentlyAskedQuestions)
2. If import meets that condition, sign in to Bing Places, choose **Import
   from your Google Business Profile**, connect the verified Google account
   and follow the prompts. Microsoft detects eligible listings automatically.
   Check for duplicates, complete any verification Bing asks for, and check
   the public Bing Maps listing while signed out. Confirm the website and
   business name are right and the home address does not appear.
   [Microsoft import and sync](https://www.bing.com/forbusiness/help/syncGoogleBusinessProfile)

### Design HQ updates for Fernanda

* **Studio Ferns hub card and Landing Page Brief.** Updated with the
  production URL, A1 through A3 completion, the verified inquiry and
  analytics setup, and the remaining wordmark and privacy work.
* **Release Gates and Master Tasks.** Recorded the domain, package
  attribution, production inquiry save and alert email checks. The interim
  wordmark approval, strict build, indexing and remaining device checks
  are tracked. The Launch Board records the Search Console and privacy dependencies.
* **Decision Log and build changelog.** Recorded the A4 account steps,
  address privacy rule, launch decision, indexing hold, retention periods
  and privacy officer.
* **Project Library entries 04 and 05.** Recorded the short poultry card
  title, full client name and confirmed Big Win credit details. Add the
  approved card and dialog wording when ready.

### A3 production verification (2026-12-04)

* [Workers Builds](https://github.com/fernandanauata/ferns-studio/runs/145346609648)
  deployed `ad87418`. The three live package links prefilled their expected
  labels with IDs `logo-and-brand`, `website` and `website-and-brand`.
* The live browser received the Cloudflare Web Analytics beacon and no
  `agent:*` meta tags. No console errors appeared while using the three
  package links. The contact form was left unsubmitted.
* Bare and www HTTP reached bare HTTPS with path and query preserved.
  The www rule takes two hops for the home page and favicon. One
  `robots.txt` probe briefly ended at HTTPS www during the rollout.
  Rechecks of that same URL, a fresh query and the plain robots URL
  all reached bare HTTPS.
* A production package-click probe returned `204` after the Worker called
  `SITE_ANALYTICS.writeDataPoint()`, verifying the runtime binding.
  This check generated a package-click event without an inquiry. Reading
  the stored dataset requires the account's reporting token.
* Fernanda confirmed that the existing Apps Script web app was still
  running Version 1 when attribution failed. She deployed a new version
  of that same deployment at its unchanged `/exec` URL. Her production
  TEST inquiry then saved the package ID in column H. Fernanda also
  confirmed production TEST alerts arrived.

### Apps Script deployment and future updates

The production Worker calls the exact web app `/exec` URL in its
`CONTACT_SCRIPT_URL` runtime secret. Keep the existing deployment that
processed the production TEST inquiry. Fernanda reported three active
deployment descriptions, “Ferns Studio contac…”, “New script
properties”, and “A3 package attribution”. Fernanda reports that the
production deployment is now labelled. Check the ID before archiving
anything. Cloudflare does not display saved Worker secret values.

Use the original configured URL from private setup records and match its
deployment ID in **Deploy → Manage deployments**. If the URL was not
recorded, check each deployment's Apps Script dashboard metrics around
the TEST inquiry timestamp or match its deployment ID from existing
execution logs if available. Keep the other two active until both are
confirmed to have different IDs from production and no staging or other
callers. Archiving either unused deployment takes its URL out of service.
[Apps Script dashboard](https://developers.google.com/apps-script/guides/dashboard)

For future Apps Script changes:

1. Save the updated [Code.gs](../contact-backend/Code.gs) and verify it
   in a separate test deployment when needed.
2. Choose **Deploy → Manage deployments**, select the existing
   production deployment by ID, and click **Edit**.
3. Under **Version**, choose **New version**, enter a short description,
   and click **Deploy**. Confirm the deployment ID and `/exec` URL match
   the existing production values. The Worker secret stays in place
   when the URL stays the same.
4. Fernanda can send a marked TEST inquiry when production verification
   is approved. Check that the Sheet has one row and column H contains
   the expected package ID.

[Google's deployment guide](https://developers.google.com/apps-script/concepts/deployments)

### A3 release attempt (2026-12-04)

* [Workers Builds check](https://github.com/fernandanauata/ferns-studio/runs/145336976201)
  failed for `363d348` with Cloudflare code `10089` because Analytics
  Engine was disabled on the account. Fernanda enabled it. Local
  Wrangler bundling passed and listed both analytics bindings.
* Fernanda approved direct writes and removal of `AnalyticsDedup`.
  The failed deployment did not provision the namespace, so the creation
  migration was removed without a deletion migration.
* The public home page had no `agent:*` meta tags and included the
  Web Analytics beacon. Browser navigation from HTTP on the bare and
  www hosts ended at bare HTTPS with `/robots.txt?a3=release` preserved.
* All three package links prefilled their expected labels on the
  production version and Chrome reported no console errors in that
  run. The page still used the earlier markup, without
  `data-package-id`. The later successful deployment is recorded above.

### Production verification (2026-12-04)

* Cloudflare Workers Builds deployed the approved GitHub release
  (`11e7fa0`). The live page title and description match the release copy
  below, including both Open Graph and Twitter fields.
* The live JSON-LD is `ProfessionalService` with the name `Studio Ferns`
  and Vancouver, BC, Canada as its location. It has no `areaServed` or “small businesses”
  wording. Production continues to serve `index, follow`.
* Both favicon URLs and all four footer photo derivatives return 200 and
  match the release files. Chrome verified that Escape closes the live
  popover and leaves focus on its button.
* The Workers test host returns `X-Robots-Tag: noindex` on the home
  page, robots file and favicon. The production home has no such header.
* The header and footer show the studio name as text. The build still
  counts both as placeholders. Indexing and sitemap submission remain pending.

### A1 repository and live SEO audit (2026-12-04)

**Stack and hosting.** Astro 7 static output with React, project and copy
data under `src/data/`, static assets in `public/`, and the form backend
in `contact-backend/`. [astro.config.mjs](../astro.config.mjs) enables the
sitemap when `SITE_URL` is set. [wrangler.jsonc](../wrangler.jsonc) configures
one Cloudflare Worker with `dist/` assets, `run_worker_first: true`, two
custom domains, and `workers_dev: true`. Cloudflare Workers Builds deploys
pushes to `main` using `npm run build:preview`, per the existing setup notes.
The repo has no Pages or separate Wrangler configuration. See the
[launch checklist](../README.md#launch-checklist),
[copy guide](editing-copy.md), [scope](scope-v2.md), and
[form setup](contact-form-setup.md).

| Check | Verified result and source |
|---|---|
| Title and descriptions | The live title and all three descriptions match the prompt. Open Graph and Twitter use the same source values. [site-copy.ts](../src/data/site-copy.ts), [index.astro](../src/pages/index.astro) |
| Canonical and social | The canonical and `og:url` point to `https://studioferns.ca/`. Open Graph includes locale, type and site name. Twitter uses `summary_large_image`. Both point to `/images/og-image.jpg` (200, 1200 × 630), with Open Graph alt. [images.ts](../src/data/images.ts), [index.astro](../src/pages/index.astro) |
| Icons | Linked `/favicon-32.png` returns 200. `/favicon.ico` returns 404. |
| Structured data | One `ProfessionalService` JSON-LD block is present in the live HTML and built output. [index.astro](../src/pages/index.astro) |
| Crawl rules | Production serves `index, follow` with no `X-Robots-Tag` on the home response. `robots.txt` allows crawling and points to `sitemap-index.xml`. The index lists `sitemap-0.xml`, which lists the canonical home page. `/sitemap.xml` returns 404. [robots.txt.ts](../src/pages/robots.txt.ts) |
| Workers test host | `ferns-studio.ferns-studio.workers.dev` returns 200 with the production canonical, `index, follow`, and no `X-Robots-Tag`. Current headers allow indexing. |
| Redirects | HTTPS www returns 301 to the bare HTTPS host, preserving path and query. HTTP www returns 301 to the bare HTTP host. Bare HTTP returns 200. |
| Analytics | No Web Analytics, Zaraz or GA tag was observed in the live or built home HTML. The Turnstile script is for the contact form. |
| Privacy | `/privacy` returns 404. The form collects name, email and message, plus the selected package when present. The Sheet lives in Fernanda's personal Google account. The alert email contains the inquiry, and the Worker uses the request IP for rate limiting and Turnstile. |

**Search for Agents.** The four `agent:*` tags appear on the production
host and are absent from the repo, rebuilt HTML and Workers test host.
This is consistent with Cloudflare injecting them at the zone. The tags
advertise an endpoint for searching indexed site content and retrieving
matching pages in Markdown. Cloudflare documents the beta's usage limits
and pricing. Fernanda confirmed she did not turn it on. The public tags
give no indication of who enabled the setting. The endpoint was left
untouched. [Cloudflare Search for Agents](https://developers.cloudflare.com/ai-search/how-to/search-for-agents/)

**Form.** [ContactForm.tsx](../src/components/ContactForm.tsx) posts JSON
to `PUBLIC_FORM_ENDPOINT` (`/api/contact` in production). The browser
shows sent on a successful HTTP response, and shows failed on a failed
response, Turnstile token failure or fetch error. The
[Worker](../contact-backend/worker.mjs) validates origin, rate, fields and
Turnstile, and returns 200 after [Apps Script](../contact-backend/Code.gs)
reports `saved: true`. Apps Script appends to the Sheet specified by
`CONTACT_SHEET_ID`, deduplicates retries by submission ID under a lock,
and records email delivery status separately. Today the Plan column gets
the display label. Fernanda reports the live form works. A1 traced the
code without submitting an inquiry.

**Safe form verification.** Git ignores `.dev.vars` and its environment
variants. Use mocked upstream responses for local
behavior checks. For a full staging test, use a separate private Sheet and
Apps Script deployment, separate shared secret, designated test inbox,
and Turnstile test keys. Use `PUBLIC_FORM_ENDPOINT=/api/contact` and a
test `PUBLIC_TURNSTILE_SITE_KEY` at build time. Use staging
`CONTACT_SCRIPT_URL`, `CONTACT_SHARED_SECRET`, and
`TURNSTILE_SECRET_KEY` in the ignored local Worker file.
[Turnstile testing](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)

**Credential scan.** A filename and pattern scan of patches across all 151
locally reachable commits found no matching committed credential values,
Apps Script deployment URLs, or Sheet IDs. `.env.example` is the only
environment file found in tracked history. GitHub advertised one branch,
`main`, whose tip is included in the scan. The scan covers known patterns
and reachable history. The existing commit author email decision is
recorded in the changelog.

**Commands and local results.** Use `npm run dev` (port 4321),
`npm run build`, `npm run build:preview`, `npm run preview`,
`npm run typecheck`, `npm run check`, and the individual
`check:tokens`, `check:contrast`, `check:sync`, `check:springs`, and
`check:placeholders` scripts. The repo has no lint or test runner script.
Local Worker development uses `npx wrangler dev`. Type, token, contrast,
spring and preview build checks passed. `check` stopped at the existing
six file design system sync gap. The current placeholder check flags the
two studio logo slots. The preview build used the canonical `SITE_URL`.

### Content source of truth

| Item | Evidence |
|---|---|
| The Big Win | The existing A1 record cites Notion Project Library entry 05 and the original `ISM-Poster-FVSP-BigWin.jpg`. The local campaign artwork and [projects.ts](../src/data/projects.ts) corroborate a Lunar New Year giveaway and campaign landing page. The FVSP project entry describes a separate Chinese language website and brand adaptation. Fernanda confirmed the campaign scope and her role. The approved credits are live. |
| Fraser Valley Specialty Poultry | The cover logo gives the full name, as do Notion Project Library entry 04 (recorded in the earlier audit), the source artwork folder, the project body in both entries, the cover alt in [images.ts](../src/data/images.ts), and the website overview alt in [gallery.ts](../src/data/gallery.ts). The wrap alt uses `FVSP.ca`. The banner and Valentine's Day alts use “Fraser Valley logo”. The shorter “Fraser Valley Poultry” is the single source title in [projects.ts](../src/data/projects.ts), used for both the card and dialog heading in [Sections.tsx](../src/components/sections/Sections.tsx). Historical notes also repeat the old card title. |
| Project image accessibility | Card images have empty alt because the title button names the project. Dialog gallery images have descriptive alt, and thumbnail buttons carry accessible labels. [Sections.tsx](../src/components/sections/Sections.tsx), [gallery.ts](../src/data/gallery.ts) |

### A2, A3 and A4 plan

**A2. Content and icons (live December 4, 2026)**

* [projects.ts](../src/data/projects.ts) and [Sections.tsx](../src/components/sections/Sections.tsx):
  card “Fraser Valley Poultry” becomes “FV Specialty Poultry”. The dialog
  heading “Fraser Valley Poultry” becomes “Fraser Valley Specialty Poultry”.
  Keep the 22 character limit on the card title. In
  [gallery.ts](../src/data/gallery.ts), “the Fraser Valley logo” becomes
  “the Fraser Valley Specialty Poultry logo” in the banner and Valentine
  image descriptions.
* [site-copy.ts](../src/data/site-copy.ts): set the approved title and
  description below. [index.astro](../src/pages/index.astro) shares
  those values with the social tags.
* `public/favicon.ico` uses the existing PNG artwork. The production
  response returns 200 and matches the release file.
* Preview build, typecheck, token, contrast and spring checks passed.
  Chrome at 375px and 1440px verified the head tags, single line card
  title, dialog heading, gallery alt and the 32px ICO decode.
* The release preview verifies the revised title and social tags. The
  JSON-LD uses the studio name and Vancouver address and omits
  `areaServed`. At 768px the experience label and poultry card title each
  fit on one line. The footer reads “two little birds.” with the period
  attached.
* The footer photo replaces `jonny-jiraiya`. Regenerate its 256 and 512
  pixel WebP and AVIF assets with `node scripts/landing-photo.mjs`.
  The source PNG stays under `image-sources/`. Chrome verified hover,
  focus, tap and dismissal at 375, 768 and 1440 pixels. The reveal is
  instant and the existing alt names the birds.
* The release check confirmed Escape closes the footer popover and focus
  is on its button after focus, Enter or a mouse click opened it.

**Hosting and indexing**

* [worker.mjs](../contact-backend/worker.mjs) sets
  `X-Robots-Tag: noindex` on the exact Workers test hostname only. Local
  checks passed for static responses, contact errors and the www redirect.
  Both live hosts were checked. Crawlers can still read the header.
  [Google indexing guidance](https://developers.google.com/search/docs/crawling-indexing/block-indexing)
* Fernanda enabled Always Use HTTPS and disabled Search for Agents on
  2026-12-04. Both HTTP entry points reached bare HTTPS with the path and
  query intact. The live home page had no `agent:*` meta tags.
  [Always Use HTTPS](https://developers.cloudflare.com/ssl/edge-certificates/additional-options/always-use-https/)
* [.gitignore](../.gitignore) ignores `.dev.vars` and its environment
  variants. Document staging credentials in [form setup](contact-form-setup.md)
  when staging is configured.
* Fernanda verified Search Console and Bing Webmaster Tools, submitted the
  Google sitemap index, and requested home page indexing. The Business
  Profile item remains in the launch checklist.

**Session A3. Package attribution and analytics (D4)**

* Fernanda enabled Web Analytics with automatic injection on 2026-12-04.
  The production page included the Cloudflare beacon.
  [Cloudflare Web Analytics setup](https://developers.cloudflare.com/web-analytics/get-started/)
* The package cards prefill the form with a stable ID while the form
  displays the readable label. The Worker validates the ID and forwards
  it with the inquiry. Fernanda completed the H1 and
  [Code.gs](../contact-backend/Code.gs) steps before the push.
  The [setup guide](contact-form-setup.md#a3-package-attribution) records
  the migration.
* [wrangler.jsonc](../wrangler.jsonc) declares `SITE_ANALYTICS` for
  `ferns_studio_events`. The Worker writes `form_submit_error` for each
  rejected contact POST and `package_inquiry_click` for each accepted
  same-origin beacon. Only package ID, page path, CTA placement and form
  ID accompany the event name. Browser guards suppress rapid double
  clicks and concurrent form sends. Requests that reach the Worker
  again count again. The Sheet's Submission ID check still keeps one
  success row per inquiry, including saves with failed email alerts.
* The reporting shell uses `CLOUDFLARE_ACCOUNT_ID` and
  `CLOUDFLARE_API_TOKEN` with Account Analytics Read. The Worker needs no
  reporting token. See the [SQL query](contact-form-setup.md#a3-analytics-counts).
  Local Worker testing uses Turnstile test keys and a mocked Apps Script
  endpoint. Keep the production form out of analytics testing.

**Privacy and indexing next steps**

* Check sitemap processing and home page indexing in Search Console.
  Check the Bing sitemap and submit the index if missing.
* Privacy is unblocked and is the next phase. Follow the confirmed
  [privacy decisions](#privacy-page-decisions) and add
  `src/pages/privacy.astro`, a footer link in
  [Sections.tsx](../src/components/sections/Sections.tsx), and a short
  notice in [contact-copy.ts](../src/data/contact-copy.ts) and
  [ContactForm.tsx](../src/components/ContactForm.tsx), using existing
  components and tokens.

### Open decisions for Fernanda (A1)

| Decision | Direction |
|---|---|
| D1 Search for Agents | Fernanda switched it off. The production page has no agent tags. |
| D2 Workers test host | Fernanda will confirm whether she uses it for device testing. The host is live with its `noindex` header. |
| D3 Poultry title | Card “FV Specialty Poultry”. Full name in the dialog and descriptive alt. |
| D4 Analytics | Complete. Web Analytics and direct Worker event writes are live. Fernanda verified Sheet package attribution with a production TEST inquiry. See the [comparison](../CHANGELOG.md#analytics-comparison). |
| D5 Metadata | Fernanda approved the title and description below on 2026-12-04. |
| D6 Privacy | Retention, the privacy officer and receipt at `hello@studioferns.ca` are confirmed. Privacy is next. |
| D7 Favicon | The ICO made from the existing artwork is live. |
| The Big Win credit | Fernanda approved both credits. The wording is verified on production. |

**Title before:** “Web & Logo Designer in Vancouver | Studio Ferns”

**A2 title before the release review:** “Web Design and Branding in Vancouver | Studio Ferns”

**Release title:** “Studio Ferns | Websites and Brands in Vancouver”

**Description before:** “Websites, branding and print for small businesses
across Greater Vancouver and the Fraser Valley. Based in Vancouver, BC.”

**Approved description:** “Studio Ferns is a Vancouver design studio for
websites and brands. You'll work with me from the first call to launch.”

Pushing to GitHub triggers Cloudflare deployment. Obtain explicit approval
before push, deployment or account changes. Exception: docs only commits
are pushed at the end of each session without asking (section 4, Rules).

## Read this first: Scope v2 approved (2026-11-09)

Fernanda approved [Scope v2](scope-v2.md) on 2026-11-09. The V1 to V6
implementation is in. V5 still needs final project content, and V4 has
motion checks left. V6's final hero evergreen and footer mountains are
installed. See the [phase table](#phases-v1-to-v6-approved-one-session-each)
for each phase's status.

## Current next steps

**State of the repo (checked 2026-11-26)**

- Everything is committed on `main`; the working tree is clean. The last
  change to the page itself is the 2026-11-26 commit "Recent work:
  project dialogs show every image in a thumbnail gallery" (three commits
  that day: cards open their dialog at once, carousel option A, gallery).
- The GitHub repository is `fernandanauata/ferns-studio`. GitHub reports it
  is public as of 2026-12-03.
- `npm run check` stops at `check:sync`: on 2026-11-26 it reported
  `Components/Atoms/TextInput.tsx`, `DesignSystem/TokenPrimitives.ts` and
  `DesignSystem/Tokens.tsx` in `src/design-system` behind Portfolio-framer
  (earlier also `Button.tsx`). This is known and
  waits on Fernanda's decision to recopy them (see
  [SYNC.md](../src/design-system/SYNC.md)); do not edit those files here.
  Until then run the other four on their own: `npm run typecheck`,
  `check:tokens`, `check:contrast` and `check:springs`. All four pass.
- Current placeholder status is in the [Phase A checklist](#phase-a-checklist).
- Preview: `npm run dev`, port 4321.

**Cloudflare Workers deploy (2026-12-01; own domain 2026-12-03)**

- Public address [studioferns.ca](https://studioferns.ca), bought on
  2026-12-03 with Cloudflare's nameservers. `wrangler.jsonc` attaches it
  and `www.studioferns.ca` as custom domains; the Worker sends `www` to
  the bare domain with a 301. Every request runs the Worker first
  (`run_worker_first: true`) so that redirect can happen.
- Test URL [ferns-studio.ferns-studio.workers.dev](https://ferns-studio.ferns-studio.workers.dev), still on.
  Pushes to `main` deploy automatically.
* Workers Builds uses `npm run build`. The [wordmark release](#interim-wordmark-release)
  records the first verified strict production build.
- Deploy command `npx wrangler deploy` (reads [wrangler.jsonc](../wrangler.jsonc)).
- Build variables `PUBLIC_FORM_ENDPOINT` (`/api/contact`) and
  `PUBLIC_TURNSTILE_SITE_KEY`. The runtime Secrets `CONTACT_SCRIPT_URL`,
  `CONTACT_SHARED_SECRET` and `TURNSTILE_SECRET_KEY` sit under the
  Worker's main Settings → Runtime variables and secrets, never under
  Builds (fixed 2026-12-03). See [contact-form-setup.md](contact-form-setup.md).
- Spam protection (2026-12-03): Turnstile (managed) checked by the Worker,
  plus the honeypot field and a 3 second minimum checked there too, and a
  cap of 20 inquiries a day in Apps Script.
- The test URL serves `X-Robots-Tag: noindex` as of 2026-12-04.

**Next work session**

Follow the [Phase A checklist](#phase-a-checklist) for the interim wordmark,
account setup and remaining release checks.

**Before launch**

The [contact form backend](#contact-form-backend-plan) is live at
studioferns.ca. Fernanda confirmed that an inquiry saves a Sheet row and
sends an email. Use a separate Sheet and shared secret for staging.
The form privacy notice waits on D6.
Follow the [launch checklist](../README.md#launch-checklist) for the
remaining form and device checks, Lighthouse and account setup.

**Earlier plan carryovers**

Fill in the 5 hour and weekly usage meters for phases 1 and 2 and
phase 3 sessions 1 to 4 in [section 5](#5-phases). The Figma phase 8
services-row frame can be made after the Figma file moves out of Drafts.
Add its link to [section 1](#1-identifiers) when ready.

**Decisions of 2026-11-26 (Fernanda)**

- **Booking: email only.** Fernanda sets up calls with clients herself.
  There is no booking link and none is owed; the launch item is dropped.
  `PUBLIC_BOOKING_URL` stays in the code, unset, so the buttons keep "Tell
  me about your business" and go to the form. Supersedes Q1.
- **Recent work: seven real projects in a carousel**, replacing the three
  card grid. Order: LED Light Therapy, FourBurgers & FourCafé, GreenScene
  Agritek, The Big Win, Cardero Clothing, Fraser Valley Poultry, InThink
  Group (strongest three first, one of each service). One to three
  categories per card (Websites, Branding, Print; main one first;
  2026-11-26). Copy from the Notion Project Library, trimmed to the length guide
  and without hyphens. Covers are 800 × 600 WebP from
  `image-sources/DONE/<project>/Cover.png`. Rights and agency credits for
  Fraser Valley Specialty Poultry and The Big Win (In Suits Marketing)
  are confirmed.
- **Carousel: flat at launch.** Swipe, arrow buttons, arrow keys, "1 of 7",
  no autoplay. Option A (chosen 2026-11-26 over looping and contained):
  the track starts one page gutter from the window's left edge and runs to
  the right edge: phones one card at 80% with the next peeking in, tablet
  one and a half, desktop 30rem cards (about 2.75 at 1440). On screens
  wider than the content column the first card starts left of the heading;
  accepted. The controls (previous, counter, next) sit in the heading's
  row on the right from 768px up, above the fold at 1440 x 900, and under
  the cards on phones; in the markup they come before the cards. The track
  ends one gutter after the last card; "next" turns off there and the
  counter reads "7 of 7" (fixed 2026-11-26). Every
  card's button is in the tab order and a click opens its dialog without
  moving the track (2026-11-26; the "tap a side card to bring it to the
  current spot" behaviour is gone). The 3D tilt and scale was estimated at
  60 to 80% more work and is planned after launch.
- **Project dialog gallery (2026-11-26).** Each dialog shows the cover
  and the numbered images from `image-sources/DONE/<project>/` as a large
  4:3 image with "2 of 5" and a title under it, and a row of thumbnail
  buttons (`aria-current` on the shown one, arrow keys move between them,
  instant swap). The list, titles and alt text live in
  [gallery.ts](../src/data/gallery.ts); `node --import
  ./scripts/ts-loader-register.mjs scripts/export-gallery.mjs` writes the
  1200 × 900 WebPs and 320 × 240 thumbnails to `public/images/work/`
  (30 images, 6 to 98 KB). The script sets the image addresses only when a
  dialog opens. Left out: The Big Win 01 and FourBurgers 02 (same files as
  their covers), InThink 01 (the cover logo again), GreenScene 04 (has
  "Lorem ipsum" text in one post); both decided by Fernanda, 2026-11-26.
  Alt text and titles approved by Fernanda (2026-11-26). In the dialog the
  tags sit in the top bar from 768px up and under the title on phones.
- **Hero headline, revised 2026-12-01.** “Websites and brands, well
  designed.” The lead says “You work with me directly, from the first
  call to launch. Based in Vancouver, working with clients anywhere.”
  See [site-copy.ts](../src/data/site-copy.ts).
- **Services:** the card copy combines the current plain wording with the
  Notion V2 deliverables (landing pages, redesigns, guidelines, menus,
  packaging, signs, social posts). Illustrations stay the current size.
- **Pricing:** prices, button wording and structure stay as they are. The
  Notion pricing explorations are not adopted.
- **Reply time:** "I'll reply as soon as I can." No timeframe.
- **Address:** the page will live at fernandanauata.com/design-services. **Superseded 2026-12-03:** Studio Ferns has its own domain, studioferns.ca.
- **Domain renewal:** renewed (Fernanda, 2026-12-04). Cloudflare shows
  the next renewal on 2027-11-03.
- **After launch:** the V2 continuous line neighbourhood footer (full
  width, separate from the portfolio footer), more projects in the
  carousel from the Notion candidates, and the 3D carousel effect.

**What is in the current build**

- Services icons are optimized WebPs. The final hero and footer
  illustrations are in place.
- The header uses an icon-only hamburger below 1280px. From 768px to
  1279px the hamburger sits to the right of the header CTA.
- FAQ cards fill the container. The 12 answers cover costs, ownership,
  timing, revisions, what to provide, updates and service areas. The
  FAQ describes a brief questionnaire before the first conversation.
- The Services intro, location FAQ, page description and structured
  data name Greater Vancouver and the Fraser Valley. Vancouver, BC is
  the business base.
- The product design section uses the design system chip style for
  its six skills.
- Copy lives in section-specific files listed in the
  [copy editing guide](editing-copy.md). The FAQ pulls pricing and
  timelines from the plans.

See the [changelog](../CHANGELOG.md) for the decisions and verification.

**Refinements of 2026-11-13 (Fernanda's request, in three steps).**

- **Recent work: live.** The cards open the project preview dialog on the
  page. Decided: every dialog ends with the button to the form, plus a
  quieter link when the project has a real destination; the backdrop keeps
  the mix of existing tokens (`background.inverse` at
  `effects.opacity.subtle`), no new token. Every project image shows in a
  thumbnail gallery (2026-11-26, see "Project dialog gallery" above).
  Still open: a real
  phone and a screen reader check of the dialog.
- **About: live, after Recent work.** Fernanda approved moving it on
  2026-11-13. A photo on a blush card beside a heading, two sentences and
  "More about me", which opens the shared dialog. On the photo: two small
  tags, "16+ years of design" and "Based in Vancouver, BC", and one
  sparkle in the accent colour, her choice over floating service icons
  and a lavender card with the parrotlet. They arrive once when the photo
  comes on screen and then drift slowly; nothing moves with reduced
  motion. Scroll linked parallax was left out because of the page's
  motion rule. The copy is flagged `draft`, so the production build stops
  on it. The header has no About link: it fits six links on one row.
- **About photo: one file, cropped by width (2026-11-13).**
  `public/images/about-portrait.webp`, 800 × 1000, converted from
  `image-sources/about-portrait.png`. 4:3 below 768px, the whole 4:5
  portrait from 768px, where it sits beside the text. Fernanda compared
  16:9 and 4:3 on small phones and chose 4:3. Fernanda proposed 4:3 for all of 426 to 1023px; from 768px the
  photo column is only 174 to 242px wide, so 4:3 there would be a
  thumbnail and 4:5 was kept. `object-position: 54% 6%` anchors the crop
  on her face. Below 1024px the two tags sit across the card's top and
  bottom edges, on the blush frame; from 1024px they sit on the photo's
  corners. The dialog always shows the whole portrait.
- **Contact form: three required fields.** Name, email, message. The
  service picker and the business name are gone. "Request this plan" adds
  a removable "Asking about" line above the message. The section heading
  stays "Tell me about your business."; the lede is new. Without an
  endpoint the form still shows "Your message is ready" and never claims a
  send.

### Client onboarding: two stages

Progressive disclosure: ask only what each stage needs.

1. **Initial contact (on the page).** Name, email and a short message.
   The aim is to start a conversation and see whether Fernanda can help.
   Do not add fields to this form.
2. **Project discovery (future, not built).** After reading the inquiry,
   Fernanda sends a longer questionnaire to prepare the first
   conversation. Planned topics: business background, project goals,
   desired deliverables, audience and customers, timeline, budget
   expectations, existing brand assets and references. The fields removed
   from the page form (listed under "Fields removed from the contact
   form") belong here. Where it lives (a form tool, a document, a page) is
   undecided and nothing is scheduled.

## Earlier plan and remaining items (2026-11-09)

Phase 3 session 4 ran on 2026-11-09 (row 2 below). Done: plan prices,
"Best for" lines, turnaround and inclusions; the "Placeholder" badges are
off; "Best value" on Website and brand; the line under the plans; prices
stored once (`startingPrice`) and reused in the cost answer; the cost,
deposit, project length and file ownership answers; the optional budget
question in the contact form. Fernanda widened the scope past row 2 on
purpose (badge, line under the plans, one price source, budget field).

The FAQ now explains the supplied revision policy of two rounds per
project phase, with the phases outlined in the quote. The remaining
copy placeholder from row 2 is the **contact reply time**.

The table records the earlier plan and its original ordering. See
[Current next steps](#current-next-steps) for the next session. Estimates
come from section 5.

| # | Work | Estimate | Blocked on Fernanda | Input to prepare |
|---|---|---|---|---|
| 1 | Fill the usage meters for phases 1, 2 and 3 (sessions 1 to 3), section 5 | none (Fernanda's own step) | **Yes: usage meters** | Read the 5 hour and weekly meters |
| 2 | Phase 3 session 4: facts into plain wording. **Done 2026-11-09** except the contact reply time | ~35k (one phase 3 session) | **Yes: reply time** | Choose the reply time to publish |
| 3 | Close phase 2. **Done 2026-11-09 in V2**: icons in, row check passed | Done | No | Nothing |
| 4 | Phase 4: all delivered art is in, alt text approved (2026-11-09); the favicon is the 32px PNG by Fernanda's choice. **The layout shift check is skipped for now and folds into V5 and V6** (Scope v2) | Part of V5 and V6 | No | Nothing |
| 5 | Figma phase 8: services row frame, then add its link to section 1. The row is final since V2 (sage, cream, sky) | Not in the phase table | **Yes: Figma file moved out of Drafts** | Move the Figma file into a team project |
| 6 | **V5 layout is in.** Recent work has three static cards. Before launch, add the real projects and their images | See V5 | Project copy and final artwork before launch | See Q9 and Q11 |
| 7 | Deferred until launch (section 6): form service (**built 2026-12-03**, live on the test site), hosting and staging, launch checklist, real device testing, optional springs move | Not in the phase table | **Yes: Google account, notification inbox, domain and host**. Device testing needs Fernanda's phones | See the contact form backend plan below |

Fernanda kept this order on 2026-11-08. The current next steps above
reflect the work completed since then.

## Scope v2 (2026-11-09): implementation in, launch work open

Fernanda's scope is saved word for word in [scope-v2.md](scope-v2.md). It
adds to this plan. She approved the phases, the page goal and the settled
conflicts below on 2026-11-09. The phase table records progress and the
input list records which questions still need an answer.

### Conflicts with the current plan

"Settled" means Fernanda already decided it in the scope. "Needs you"
means it is in the input list further down.

| # | Area | Current plan or page | Scope v2 | Status |
|---|---|---|---|---|
| C1 | Page goal (section 5) | Get owners to send a message about a website or logo | First: book a free 30 minute consultation. Second: send a simple inquiry | Settled. Proposed new goal below |
| C2 | One call to action (section 3, 2026-11-07) | One wording everywhere, "Tell me about your business", always to the form: header, hero, phone sticky bar, the lines after Testimonials and Questions | Main button "Book a free 30-minute chat" to a booking page; the form becomes the second path | Settled (Q2, Q3): wording stays until the link exists; then header, hero and phone bar become "Book a free chat", the two text lines keep the form |
| C3 | Booking link | None exists. Every main button goes to the form | Button must open real scheduling if a link is set; no fake calendar, no broken link | Q2 settled: button stays as is until the link exists. The link is still owed (Q1). Superseded 2026-11-26: email only, no link is owed |
| C4 | "No dashes of any kind in page copy" (section 4) | Hyphens are banned too | "Book a free 30-minute chat" has a hyphen; the scope only bans em dashes. Scope headings also say "Four-Step", "non-judgmental" | Settled (Q4): "Book a free chat", "30 minute" without a hyphen. The no dashes rule stands |
| C5 | Button rule in `src/data/content.ts` | Buttons are one to three words | The new button is five words | Settled (Q4): three words, the rule stands. Still must fit the one row header from 768 to 1279px and the phone sticky bar; checked in V1 |
| C6 | Hero lede (approved, eighth round) | "Websites and logos for small businesses, made to help customers find you." | New lede about guidance from first idea to launch | Settled. Wording proposed in V1 |
| C7 | Hero fold rule (section 3) | H1 and main button above the fold at 375x667 and 320x568. At 375 the button ends at 507px of 667 | Longer lede plus a reassurance line near the button | Rule stays. If the new copy breaks it, V1 stops and gives options |
| C8 | Hero second button | "See plans", goes to Plans | "Keep the secondary CTA for exploring services" | Settled (Q5): "See plans" stays |
| C9 | Hero proof line (section 3) | "16+ years of design experience. Based in Vancouver, BC." | Adds "No pressure, no preparation needed." near the button | Settled (Q6): only the "16+ years" line |
| C10 | Services cards (section 3, phase 2; Figma phase 8 frame) | Sage, cream, cream. Copy final. Row called final apart from the check | Three different backgrounds from existing tokens; benefit led copy; one connecting line | Settled. Reopens phase 2 and the approved copy. Figma phase 8 waits until V2 is done. The frame note in section 1 changes then |
| C11 | Token overrides (section 4) | "Add a token override only when group 1 of `npm run check:contrast` fails" | No overrides, no token changes, no one off rules. What cannot be fixed is listed for Fernanda | Settled: the scope rule is stricter and wins |
| C12 | Recent work links (old phase 5) | Cards are links to `#`; plan was real links plus a build guard against `#` | Cards never link. No anchors, focus, arrows, labels, hover lift. Remove `url` from `src/data/projects.ts`. No link guard | Settled. Old phase 5 is replaced by V5. The guard was never built, so there is nothing to remove from the build; the three work card pairs in `scripts/check-contrast.mjs` go |
| C13 | Recent work content before launch | Intro line, project copy, link and image description | Show sample images and label any blank card fields in the preview | Settled (Q11): no interim message; real project copy and images are due before launch |
| C14 | Recent work card fields | Title, service badge, "Problem", "What I delivered" | Image, title or client name, category badge, one outcome sentence | Settled (Q9): focus the sentence on a real business outcome or visual transformation |
| C15 | Build guard and the word "Placeholder" | The production build fails on `TODO(Fernanda)` text, the word "Placeholder", and empty image slots | Incomplete projects also block production | V5 checks for missing project titles, categories, outcomes and descriptive image alt text. V6 uses the existing empty image slot check |
| C16 | Contact form options (section 3, "Sixth radio card") | Logo, Website, Logo and website, Print, App or product design, Not sure. Choosing one is not required | Website, Logo and branding, Website and branding, Print and marketing, Not sure yet. Required | Settled. "App or product design" leaves the form; product visitors keep the portfolio button. Each plan's `need` in `src/data/content.ts` must match the new names so "Request this plan" still preselects |
| C17 | Budget question (added 2026-11-09 at Fernanda's request) | Optional group of six radio cards | Not required; optional or moved to a later conversation; short form | Needs you (Q7). Proposal: remove it and keep it for the questionnaire |
| C18 | Form sending | Shows "Your message is ready" with a copy button; never claims a send | Same, until a form service is picked at launch | **Resolved 2026-12-03.** With `PUBLIC_FORM_ENDPOINT` set to `/api/contact` the form sends through the Worker and Apps Script, with Turnstile spam protection. Without it the copy fallback still applies |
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

The original scope left testimonials, section order, motion rules and
design system sync in place. The later FAQ update is in the changelog.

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
| V4 | **Audit and approved swaps applied 2026-11-09.** Stronger contrast for process and Product teams copy, stronger FAQ labels, and sage FAQ hover and pressed feedback. The portfolio button stays secondary | 3, 9 | ~45k, may split into two sessions | V1 to V3 done | All 104 page contrast checks pass. Token values are unchanged and `src/data/tokenOverrides.ts` is empty. See the changelog for viewport and focus checks. Switching the reduced motion preference during an animation and real phone checks remain open |
| V5 | **Layout and checks done 2026-11-09.** Static project cards with an image, title, category badge and one outcome sentence. Preview labels keep blank fields visible | 5 | ~25k | Q9 and Q11 settled | No links, tab stops or card motion. Image slots held their layout at 375 and 1440px. The production build reports incomplete projects. Add final content and artwork before launch |
| V6 | **Complete 2026-11-09.** Hero evergreen and footer mountains with a wave | 2, Deliverables | ~25k | Q10 and Q12 defaults below | Both final transparent WebPs are installed. The decorative slots reserve their space at mobile and desktop widths. The launch checklist records both illustrations as done |

Scope section 10 ("before editing" and "during implementation") applies
to every phase.

What happens to the old list at the top of this file: rows 1 and 2 stay
(usage meters and the contact reply time). Row 3 folds into V2. Row 4 folds into V5
and V6. Row 5 (Figma phase 8) is ready on the page side after V2. Row 6 is replaced by V5.
Row 7 stays deferred and gains the booking link.

### What still needs Fernanda's input

Answered for V1 (Fernanda, 2026-11-09). V1 can start:

- **Q1. Booking link.** None yet. Still owed; nothing on the page may
  point at a calendar until it exists. It moves to the launch list.
  **Superseded 2026-11-26:** email only, no booking link is owed.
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

Answered for V5 (2026-11-09):

- **Q9. Project card fields.** Image, project title or client name,
  category tag, and one sentence about the outcome or transformation.
- **Q11. Wording and section name.** Omit the interim message. Keep
  "Recent work" and "Work". Finish the project content before launch.

Defaults used in V6 (2026-11-09):

- **Q10. Footer line.** Keep "Fernanda Nauata · Vancouver, BC".
- **Q12. Motifs.** Use the proposed evergreen and mountains with a wave
  for the reserved slots.

Still open from before:

- Contact reply time.
- Usage meters in section 5.
- Move the Figma file out of Drafts.
- At launch: Google account, notification inbox, domain and hosting.

Before launch: add the real project titles, categories, and outcomes in
`src/data/projects.ts`. Replace the sample images and add alt text in
`src/data/images.ts`.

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

Removed on 2026-11-13, when the form became the three field first
contact:

- **"What do you need help with?"**, was required, one choice of:
  Website; Logo and branding; Website and branding; Print and marketing;
  Not sure yet.
- **Business name**, was optional.

On the form now: Name, Email and Message, all required. A plan chosen
with "Request this plan" travels as an "Asking about" line, not a field.

### Illustration asset list

Fernanda made both illustrations. The built slots were measured at 320,
360, 375, 767, 768, 1280, 1440 and 1920px. Export at twice the largest
displayed size, as listed in `IMAGES.md`.

| | Hero element | Footer illustration |
|---|---|---|
| Where | Hero, beside the shop on its ground line, on the side away from the bird | Footer, left of the footer line |
| Suggested motif | A West Coast evergreen or cedar: it stands on the ground like the shop, is tall and narrow, and stays quiet next to the bird | A mountain silhouette with an ocean wave at its base: a wide, low shape that reads at small size |
| Why not the others | A second bird competes with the parrotlet; a coffee cup is not Vancouver on its own; a ferry needs water the hero does not have | A ferry is too detailed at this size; an evergreen would repeat the hero |
| File name | `hero-evergreen.webp` | `footer-mountains.webp` |
| Folder | `public/images/` | `public/images/` |
| Largest shown | 128 × 192 at 767px | 120 × 80 at every measured width |
| Export | 256 × 384 | 240 × 160 |
| Ratio | 2:3 | 3:2 |
| Export scale | 2× | 2× |
| Format | WebP with alpha | WebP with alpha |
| Transparent | Yes, it sits on the hero gradient and overlaps the shop | Yes, it sits on the dark footer |
| Target size | 40 KB | 20 KB |
| Match | The shop's glossy clay look and its three quarter view; the same light as `hero-shop` (check your source file for its direction); sage greens with a cream or blush detail; no plum, that is the bird's colour | Same material and light. It sits on the dark forest green footer, so use the lighter sage and cream tones and check the edges on dark |
| Alt text | `""`, decorative | `""`, decorative |

File names follow the slot naming in `IMAGES.md` (place, then subject,
lowercase with hyphens).

## Temporary handoff audit (2026-11-12 and 2026-11-13): outcomes

`docs/FREELANCE_LANDING_HANDOFF.md` was a temporary exploration file. It
assumed a Framer page built from Nest Atlas components; this page is
Astro. It was audited against the build, Fernanda decided its main
proposals one by one, and the file was removed from the repo on
2026-11-13 (moved to the macOS Trash, since no other copy existed). This table
is the record. Details and checks are in the changelog entries of those
two days. "Not adopted" rows were recommended against in the audit and
not taken further; they were not each put to Fernanda as a separate
question, so any of them can be reopened.

| Its ID | Proposal | Outcome | Where it is recorded |
|---|---|---|---|
| SERV-001 | Restore a warmer colour rhythm (sage, cream, blush, sky, lavender) | Adapted. Three tones per card row from existing surfaces; lavender as this page's own token on the testimonial card. Section backgrounds unchanged | Section 3, "Card colours" and "Lavender" |
| SERV-002 | Keep the hero headline; new supporting copy; "See my work" as second button | Headline kept, as before. New lede not adopted: longer copy breaks the hero fold rule. Second button stays "See plans" (Q5) | Section 3 |
| SERV-003 | Service cards: keep three colourful cards, add an "Explore" action | Cards kept. Action not adopted: services cards have no links by an earlier decision | Section 3, "Services row" |
| SERV-004 | Recent work cards open a preview dialog | Approved after a prototype: one image, medium text length. Replaces C12. On the live page since 2026-11-13, with labelled sample content until real projects are in | "Project preview dialog" under Current next steps |
| SERV-005 | Category filters on Recent work | Not adopted: three cards | This table |
| (5.3) | Label work as client or concept | Decided: client work only, no label | Section 3 |
| SERV-006 | Mini About with a "More about me" dialog | Approved after a prototype, with the dialog. On the live page since 2026-11-13; the portrait is in, the final wording is still owed | Section 3, "Mini About" |
| SERV-007 | Keep the four step process | Kept, as before | Section 2 |
| SERV-008 | Pricing: hide inclusions behind a disclosure | Not adopted: the lists are short and comparison matters. "Request this plan" preselect already existed | This table |
| SERV-009 | Testimonials as a split layout with a lavender quote card | Approved and built: split carousel, heading "Good work. Happy clients." | Section 3, "Testimonials layout" and "Testimonials wording" |
| SERV-010 | FAQ: a shorter list through ScrollAccordion | Not adopted: the 12 questions cover its topics, and ScrollAccordion is a scroll pinned media component | This table |
| SERV-011 | Contact: short form with prefill and a reassurance line | Form and prefill already existed (V3). Extra reassurance line not adopted: the lede says it | Section 3, V3 |
| SERV-012 | Shared ClosingCTA block | Not adopted: it would sit beside the form; the two text lines stay | This table |
| SERV-013 | Keep the forest green footer and the product bridge | Kept, as before | Section 2 |
| SERV-014 | Accessibility and QA of new interactions | Done in the preview for the carousel and both prototypes. A real phone and a screen reader are still open | Changelog, open items |
| (6, 7) | Reuse or extend ProjectCard, KindWordsCarousel, ClosingCTA, ScrollAccordion, DesignProcess, Navigation | Not reused: all import `framer`. The carousel follows KindWordsCarousel's structure and uses the IconButton atom. No new Nest Atlas component | Section 3, "Testimonials layout" |
| (cover) | Build the page in Framer, or move the portfolio to Astro | Deferred as a future exploration | Section 8 |

## 1. Identifiers

- Project name: Studio Ferns (renamed from Ferns Studio on 2026-12-03, first chosen 2026-11-27). Domain: studioferns.ca (2026-12-03). Internal names keep `ferns-studio`: the package, the repository, the Worker and its test address `ferns-studio.ferns-studio.workers.dev`, because renaming the Worker would change that address and drop its secrets.
- [Repository root](../), branch `main`. Astro with static output, React only
  for the design system atoms.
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
- Phase 3 status: session 4 (2026-11-09) put Fernanda's facts in. The FAQ
  now has the revision answer, and the contact reply time is still open.
  Earlier notes: sessions 1 to 3 (2026-11-07 and 11-08) done. Copy is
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
  `icon-websites`, `project-1` to `project-3`, `product-browser`,
  `product-cursor`, and `product-shapes`.
- Form endpoint: env var `PUBLIC_FORM_ENDPOINT`, `/api/contact` on the
  test deploy (unset locally gives the copy fallback). Spam check site
  key: `PUBLIC_TURNSTILE_SITE_KEY`. See
  [contact-form-setup.md](contact-form-setup.md).

## 2. What already exists

Sections, in page order, all in `src/components/sections/Sections.tsx`.
This order was decided in phase 1; each verdict is tied to the page goal
in section 5.

| # | Section | Background | Verdict (phase 1) | Why, against the page goal |
|---|---|---|---|---|
| 1 | `SiteHeader` (with `StickyCta` on phones) | white | Keep | The one call to action at every scroll depth |
| 2 | `Hero` | gradient | Keep | Says who it is for and where; first call to action |
| 3 | `Services` (`#services`) | light grey | Keep, app card cut | "What I offer": Websites, Logos and branding, Print and marketing. The app card repeated Product teams |
| 4 | `RecentWork` (`#work`, three project cards) | white | **Back on the page** (2026-11-09), with sample content until Fernanda gives the project facts. Each card opens the project preview dialog (2026-11-13) | "Past clients trust me": real examples. The fields owed are listed in `src/data/projects.ts` and under Current next steps |
| 4a | `About` (`#about`, added 2026-11-13) | light grey | Added | "That reaching out is easy": a real person, right after the work. Sits between white and pale sage |
| 5 | `HowItWorks` (`#how-it-works`, steps) | pale sage | Keep | "How it works" |
| 6 | `Plans` (`#plans`) | light grey | Keep | "What it costs" |
| 7 | `Testimonials` (`#testimonials`) | white | Keep | "Past clients trust me", right after the prices |
| 8 | `Questions` (`#questions`, FAQ) | light grey | Keep | Cards span the content container. Answer text uses the shared reading width. Handles objections before the form |
| 9 | `ProductTeams` (secondary path) | pale sage | Keep, moved from after Recent work to before Contact | The secondary path; no longer splits the main sell |
| 10 | `ContactIntro` and the contact form (`ContactForm.tsx`; three fields since 2026-11-13, the radio cards are gone) | dark | Keep | Where the goal is met |
| 11 | `SiteFooter` | dark | Keep | Portfolio link backs up the secondary path |

No two neighbouring sections share a background (Services grey, Recent
work white, About grey, How it works pale sage).

- Copy and data are mapped in the [editing guide](editing-copy.md).
  `src/data/tokenOverrides.ts` is empty on purpose.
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
  **Superseded:** the form has had no radio cards since 2026-11-13; see
  the V3 bullet at the end of this section.
- Header stays on one row with an icon-only hamburger below 1280px.
  The header CTA appears from 768px, to the left of the hamburger.
  Phones use the sticky bottom CTA. The menu keeps its accessible name.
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
  clients say."; "The perfect Freelancer" stays featured for now (seventh
  round, "Testimonials copy and cards"). Quotes were word for word until
  2026-11-12, when Fernanda approved light edits: the featured quote
  reads "Fernanda is the perfect Freelancer", and David's and
  Tamilchelvan's quotes start sentences with capitals.
- Mini About: approved with its dialog (Fernanda, 2026-11-13), then moved
  to the live page the same day with her chosen photo decorations, two
  tags and a sparkle. The prototype notes that follow are history: the
  component is `About` in `src/components/sections/Sections.tsx`, its copy
  is `about` in `src/data/section-copy.ts`, and `src/pages/prototype/` and
  `src/components/prototype/` no longer exist. A short section after Recent work (photo on
  blush, heading, two sentences, "More about me") and a brief dialog, the
  same dialog as the project preview. The prototype is at
  `/prototype/about` in `npm run dev` only, in
  `src/components/prototype/AboutPreview.tsx`. Before it moves to the
  live page it needs a real portrait of Fernanda (a new image slot) and
  her approved wording; the prototype copy is a draft that only restates
  facts already on the page. It moves together with the project preview
  dialog, so both share one dialog, the scrim token decision and the same
  phone and screen reader checks.
- Recent work shows real client work only (Fernanda, 2026-11-13). No
  concept or personal pieces, so projects get no "client or concept"
  label or status field.
- Card colours (Fernanda, 2026-11-13): every row of three cards uses
  three different tones from the existing Nest Atlas surfaces. Services
  sage, cream, sky. Recent work cream, sage, sky. Plans cream, sage,
  blush, with "Best value" on the blush card. Section backgrounds are
  unchanged. `scripts/check-contrast.mjs` measures every card pair on all
  four tones.
- Testimonials layout (2026-11-12, tested 2026-11-13): a split layout,
  heading on the left and one review at a time in a rounded lavender card
  on the right, with previous and next buttons and a counter. All 8
  reviews are in the HTML. It follows the structure of Nest Atlas
  KindWordsCarousel and uses the IconButton atom, but is built here, with
  no Framer imports, so it can be promoted into Nest Atlas later. This
  replaces the grid with one featured card.
- Lavender is this page's own surface token, `surfaces.lavender` in
  `src/data/serviceTokens.ts` (2026-11-12). Fernanda's reason: the
  portfolio and the Design Services page are two products on one design
  system, and this page may be warmer. Nest Atlas tokens are unchanged.
  On lavender use text.secondary or text.primary only; text.muted,
  text.onTint and sage text fail contrast. This is not a token override:
  `src/data/tokenOverrides.ts` stays empty.
- Testimonials wording (Fernanda, 2026-11-13): heading "Good work. Happy
  clients." and intro "A few words from people I've designed for." This
  replaces "What my clients say." from the seventh round.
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
  - Recent work cards are static. The preview uses sample images while
    the real project content is prepared for launch. **Superseded
    2026-11-13:** the cards open the project preview dialog.
  - Services cards get three different backgrounds from existing tokens
    (V2). "Sage, cream, cream" ends then.
  - The contact form asks for name, email and what you need (required),
    business name and a short message (optional). "App or product
    design" leaves the form. **Superseded 2026-11-13:** name, email and
    message only.
  - No token overrides, no token value changes, no one off style rules.
    What cannot be fixed with the design system is listed for Fernanda.
  - The form keeps "Your message is ready"; the form service stays
    deferred until launch. **Superseded 2026-12-03:** the form sends
    through the same-site Worker (section 6, contact form backend plan).
  - The skipped phase 2 and phase 4 checks are exit checks of V2, V5 and
    V6.

- V1 copy (2026-11-09): hero lede, services cards and the line under
  them, the plans paragraph, steps 2 and 4, the recurring costs answer.
  Wording and checks: CHANGELOG, "V1 copy". The free 30 minute chat is
  said in step 2 only, until a booking link exists.
- Main button: `mainAction` in `src/data/site-copy.ts`. With
  `PUBLIC_BOOKING_URL` set, header, hero and phone bar say "Book a free
  chat" and open it; the lines after Testimonials and Questions always
  go to the form.

- V2 (2026-11-09): services cards are sage, cream and sky (Websites,
  Logos and branding, Print and marketing). Fernanda chose sky over
  blush. The phase 2 services row check passed with it; phase 2 is
  closed.

- V3 (2026-11-09), replaced on 2026-11-13: the contact form is name,
  email and message, all required. Each plan's `need` in
  `src/data/plans.ts` is the text of the "Asking about" line that
  "Request this plan" adds to the form; `needOptions` no longer exists. Naming still differs across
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
  one commit per change, no branches. While `check:sync` is behind (see
  "State of the repo" at the top), run the other four checks instead.
- Respect reduced motion.
- Pushing (Fernanda, 2026-12-04). At the end of each session, push
  docs only commits to `main` without asking. Docs only means every file
  in `git diff --name-only origin/main..main` is under `docs/` or a
  Markdown file at the repo root (`CHANGELOG.md`, `README.md`, `IMAGES.md`,
  `AGENTS.md`, `CLAUDE.md`). Ask before pushing anything else: `src/`,
  `public/`, `scripts/`, `contact-backend/`, config and package files all
  change or build the site. If an unpushed commit touches site code, ask
  before pushing any of them, since a push sends them all. A docs only
  push still makes Cloudflare rebuild and deploy, with the same site.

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

This table records the original phases. The Scope v2 table above has
current status. V2 closed the services row check. V5 and V6 covered the
image layout checks.

Fill in the three meter columns at the end of each session.

| # | Phase | Estimate | Actual context growth | 5 hour meter change | Weekly meter change | Check | Done criteria |
|---|---|---|---|---|---|---|---|
| 0 | Write this file and the CLAUDE.md "Reference files" section | ~15k | Not measured | Not measured | Not measured | Every link in this file resolves; `npm run check` | This file and the CLAUDE.md section exist, Fernanda approved them |
| 1 | Structure audit: keep, cut, merge or reorder each section against the page goal. No copy. | ~30k | Not measured | Fernanda to fill | Fernanda to fill | Each section has a verdict tied to the page goal | Fernanda decided every section; the order is recorded here |
| 2 | First end to end test: finish the services cards row | ~40k | Not measured | Fernanda to fill | Fernanda to fill | Check at 375 and 1440px; `npm run check`; `node scripts/check-placeholders.mjs` shows no services slot | Final copy, real icons, working links if the row gets any; a layout for three cards (today they sit two plus one at 1440px); Figma phase 8 can diff against it |
| 3 | Copy for the other sections, 2 or 3 per session | ~35k a session | Sessions 1 to 4: not measured | Fernanda to fill (sessions 1 to 4) | Fernanda to fill (sessions 1 to 4) | `npm run check`; no dashes in copy; 375 and 1440px | Fernanda approved the copy for those sections |
| 4 | Real images, as Fernanda delivers them | ~20k a batch | | | | `npm run build` passes for those slots; no layout shift at 375 and 1440px | Every delivered slot has its final file |
| 5 | **Superseded by V5.** See the Scope v2 table for the static Recent work cards and the production content check. | ~25k | | | | | |

## 6. Deferred until launch

Pick these up once the final content is ready. Track verification in
the [launch checklist](../README.md#launch-checklist).

- ~~Build and configure the [contact form backend](#contact-form-backend-plan)~~
  Done on the test site 2026-12-03. At launch: separate Sheet and
  password, final domain on the Turnstile widget, privacy notice.
- Hosting and staging
- The launch checklist in [README.md](../README.md#launch-checklist)
- Real device testing (iPhone Safari, Android, Reduce Motion)
- Optional: moving the springs into Portfolio-framer motion tokens
- Done 2026-12-04: the custom domain is renewed; Cloudflare shows the next
  renewal on 2027-11-03.

After launch (planned, not scheduled):

- V2 footer: a full width continuous line neighbourhood illustration with
  more navigation, separate from the portfolio footer
- More projects in the Recent work carousel, from the Notion Project
  Library candidates
- 3D tilt and scale for the carousel's side cards on desktop

### Contact form backend plan

**Live on the test site since 2026-12-03.** The Worker
([worker.mjs](../contact-backend/worker.mjs)) and Apps Script
([Code.gs](../contact-backend/Code.gs)) are deployed and a real inquiry
was saved and emailed. The [setup guide](contact-form-setup.md) has every
dashboard step, including spam protection.

**Spam protection (2026-12-03).** Fernanda chose Cloudflare Turnstile in
managed mode: a small box above Send message that passes most visitors
without a click. Before calling Apps Script, the Worker checks the
Turnstile token with Cloudflare, that the hidden `website` field is empty
and that the form was open at least 3 seconds; a direct post without a
valid token gets 400 or 403 and saves nothing. Apps Script saves and
emails at most 20 inquiries a day (`DAILY_CAP`). The per-IP limit of 5 a
minute stays. Links in messages are allowed on purpose. Details and
checks: [CHANGELOG.md](../CHANGELOG.md), "Contact form: spam protection".

**Recommended flow.** The existing contact form posts to a small endpoint
on the same site. The endpoint forwards the inquiry to Google Apps Script,
which saves one row in a private Google Sheet and uses MailApp to notify
Fernanda. This can run with no paid form or automation subscription while
within the free quotas. A personal Google account currently has a MailApp
limit of 100 recipients per day. The endpoint runs as a Cloudflare Worker
on the test deploy (2026-12-01); the launch host is still open.
See [Google quotas](https://developers.google.com/apps-script/guides/services/quotas)
and [Cloudflare pricing](https://developers.cloudflare.com/pages/functions/pricing/).

1. Confirm the Google account that will own the Sheet and Script, the
   notification inbox and the site host. Create a private staging Sheet
   with columns for timestamp, submission ID, name, email, message,
   plan asked about and notification status. (The form sends `name`,
   `email`, `message`, `plan` and `_subject` since 2026-11-13.)
2. Keep the existing form fields and JSON request. Set
   `PUBLIC_FORM_ENDPOINT` to the same-origin route, for example
   `/api/contact`. Add a submission ID that stays the same when the visitor
   retries the same inquiry. Validate fields and lengths server-side and add spam
   controls (done: see "Spam protection" above). Keep the Apps Script URL and shared secret server-side.
   The proxy follows Google's response redirect, checks the JSON result,
   and returns success to the form only once the Sheet write is confirmed.
   See [Apps Script web apps](https://developers.google.com/apps-script/guides/web)
   and [Content Service redirects](https://developers.google.com/apps-script/guides/content).
3. Deploy the script to run as the Sheet owner and verify the shared secret
   before writing. Save user input as plain text, and use a submission ID
   with a locked check-and-write so retries don't create duplicate rows.
   After saving, email the fixed owner inbox. If email fails, keep the row,
   mark the notification as failed and provide a manual resend from the
   saved row. Keep inquiry bodies out of application logs.
   The saved row is the source of truth for whether the form was received.
4. Test on staging with fake data. Confirm one row and one email for a
   valid request, no duplicate row on retry, and no write for invalid or
   blocked requests. Simulate a Sheet failure to verify the form reports
   an error and preserves the visitor's input. Simulate an email failure
   to verify the inquiry still appears in the Sheet and can be recovered.
   After staging passes, point production at its own Sheet and send a
   final test from the live site.

**Zapier option.** Once the endpoint writes rows, Zapier can watch for
a new spreadsheet row and send one email as a two-step workflow. Zapier
Free currently includes 100 tasks per month, and Email by Zapier allows
up to five sends per day on Free. Apps Script email is the planned default
because the same script can save the inquiry and send the alert.
See [Zapier Free limits](https://help.zapier.com/hc/en-us/articles/32337438839565-What-s-included-in-Zapier-s-Free-plan)
and [Sheets to Email by Zapier](https://zapier.com/apps/email/integrations/google-sheets).

## 7. Open issues

The live list is "Open items for Fernanda" at the top of
[CHANGELOG.md](../CHANGELOG.md).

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

## 8. Future exploration: this page as the first Astro and SiteGround experiment

**Status: Future exploration. Not approved, not scheduled, not in
progress.** Recorded 2026-11-12. It is not part of the next steps, the
phases or the launch list above, and it changes none of them. No work
starts until Fernanda asks to revisit it.

The full record, with the findings, the open technical questions and the
possible sequence, is in `~/Developer/Portfolio-framer/docs/portability.md`,
"Possible move to Astro (future exploration)". That section covers the
portfolio. This one covers only what concerns this page.

**Update 2026-12-03.** Studio Ferns now runs on a Cloudflare Worker and will get its own domain, so this page no longer needs a `/design-services` path on SiteGround. The notes below stay for the portfolio's own possible move.

**The idea.** The portfolio may one day move from Framer to a static Astro
site on the SiteGround hosting that already serves the domain. This page is
already Astro, so it could be the first test of the deploy workflow and of
sharing Nest Atlas, and could later be served at
`fernandanauata.com/design-services`.

**Verified on 2026-11-12**

- `fernandanauata.com` is served by SiteGround, which also holds the DNS
  and the email. Every path on the domain, `/design-services` included,
  redirects to the root of `fernandanauata.framer.ai`.
- This repo has no remote, no deploy setup and no base path. Astro builds
  it as static files, with one interactive island, the contact form.
- The design system reaches this page as 15 copied files checked by
  `npm run check:sync`.
- SiteGround StartUp lists SSH, free SSL and daily backups, and no Git or
  staging tool.

**What this page would need, if revisited**

- Nest Atlas: use the tokens and components from Portfolio-framer through
  one shared source instead of copies. How (a pinned dependency, or one
  repo holding both) is undecided and untested.
- SiteGround: an isolated test location first, a deploy by one local
  command or GitHub Actions, and a tested rollback. SFTP or rsync, a
  preview subdomain, redirects and cache purging on StartUp are not
  confirmed.
- Routing: a base path of `/design-services`, with image and link paths
  that follow it. The domain wide redirect would have to leave that path
  alone, without disturbing the Framer portfolio or the email.
- A prototype would be isolated, not a public launch.

**Where it sits in the possible sequence** (details in the portability
doc): phase 1 validates SiteGround deployment, phase 2 prototypes this
page there, phase 3 reproduces one portfolio case study, phase 4 compares
the results with Framer, phase 5 looks at publishing under the domain. A
full migration needs separate approval.

**Reported dates to verify in SiteGround billing before any related
decision:** domain expires 2026-12-16, hosting renews 2027-03-08.
**Update 2026-12-04:** the domain is renewed; Cloudflare shows the next
renewal on 2027-11-03.

**Related.** The temporary `docs/FREELANCE_LANDING_HANDOFF.md` was
audited, decided and removed from the repo on 2026-11-13. Its outcomes are in the
section "Temporary handoff audit" above.

# Privacy page copy draft (for Fernanda's review)

Draft written 2026-12-04 for Phase B. Not live. Every statement comes from
the confirmed facts in the [handoff](handoff.md#privacy-page-decisions).
Once approved, this text moves into `src/data/privacy-copy.ts` and this
file is deleted. The page copy below has no dashes of any kind.

Links in the copy are marked as `[text](address)`.

---

# Privacy at Studio Ferns

Last updated: (the date the page goes live)

I'm Fernanda Nauata. I run Studio Ferns, a design studio in Vancouver, BC,
and I'm the person responsible for privacy here. This page explains what I
collect through this website, why I collect it, where it's kept, and how you
can reach me about it.

## What I collect

When you send the contact form, I get your name, your email address, your
message, and the plan or package you picked, if you picked one. I also keep
a note of when it arrived.

If you email me directly, I get whatever you include in your email.

To keep out spam, Cloudflare Turnstile runs on the form to check that a
person is sending it. Your IP address is also used for a moment to stop the
form being sent too many times in a row. I don't store it.

## Why I collect it

I use your details to reply to you and talk about your project. If you
become a client, I use them to do the work and to keep my business and tax
records.

That's all. I don't send marketing emails, and I don't sell or share your
details.

## Your consent

When you send the form, you agree to me using your details in the ways this
page describes. You can withdraw your consent at any time by emailing me. If
you're a client, I'll still keep the records described under "How long I
keep it".

## Where it's stored

Messages from the form are saved to a Google Sheet in my Google account, and
Gmail sends me an alert. That account is protected with two step
verification.

This site is hosted on Cloudflare. Cloudflare also runs the spam check on
the form and forwards email sent to hello@studioferns.ca to my Gmail.

Google and Cloudflare may store or process your details outside Canada,
where different laws apply. You can read
[Google's privacy policy](https://policies.google.com/privacy) and
[Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

## Site visits

I use Cloudflare Web Analytics to count visits to this site. It doesn't use
cookies. I also count how often the form is sent and which plan was picked.
These counts include no names or contact details.

## How long I keep it

If we don't end up working together, I delete your message and details from
the Sheet and my inbox after 2 years.

If you become a client, I keep your records for 6 years from the end of the
tax year they relate to.

## Seeing, correcting or deleting your details

You can ask me what details I hold about you, ask me to correct anything
that's wrong, or ask me to delete them. Email me at
[hello@studioferns.ca](mailto:hello@studioferns.ca) and I'll reply within
30 days. If you're a client, I may need to keep some records for the 6
years described above.

## Questions or concerns

If you have a question or a concern about your privacy, email me at
[hello@studioferns.ca](mailto:hello@studioferns.ca). If we can't sort it out
together, you can contact the
[Office of the Information and Privacy Commissioner for British Columbia](https://www.oipc.bc.ca/).

## Changes to this page

If anything changes, I'll update this page and the date at the top.

---

## Notes for review

* About 520 words, roughly a two minute read.
* "Outside Canada" does not name a country, because the confirmed facts
  do not say which countries.
* The 30 day reply follows BC PIPA section 29, as Fernanda directed
  (2026-12-04). Section 31 allows an extension of up to 30 more days; the
  page does not mention it.
* "Two step verification" is written without a hyphen to keep the page
  free of dashes.
* The page names the safeguard you confirmed (two step verification on
  the Sheet's Google account) and no others.
* The Turnstile and Web Analytics sentences still get a fact check against
  Cloudflare's current documentation before publishing.
* The three outside links were not opened in this session. Check them in
  the build.

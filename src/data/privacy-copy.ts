// Edit the privacy page (/privacy) here: its title, search description,
// the "Last updated" date and every section.
//
// A paragraph is a list of pieces. Plain text is a string. A link is
// { text, href }; links to other sites open in the same tab. The privacy
// email comes from site.email in site-copy.ts, so it changes in one place.
// Keep the page free of dashes of any kind (Fernanda, 2026-12-04).
// When anything on the page changes, set lastUpdated to the day it goes live.

import { PRIVACY_HREF, site } from "./site-copy.ts"

export type PrivacyPiece = string | { text: string; href: string }
export type PrivacySection = { heading: string; paragraphs: PrivacyPiece[][] }

const emailLink = { text: site.email, href: `mailto:${site.email}` }

export const privacy = {
  path: PRIVACY_HREF,
  title: `Privacy | ${site.name}`,
  description:
    "How Studio Ferns collects, uses and stores the details you send through the contact form, and how to see, correct or delete them.",
  // The day this version of the page went live, as YYYY-MM-DD.
  lastUpdated: "2026-12-04",
  lastUpdatedLabel: "Last updated:",
  back: `Back to ${site.name}`,
  heading: `Privacy at ${site.name}`,
  intro: [
    [
      `I'm ${site.owner}. I run ${site.name}, a design studio in ${site.locality}, and I'm the person responsible for privacy here. This page explains what I collect through this website, why I collect it, where it's kept, and how you can reach me about it.`,
    ],
  ] as PrivacyPiece[][],
  sections: [
    {
      heading: "What I collect",
      paragraphs: [
        [
          "When you send the contact form, I get your name, your email address, your message, and the plan or package you picked, if you picked one. I also keep a note of when it arrived.",
        ],
        ["If you email me directly, I get whatever you include in your email."],
        [
          "To keep out spam, Cloudflare Turnstile runs on the form to check that a person is sending it. To do this, Cloudflare looks at technical details from your browser, such as your IP address. Your IP address is also used for a moment to stop the form being sent too many times in a row. I don't store it.",
        ],
      ],
    },
    {
      heading: "Why I collect it",
      paragraphs: [
        [
          "I use your details to reply to you and talk about your project. If you become a client, I use them to do the work and to keep my business and tax records.",
        ],
        ["That's all. I don't send marketing emails, and I don't sell or share your details."],
      ],
    },
    {
      heading: "Your consent",
      paragraphs: [
        [
          'When you send the form, you agree to me using your details in the ways this page describes. You can withdraw your consent at any time by emailing me. If you\'re a client, I\'ll still keep the records described under "How long I keep it".',
        ],
      ],
    },
    {
      heading: "Where it's stored",
      paragraphs: [
        [
          "Messages from the form are saved to a Google Sheet in my Google account, and Gmail sends me an alert. That account is protected with two step verification.",
        ],
        [
          `This site is hosted on Cloudflare. Cloudflare also runs the spam check on the form and forwards email sent to ${site.email} to my Gmail.`,
        ],
        [
          "Google and Cloudflare may store or process your details outside Canada, where different laws apply. You can read ",
          { text: "Google's privacy policy", href: "https://policies.google.com/privacy" },
          " and ",
          { text: "Cloudflare's privacy policy", href: "https://www.cloudflare.com/privacypolicy/" },
          ".",
        ],
      ],
    },
    {
      heading: "Site visits",
      paragraphs: [
        [
          "I use Cloudflare Web Analytics to count visits to this site. It doesn't use cookies. I also count how often the form is sent and which plan was picked. These counts include no names or contact details.",
        ],
      ],
    },
    {
      heading: "How long I keep it",
      paragraphs: [
        ["If we don't end up working together, I delete your message and details from the Sheet and my inbox after 2 years."],
        ["If you become a client, I keep your records for 6 years from the end of the tax year they relate to."],
      ],
    },
    {
      heading: "Seeing, correcting or deleting your details",
      paragraphs: [
        [
          "You can ask me what details I hold about you, ask me to correct anything that's wrong, or ask me to delete them. Email me at ",
          emailLink,
          " and I'll reply within 30 days. If you're a client, I may need to keep some records for the 6 years described above.",
        ],
      ],
    },
    {
      heading: "Questions or concerns",
      paragraphs: [
        [
          "If you have a question or a concern about your privacy, email me at ",
          emailLink,
          ". If we can't sort it out together, you can contact the ",
          {
            text: "Office of the Information and Privacy Commissioner for British Columbia",
            href: "https://www.oipc.bc.ca/",
          },
          ".",
        ],
      ],
    },
    {
      heading: "Changes to this page",
      paragraphs: [["If anything changes, I'll update this page and the date at the top."]],
    },
  ] as PrivacySection[],
}

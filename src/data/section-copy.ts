// Edit Services, Recent work labels, Product design, How it works and the Testimonials heading here.

import type { ImageId } from "./images.ts"
import { serviceRegion } from "./site-copy.ts"

export const services: {
  heading: string
  intro: string
  /** One line under the cards. */
  note: string
  items: { title: string; body: string; image: ImageId; tone: "sage" | "cream" | "sky" }[]
} = {
  heading: "What I can help with",
  intro: `Meet in person across ${serviceRegion}, or work together remotely from anywhere.`,
  note: "Need more than one? I'll make your website, logo and print match.",
  items: [
    {
      title: "Websites",
      body: "A new website, landing page or redesign that is easy to use on any phone, set up so customers can find you and reach you.",
      image: "icon-websites",
      tone: "sage",
    },
    {
      title: "Logos and branding",
      body: "A logo, colours and fonts that make your business easy to recognize, with simple guidelines so it looks the same everywhere.",
      image: "icon-logos",
      tone: "cream",
    },
    {
      title: "Print and marketing",
      body: "Menus, flyers, brochures, business cards, packaging, signs and social posts that match your logo, so it all looks like one business.",
      image: "icon-print",
      tone: "sky",
    },
  ],
}

export const recentWork = {
  heading: "Recent work",
  // The words under each card that say it opens more.
  cue: "View project",
  // Carousel: names for screen readers, the arrow buttons and the counter.
  carouselLabel: "Recent projects",
  previous: "Previous project",
  next: "Next project",
  /** {n} and {total} are filled in: "1 of 7". */
  count: "{n} of {total}",
  // Dialog labels.
  close: "Close",
  // Dialog gallery: the screen reader name of the thumbnail row. Under the
  // image, the counter uses `count` ("2 of 5") next to the image's title.
  galleryLabel: "Project images",
  needed: "What was needed",
  delivered: "What I delivered",
  // Shown while a project in projects.ts is not filled in. Not real work:
  // each line says it is a sample, at the length the real text should be.
  sampleBadge: "Sample content",
  sample: {
    title: "Sample project",
    services: ["Sample category"],
    outcome: "Sample outcome. One medium sentence on what the project delivered or changed.",
    needed:
      "Sample text. Two sentences on what the client or project needed. This is about the length the real text should be.",
    delivered: ["Sample item one", "Sample item two", "Sample item three", "Sample item four"],
    imageAlt: "Sample image. The real project image goes here.",
  },
}

// The short About section after Recent work, and its "More about me"
// dialog. Length guide, so the layout holds at every width:
//   heading         one or two lines: up to 36 characters
//   intro           two sentences: up to 170 characters
//   more            the button: one to three words
//   dialogTitle     one line: up to 24 characters
//   paragraphs      two paragraphs, up to 200 characters each
//   tags            the two labels on the photo: up to 24 characters each
// Set draft to false once the wording is approved. While it is true the
// dialog shows a "Draft copy" badge and the production build stops.
export const about = {
  draft: false,
  draftBadge: "Draft copy",
  heading: "A real person behind the pixels.",
  intro:
    "I'm Fernanda, and Ferns Studio is my design studio. I lead every project myself, so you always know who's working on yours.",
  more: "More about me",
  close: "Close",
  dialogTitle: "Hi, I'm Fernanda.",
  paragraphs: [
    "I've been designing for 16+ years, starting in advertising agencies before moving into games and software. That includes 8+ years of UX and UI work at EA, The Coalition (Xbox) and ProtoPie.",
    "Now I bring that experience to businesses that need a website, logo or print done properly. I explain each step as we go, so you're never guessing what happens next.",
  ],
  portfolio: "See my portfolio",
  // Decorative labels on the photo. They restate the hero proof line.
  tags: { top: "16+ years of design", bottom: "Based in Vancouver, BC" },
}

export const productTeams = {
  heading: "Building a product or an app?",
  body: "I'm also a product designer, with 8+ years of UX and UI work in games and software, including EA and ProtoPie. My portfolio shows how I work.",
  cta: "See product work",
  skillsLabel: "What I do for product teams",
  skills: [
    "UX and UI design",
    "Design systems",
    "Interactive prototypes",
    "Framer development",
    "Graphic design and motion",
    "Accessible interfaces",
  ],
}

export const steps: {
  heading: string
  intro: string
  items: { title: string; body: string; image: ImageId }[]
} = {
  heading: "Four steps, no design skills needed.",
  intro: "Tell me what you do. I'll handle the rest and explain each step.",
  items: [
    {
      title: "Tell me about your business",
      body: "Use the form below or email me. A few lines about your business and your customers is enough.",
      image: "step-1",
    },
    {
      title: "We talk it through",
      body: "We meet for about 30 minutes, free, in person or on a call. I ask a few questions about your business and send a clear quote.",
      image: "step-2",
    },
    {
      title: "I get to work",
      body: "I share drafts along the way, with revision rounds included in your quote.",
      image: "step-3",
    },
    {
      title: "Launch",
      body: "Once you're happy, I launch your website or send your files, and show you how to use them.",
      image: "step-4",
    },
  ],
}

export const testimonialsCopy = {
  heading: "What clients say",
  // One short line under the heading (Fernanda, 2026-11-13). Leave empty
  // to show none.
  intro: "",
  // Names for screen readers and the counter under the quote.
  carouselLabel: "Client testimonials",
  previous: "Previous testimonial",
  next: "Next testimonial",
  /** {n} and {total} are filled in: "3 of 9". */
  count: "{n} of {total}",
}

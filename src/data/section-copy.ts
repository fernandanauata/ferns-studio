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
  heading: "Design that helps your business get found and trusted.",
  intro: `I work with small businesses across ${serviceRegion}.`,
  note: "Need it all to feel connected? I can bring your website, branding and print together, and guide you through each decision.",
  items: [
    {
      title: "Websites",
      body: "A clear website your customers find easy to use, on any phone. It shows what you do and how to reach you.",
      image: "icon-websites",
      tone: "sage",
    },
    {
      title: "Logos and branding",
      body: "A logo, colours and fonts that make your business look professional and easy to recognize, on your sign, your cards and online.",
      image: "icon-logos",
      tone: "cream",
    },
    {
      title: "Print and marketing",
      body: "Flyers, brochures, business cards and other printed pieces that match your logo and website, so everything looks like one business.",
      image: "icon-print",
      tone: "sky",
    },
  ],
}

export const recentWork = {
  heading: "Recent work",
  // The words under each card that say it opens more.
  cue: "View project",
  // Dialog labels.
  close: "Close",
  needed: "What was needed",
  delivered: "What I delivered",
  // Shown while a project in projects.ts is not filled in. Not real work:
  // each line says it is a sample, at the length the real text should be.
  sampleBadge: "Sample content",
  sample: {
    title: "Sample project",
    service: "Sample category",
    outcome: "Sample outcome. One medium sentence on what the project delivered or changed.",
    needed:
      "Sample text. Two sentences on what the client or project needed. This is about the length the real text should be.",
    delivered: ["Sample item one", "Sample item two", "Sample item three", "Sample item four"],
    imageAlt: "Sample image. The real project image goes here.",
  },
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
      body: "We talk for about 30 minutes, free. I ask a few questions, suggest what you need, and send a clear quote.",
      image: "step-2",
    },
    {
      title: "I design and build",
      body: "You see it take shape and tell me what to change.",
      image: "step-3",
    },
    {
      title: "You're ready to go",
      body: "Once you're happy, I launch your website or send your files, and show you how to use them.",
      image: "step-4",
    },
  ],
}

export const testimonialsCopy = {
  heading: "Good work. Happy clients.",
  // One short line under the heading (Fernanda, 2026-11-13). Leave empty
  // to show none.
  intro: "A few words from people I've designed for.",
  // Names for screen readers and the counter under the quote.
  carouselLabel: "Client testimonials",
  previous: "Previous testimonial",
  next: "Next testimonial",
  /** {n} and {total} are filled in: "3 of 9". */
  count: "{n} of {total}",
}

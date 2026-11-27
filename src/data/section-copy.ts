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
  draft: true,
  draftBadge: "Draft copy",
  heading: "A real person behind the pixels.",
  intro:
    "I'm Fernanda, a designer based in Vancouver, BC. When you work with me, you talk directly with the person designing your website or logo.",
  more: "More about me",
  close: "Close",
  dialogTitle: "Hi, I'm Fernanda.",
  paragraphs: [
    "I'm a designer based in Vancouver, BC, with 16+ years of design experience. That includes 8+ years of UX and UI work for games and software teams, including EA and ProtoPie.",
    "I bring the same care to small businesses. You talk directly with me from the first conversation to launch, and I explain each step along the way.",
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

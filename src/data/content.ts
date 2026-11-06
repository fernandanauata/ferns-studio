// All page copy in one place. Edit text here; the sections read from it.
// Rules: sentence case, plain words, no dashes of any kind. Buttons start
// with a verb and stay one to three words.

import type { ImageId } from "./images.ts"

export const site = {
  name: "Fernanda Nauata",
  email: "contact@fernandanauata.com",
  portfolioUrl: "https://fernandanauata.com/",
  locality: "Vancouver, BC",
  title: "Web & Logo Designer in Vancouver | Fernanda Nauata",
  description:
    "Websites and logos for small businesses in Vancouver, BC. Clear, easy to use design that helps customers find you. Tell me about your business.",
}

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Plans", href: "#plans" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Questions", href: "#questions" },
]

export const header = {
  cta: "Get in touch",
  skipLink: "Skip to main content",
}

export const hero = {
  eyebrow: "Vancouver designer",
  heading: "Need a website or a logo? I'm a designer right in your neighbourhood.",
  lede: "Websites and logos for small businesses. Clear, easy to use, and made to help customers find you.",
  primaryCta: "Get in touch",
  secondaryCta: "See plans",
  note: "16+ years of design experience. Based in Vancouver, BC.",
}

export const services: {
  heading: string
  items: { title: string; body: string; image: ImageId; tone: "sage" | "cream" }[]
} = {
  heading: "Design that helps your business get found and trusted.",
  items: [
    {
      title: "Websites",
      body: "Clear, easy to use websites that show what you do and make it simple for customers to get in touch.",
      image: "icon-websites",
      tone: "sage",
    },
    {
      title: "Logos and branding",
      body: "A logo and a consistent look, so your business is easy to recognize and feels professional everywhere.",
      image: "icon-logos",
      tone: "cream",
    },
    {
      title: "Print and marketing",
      body: "Flyers, brochures, stationery and other printed pieces that match your brand.",
      image: "icon-print",
      tone: "cream",
    },
    {
      title: "UX and UI design",
      body: "I design how a site or app works and looks, so your customers can find what they need and finish what they came to do.",
      image: "icon-uxui",
      tone: "sage",
    },
  ],
}

export const recentWork = {
  heading: "Recent work",
  intro: "TODO(Fernanda): one line about these projects",
  problemLabel: "Problem",
  deliveredLabel: "What I delivered",
  link: "View project",
}

export const productTeams = {
  heading: "Building a product or an app?",
  body: "I'm also a product designer with 8+ years in UX/UI across games and software, including work at EA and ProtoPie. If you need design for a product, my full portfolio shows how I work.",
  cta: "View portfolio",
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
  heading: "Four steps, no design knowledge needed.",
  intro: "Tell me about your business in plain words. I'll take care of the rest and explain each step as we go.",
  items: [
    {
      title: "Tell me about your business",
      body: "Use the form below or email me. A few lines about what you do and who your customers are is plenty.",
      image: "step-1",
    },
    {
      title: "We talk it through",
      body: "I ask a few questions, suggest what you need, and send you a clear quote.",
      image: "step-2",
    },
    {
      title: "I design and build",
      body: "You see the work come together and give feedback along the way.",
      image: "step-3",
    },
    {
      title: "Launch and handover",
      body: "I launch your website or deliver your files, and show you how to use them.",
      image: "step-4",
    },
  ],
}

// Options for "What do you need" in the contact form. A plan's need must
// match one of these values exactly, so "Request this plan" can preselect it.
export const needOptions = [
  "A new website",
  "A logo and brand look",
  "Both a website and a brand",
  "Print materials",
  "App or product design",
  "Not sure yet",
] as const

export type NeedOption = (typeof needOptions)[number]

// Prices are placeholders until Fernanda sets them. The production build
// fails while "Placeholder", "$XXX" or "$X,XXX" is on the page.
export const plans: {
  heading: string
  sub: string
  placeholderBadge: string
  recommendedBadge: string
  cta: string
  note: string
  items: {
    name: string
    price: string
    bestFor: string
    included: string[]
    turnaround: string
    recommended: boolean
    need: NeedOption
    tone: "sage" | "cream"
  }[]
} = {
  heading: "Pick a starting point. We'll adjust it to fit your business.",
  sub: "Prices are starting prices. The final quote depends on what you need.",
  placeholderBadge: "Placeholder",
  recommendedBadge: "Most common",
  cta: "Request this plan",
  note: "Not sure which one fits? Tell me about your business and I'll suggest one.",
  items: [
    {
      name: "Logo and brand",
      price: "from $XXX CAD",
      bestFor: "TODO(Fernanda): ...",
      included: ["A custom logo in a few versions", "Colours and fonts for your business", "Files ready for print and the web"],
      turnaround: "TODO(Fernanda): ...",
      recommended: false,
      need: "A logo and brand look",
      tone: "cream",
    },
    {
      name: "Website",
      price: "from $X,XXX CAD",
      bestFor: "TODO(Fernanda): ...",
      included: [
        "A clear website that works well on phones",
        "Your hours, location and contact details, easy to find",
        "A short walkthrough so you can update it",
      ],
      turnaround: "TODO(Fernanda): ...",
      recommended: false,
      need: "A new website",
      tone: "sage",
    },
    {
      name: "Website and brand",
      price: "from $X,XXX CAD",
      bestFor: "TODO(Fernanda): ...",
      included: ["Everything in Logo and brand", "Everything in Website", "One consistent look online and in print"],
      turnaround: "TODO(Fernanda): ...",
      recommended: false,
      need: "Both a website and a brand",
      tone: "cream",
    },
  ],
}

export const testimonialsCopy = {
  heading: "What clients say.",
  sub: "Reviews from my freelance work on Freelancer.com. Rated 5.0 across 16 reviews.",
  starsLabel: "5 out of 5 stars",
  profileLink: "See all my reviews on Freelancer.com",
}

export const questions = {
  heading: "Questions.",
  items: [
    {
      q: "Do I need to know anything about design or websites?",
      a: "No. Tell me what your business does and who your customers are. I explain everything in plain language.",
    },
    {
      q: "I already have a website or a logo. Can you help?",
      a: "Yes. Whether you're starting from scratch or ready for a refresh, I can work with what you have.",
    },
    {
      q: "How much does it cost?",
      a: "The plans above show starting prices. After we talk, I send a clear quote based on what you need.",
    },
    {
      q: "Where are you based?",
      a: "I'm in Vancouver, BC, and I focus on small businesses in the area.",
    },
    { q: "Do you ask for a deposit?", a: "TODO(Fernanda): answer" },
    { q: "How many rounds of changes are included?", a: "TODO(Fernanda): answer" },
    { q: "How long does a project take?", a: "TODO(Fernanda): answer" },
    { q: "Who owns the files when we finish?", a: "TODO(Fernanda): answer" },
  ],
}

export const contact = {
  heading: "Tell me about your business.",
  lede: "A few lines is enough. I'll reply with ideas and next steps.",
  // When I reply. Shown under the lede and in the form's ready and sent states.
  replyTime: "TODO(Fernanda): reply time",
  emailIntro: "Prefer email? Write to me at",
  formHeading: "Send me a message",
}

export const form = {
  name: { label: "Name", placeholder: "Alex Chen", error: "Enter your name, so I know who to reply to." },
  business: { label: "Business name", placeholder: "Main Street Bakery" },
  email: {
    label: "Email",
    placeholder: "name@example.com",
    helper: "I only use it to reply to you.",
    errorEmpty: "Enter your email address, like name@example.com.",
    errorInvalid: "Enter an email address, like name@example.com.",
  },
  need: {
    label: "What do you need",
    helper: "Pick the closest one. We can change it later.",
    emptyOption: "Choose one",
  },
  message: {
    label: "Message",
    placeholder: "I run a small bakery and need a simple website with our menu and hours.",
    helper: "What your business does and who your customers are is plenty.",
  },
  honeypot: "Leave this field empty",
  submit: "Send message",
  sending: "Sending message",
  sentHeading: "Message sent",
  sentBody: (name: string, email: string) =>
    `Thanks, ${name}. I'll reply to ${email} with ideas and next steps.`,
  failedBody: `Your message did not send. Check your connection and try again, or email me at ${site.email}.`,
  readyHeading: "Your message is ready",
  readyBody: `This form is not connected to email yet, so nothing was sent. Copy your message and email it to ${site.email}.`,
  readyFieldLabel: "Your message",
  copy: "Copy message",
  copied: `Message copied. Paste it into an email to ${site.email}.`,
  copyFailed: "Copying did not work. Select the text in the box and copy it yourself.",
  openEmail: "Open it in your email app",
  edit: "Edit message",
  subject: "New project enquiry",
}

export const footer = {
  line: "Fernanda Nauata · Vancouver, BC",
  portfolio: "My portfolio",
}

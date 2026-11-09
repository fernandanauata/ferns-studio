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
    "Websites and logos for small businesses in Vancouver, BC, made to help customers find you. Tell me about your business.",
}

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Plans", href: "#plans" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Questions", href: "#questions" },
]

// The way to the contact form. The lines after Testimonials and Questions
// always say this and go to the form.
const formCta = "Tell me about your business"
export const FORM_HREF = "#contact-form"

// The booking page for a free chat, from PUBLIC_BOOKING_URL (an https
// address). Not set yet: Fernanda has no booking page. While it is empty
// nothing on the page mentions or links to booking.
const bookingUrl = (() => {
  const value = (import.meta.env?.PUBLIC_BOOKING_URL ?? "").trim()
  return /^https:\/\/\S+$/.test(value) ? value : null
})()

// The main button: header (tablet and up), hero and the sticky bar on
// phones. With a booking page it says "Book a free chat" and opens that
// page. Without one it keeps the form wording and goes to the form, so the
// label never promises a booking the page cannot make.
export const mainAction: { label: string; href: string } = bookingUrl
  ? { label: "Book a free chat", href: bookingUrl }
  : { label: formCta, href: FORM_HREF }
const mainCta = mainAction.label

export const header = {
  cta: mainCta,
  skipLink: "Skip to main content",
  // Button that opens the section links from 768 to 1279px, where they do
  // not fit on one row with the name and the call to action.
  menu: "Menu",
}

export const hero = {
  eyebrow: "Vancouver designer",
  heading: "Need a website or a logo? I'm a designer right in your neighbourhood.",
  lede: "Custom websites and branding for Vancouver small businesses. I'll guide you from first idea to launch, without the agency hassle.",
  primaryCta: mainCta,
  secondaryCta: "See plans",
  note: "16+ years of design experience. Based in Vancouver, BC.",
}

// Phones only: a bar fixed to the bottom of the screen, hidden while the
// contact form is on screen.
export const stickyCta = { label: mainCta }

// Short lines with a link to the form, after the testimonials and the FAQ.
export const ctaLines = {
  afterTestimonials: { lead: "Ready to start?", link: formCta },
  afterQuestions: { lead: "Still unsure?", link: formCta },
}

export const services: {
  heading: string
  /** One line under the cards. */
  note: string
  items: { title: string; body: string; image: ImageId; tone: "sage" | "cream" | "sky" }[]
} = {
  heading: "Design that helps your business get found and trusted.",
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
  intro: "TODO(Fernanda): one line about these projects",
  problemLabel: "Problem",
  deliveredLabel: "What I delivered",
  // Every card is a link with this visible label.
  link: "See the project",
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

// Radio cards for "What do you need" in the contact form. A plan's need must
// match one of these values exactly, so "Request this plan" can preselect it.
export const needOptions = ["Logo", "Website", "Logo and website", "Print", "App or product design", "Not sure"] as const

export type NeedOption = (typeof needOptions)[number]

// Radio cards for the optional "Budget" question in the contact form.
export const budgetOptions = [
  "Under $1,000",
  "$1,000 to $2,500",
  "$2,500 to $4,000",
  "$4,000 to $6,000",
  "$6,000 and up",
  "Not sure yet",
] as const

export type BudgetOption = (typeof budgetOptions)[number]

// Starting prices in CAD, Fernanda's own (2026-11-09). Each price is set
// once, as a number in plans.items (startingPrice), and every place on the
// page that shows it reads it from there: the plan cards and the cost answer
// in Questions.

/** 2400 becomes "$2,400 CAD". */
export function formatPrice(amount: number): string {
  return `$${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} CAD`
}

/** ["a", "b", "c"] becomes "a, b and c". */
function listInWords(parts: string[]): string {
  return parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`
}

export const plans: {
  heading: string
  sub: string
  bestValueBadge: string
  /** Name of the one plan that shows the "Best value" badge, or null for none. */
  bestValue: string | null
  cta: string
  turnaroundLead: string
  /** One line under the cards. */
  extras: string
  note: { lead: string; link: string }
  items: {
    name: string
    /** Starting price in CAD. The only place it is set. */
    startingPrice: number
    bestFor: string
    included: string[]
    /** Estimated length, such as "2 to 3 weeks". The card and the "How long" answer read it. */
    turnaround: string
    need: NeedOption
    tone: "sage" | "cream"
  }[]
} = {
  heading: "Pick a starting point. I'll adjust it to fit your business.",
  sub: "These are starting prices. Your quote depends on what you need.",
  bestValueBadge: "Best value",
  bestValue: "Website and brand",
  cta: "Request this plan",
  /** Before each plan's turnaround on its card: "Takes about 2 to 3 weeks". */
  turnaroundLead: "Takes about",
  extras: "Every project starts with a clear scope and quote, so you know what to expect before we begin. Flyers, brochures and extra pages are priced separately.",
  note: { lead: "Not sure which one fits?", link: "Tell me about your business. I'll suggest one." },
  items: [
    {
      name: "Logo and brand",
      startingPrice: 950,
      bestFor: "A recognizable identity for your business.",
      included: [
        "2 initial logo concepts",
        "Primary and secondary logo variations",
        "Colour palette and typography",
        "Final files for web and print",
        "Mini brand guide",
      ],
      turnaround: "2 to 3 weeks",
      need: "Logo",
      tone: "cream",
    },
    {
      name: "Website",
      startingPrice: 2400,
      bestFor: "A professional website that works for your business.",
      included: [
        "Up to 5 pages",
        "Custom visual design",
        "Mobile responsive layout",
        "Contact form",
        "Basic on page SEO",
        "Launch and handover",
      ],
      turnaround: "3 to 5 weeks",
      need: "Website",
      tone: "sage",
    },
    {
      name: "Website and brand",
      startingPrice: 3100,
      bestFor: "Everything you need to launch with a consistent look and feel.",
      included: ["Everything in Logo and brand", "The 5 page website, with your brand applied consistently"],
      turnaround: "4 to 6 weeks",
      need: "Logo and website",
      tone: "cream",
    },
  ],
}

export const testimonialsCopy = {
  heading: "What my clients say.",
}

export const questions = {
  heading: "Questions.",
  items: [
    {
      q: "Do I need to know anything about design or websites?",
      a: "No. Tell me about your business and I'll explain each step in plain words.",
    },
    {
      q: "I already have a website or a logo. Can you help?",
      a: "Yes. I can work with what you have, or start from scratch.",
    },
    {
      q: "How much does it cost?",
      a: `The plans above start at ${listInWords(
        plans.items.map((plan) => `${formatPrice(plan.startingPrice)} for ${plan.name}`),
      )}. After we talk, I send a clear quote for what you need. Print production, photography and copywriting are quoted separately.`,
    },
    {
      q: "Who pays for the domain, hosting and other subscriptions?",
      a: "You do, on your own card, so the accounts are always yours. We decide in our first conversations who sets them up. If I set them up, there's a setup fee and I hand you every login. If you set them up, I'll need access in time to connect your website before launch.",
    },
    {
      q: "Where are you based?",
      a: "I'm in Vancouver, BC, and I focus on small businesses in the area.",
    },
    {
      q: "Do you ask for a deposit?",
      a: "Yes. I ask for 50% to start. The rest is due before I deliver the final files or launch your website.",
    },
    // Blocked: rounds for Website and for Website and brand are not set yet.
    // Logo and brand includes 2 rounds (Fernanda, 2026-11-09).
    { q: "How many rounds of changes are included?", a: "TODO(Fernanda): answer" },
    {
      q: "How long does a project take?",
      a: `It depends on the plan: about ${listInWords(
        plans.items.map((plan) => `${plan.turnaround} for ${plan.name}`),
      )}. These are estimates and assume I get your feedback and content on time.`,
    },
    {
      q: "Who owns the files when we finish?",
      a: "You do, once the final invoice is paid. You get the final design files and ownership of the original work. This does not cover third party fonts, stock assets or platform licences.",
    },
  ],
}

export const contact = {
  heading: "Tell me about your business.",
  lede: "A few lines is enough. I'll reply with ideas and next steps.",
  // When I reply. Shown under the lede and in the form's ready and sent states.
  replyTime: "TODO(Fernanda): reply time",
  emailIntro: "Or email me at",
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
  },
  budget: {
    label: "Budget (optional)",
    // The line in the composed message: "Budget: $1,000 to $2,500".
    summaryLabel: "Budget",
  },
  message: {
    label: "Message",
    placeholder: "I run a small bakery and need a simple website with our menu and hours.",
    helper: "Say what you do and who your customers are.",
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

// Edit the site title, navigation, hero, shared buttons and footer here.

const serviceAreas = ["Greater Vancouver", "Fraser Valley"] as const
const [greaterVancouver, fraserValley] = serviceAreas
export const serviceRegion = `${greaterVancouver} and the ${fraserValley}`

export const site = {
  name: "Studio Ferns",
  owner: "Fernanda Nauata",
  email: "hello@studioferns.ca",
  portfolioUrl: "https://fernandanauata.com/",
  locality: "Vancouver, BC",
  title: "Studio Ferns | Websites and Brands in Vancouver",
  description: "Studio Ferns is a Vancouver design studio for websites and brands. You'll work with me from the first call to launch.",
}

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Prices", href: "#plans" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Questions", href: "#questions" },
]

// The way to the contact form. The lines after Testimonials and Questions
// always say this and go to the form.
const formCta = "Tell me about your business"
export const FORM_HREF = "#contact-form"

// The booking page for a free chat, from PUBLIC_BOOKING_URL (an https
// address). Not used: the page is email only (Fernanda, 2026-11-26). While it is empty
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
  // Accessible name for the hamburger button.
  menu: "Menu",
}

export const hero: {
  eyebrow?: string
  heading: string
  lede: string
  primaryCta: string
  secondaryCta: string
  note: string
} = {
  heading: "Websites and brands, well designed.",
  lede: "You work with me directly, from the first call to launch. Based in Vancouver, working with clients anywhere.",
  primaryCta: mainCta,
  secondaryCta: "See plans",
  note: "16+ years designing for brands and games.",
}

// Phones only: a bar fixed to the bottom of the screen, hidden while the
// contact form is on screen.
export const stickyCta = { label: mainCta }

// Short lines with a link to the form, after the testimonials and the FAQ.
export const ctaLines = {
  afterTestimonials: { lead: "Ready to start?", link: formCta },
  afterQuestions: { lead: "Still unsure?", link: formCta },
}

// The privacy page's address. The footer and the form notice link here.
export const PRIVACY_HREF = "/privacy"

export const footer = {
  portfolio: "My portfolio",
  copyrightMark: "©",
  creditIntro: "Designed and built by me, with help from",
  birds: "two little birds",
  privacy: "Privacy",
}

// Edit plan names, starting prices, timing and included services here.
import { packageIds } from "./package-ids.mjs"

// Starting prices in CAD, Fernanda's own (2026-11-09). Each price is set
// once, as a number in plans.items (startingPrice), and every place on the
// page that shows it reads it from there: the plan cards and the cost answer
// in Questions.

/** 2400 becomes "$2,400 CAD". */
export function formatPrice(amount: number): string {
  return `$${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",")} CAD`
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
    id: string
    name: string
    /** Starting price in CAD. The only place it is set. */
    startingPrice: number
    bestFor: string
    included: string[]
    /** Estimated length, such as "2 to 3 weeks". The card and the "How long" answer read it. */
    turnaround: string
    /** What "Request this plan" tells the contact form: the line "Asking about: Website". */
    need: string
    tone: "sage" | "cream" | "blush"
  }[]
} = {
  heading: "Packages and prices",
  sub: "These are starting prices. Your quote depends on what you need.",
  bestValueBadge: "Save $250",
  bestValue: null,
  cta: "Ask about this package",
  /** Before each plan's turnaround on its card: "Takes about 2 to 3 weeks". */
  turnaroundLead: "Takes about",
  extras: "Your quote shows what's included before we begin. Flyers, brochures and extra pages are priced separately.",
  note: { lead: "Not sure which one fits?", link: "Tell me about your business. I'll suggest one." },
  items: [
    {
      id: packageIds.logoAndBrand,
      name: "Logo and brand",
      startingPrice: 950,
      bestFor: "A logo, colours and fonts you can use on everything.",
      included: [
        "2 initial logo concepts",
        "Primary and secondary logo variations",
        "Colour palette and typography",
        "Final files for web and print",
        "Mini brand guide",
      ],
      turnaround: "2 to 3 weeks",
      need: "Logo and branding",
      tone: "cream",
    },
    {
      id: packageIds.website,
      name: "Website",
      startingPrice: 2400,
      bestFor: "A site that works on phones and tells customers what you do and how to reach you.",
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
      id: packageIds.websiteAndBrand,
      name: "Website and brand",
      startingPrice: 3100,
      bestFor: "Your logo, brand and website, designed together.",
      included: ["Everything in Logo and brand", "The 5 page website, with your brand applied consistently"],
      turnaround: "4 to 6 weeks",
      need: "Website and branding",
      tone: "blush",
    },
  ],
}

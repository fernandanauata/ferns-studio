// Projects for "Recent work". Each card opens a preview dialog.
//
// Fill in every field with the real project before launch, and replace the
// sample artwork and add its alt text in images.ts. While a field is empty
// the page shows clearly labelled sample text from recentWork.sample in
// section-copy.ts, and the dialog carries a "Sample content" badge. The
// production build stops on any project that is not complete.
//
// The cards sit in a carousel in this order, so put the strongest first:
// most visitors only see the first two or three. Add a project by adding an
// entry here and its cover in images.ts; the carousel grows on its own.
// Tones cycle cream, sage, sky so neighbouring cards differ.
//
// Length guide, so the cards stay the same height without padding:
//   title     one line on the card: up to 22 characters
//   services  one to three categories, the main one first: Websites,
//             Branding, Print (one row of badges on a phone card)
//   outcome   one medium sentence: 60 to 110 characters
//   needed    about two sentences
//   delivered about four short items
// The build reports a title or outcome that is over its limit.

import type { ImageId } from "./images.ts"

export const projectLimits = { title: 22, outcome: 110 } as const

export interface Project {
  /** Used in the dialog's id. Lowercase, no spaces. */
  id: string
  /** A short display title, not the full project name. */
  title: string
  /** Full title for the dialog when the card title is shortened. */
  dialogTitle?: string
  /** The categories shown as badges, the main one first: Websites,
   *  Branding, Print. One to three (Fernanda, 2026-11-26). */
  services: string[]
  /** One sentence about what the project delivered or changed. */
  outcome: string
  /** Dialog: what the client or project needed. About two sentences. */
  needed: string
  /** Dialog: what I designed or delivered. About four short items. */
  delivered: string[]
  /** Optional attribution for the card and its dialog. */
  credit?: { card: string; dialog: string }
  /** Dialog, optional: a real destination, such as the live website. */
  link?: { label: string; href: string }
  image: ImageId
  tone: "sage" | "cream" | "sky"
}

export const projects: Project[] = [
  {
    id: "led-therapy",
    title: "LED Light Therapy",
    services: ["Websites", "Branding", "Print"],
    outcome:
      "A website and marketing materials that make light therapy approachable and easy to understand.",
    needed:
      "The business needed a cohesive digital and print presence to explain its light therapy offering. The materials needed to make technical information approachable while establishing a professional and trustworthy visual identity.",
    delivered: [
      "Responsive website design",
      "Brand visual direction and applications",
      "Educational brochure design",
      "Promotional graphics and marketing materials",
    ],
    image: "project-led-therapy",
    tone: "cream",
  },
  {
    id: "fourburgers",
    title: "FourBurgers & FourCafé",
    services: ["Print", "Branding"],
    outcome:
      "A playful food brand carried across packaging, menus and a full food truck wrap.",
    needed:
      "FourBurgers and FourCafé needed a recognizable visual identity that connected their food and beverage offerings under a consistent brand language. The identity needed to feel energetic and approachable while adapting to different customer facing formats.",
    delivered: [
      "Logo and visual identity system",
      "Branded food packaging and wrapping",
      "Menu and editorial brochure design",
      "Food truck branding and vehicle graphics",
    ],
    image: "project-fourburgers",
    tone: "sage",
  },
  {
    id: "greenscene",
    title: "GreenScene Agritek",
    services: ["Branding", "Websites", "Print"],
    outcome:
      "One brand across website, print and social, making sustainable agricultural technology easy to explain.",
    needed:
      "GreenScene needed a professional visual presence to communicate its innovative animal bedding recycling solution. The business needed to simplify complex environmental information while building credibility with agricultural and equestrian audiences.",
    delivered: [
      "Brand identity and visual guidelines",
      "Responsive website design",
      "Promotional brochures and branded stationery",
      "Marketing graphics and social media assets",
    ],
    image: "project-greenscene",
    tone: "sky",
  },
  {
    id: "big-win",
    title: "The Big Win",
    services: ["Websites"],
    outcome:
      "A Lunar New Year giveaway campaign with a bilingual landing page for desktop and mobile.",
    needed:
      "Fraser Valley Specialty Poultry needed a culturally relevant Lunar New Year campaign that would attract attention and encourage engagement across its social media channels. The experience needed to communicate giveaway participation clearly while maintaining a consistent campaign identity.",
    delivered: [
      "Campaign visual identity",
      "Promotional landing page design",
      "Desktop and mobile design layouts",
      "Digital advertising and promotional graphics",
    ],
    image: "project-big-win",
    tone: "cream",
    credit: {
      card: "Campaign identity and WordPress implementation for In Suits Marketing.",
      dialog: "For In Suits Marketing, I created The Big Win campaign identity, led art direction, wrote the English copy, built the giveaway page in WordPress, and created marketing visuals and social media images. Localization was handled separately.",
    },
  },
  {
    id: "cardero",
    title: "Cardero Clothing",
    services: ["Branding", "Print"],
    outcome:
      "A clothing identity that works across apparel, labels, packaging and retail.",
    needed:
      "Cardero Clothing needed a recognizable brand identity that communicated sophistication and quality. The identity needed to remain consistent across clothing, packaging and different brand applications.",
    delivered: [
      "Logo and symbol design",
      "Colour palette and visual direction",
      "Horizontal and stacked logo variations",
      "Clothing labels and branded packaging applications",
    ],
    image: "project-cardero",
    tone: "sage",
  },
  {
    id: "fraser-valley",
    title: "FV Specialty Poultry",
    dialogTitle: "Fraser Valley Specialty Poultry",
    services: ["Websites", "Branding", "Print"],
    outcome:
      "A Chinese language website and adapted brand helping a local food producer reach new audiences.",
    needed:
      "Fraser Valley Specialty Poultry wanted to expand its presence within the Chinese speaking community in British Columbia. The project required adapting the company's existing visual identity and communications to better connect with this audience while maintaining brand recognition.",
    delivered: [
      "Chinese language website design",
      "Brand identity adaptation",
      "Bilingual promotional materials",
      "Print, packaging and vehicle graphics",
    ],
    image: "project-fraser-valley",
    tone: "sky",
  },
  {
    id: "inthink",
    title: "InThink Group",
    services: ["Branding"],
    outcome:
      "A flexible identity that links one central brand to its sub brands and merchandise.",
    needed:
      "InThink needed a flexible visual identity that could accommodate different brand extensions while maintaining a consistent appearance. The identity needed to work across multiple formats and branded applications.",
    delivered: [
      "Central brand identity",
      "Primary and stacked logo variations",
      "Sub brand identity system",
      "Branded merchandise applications",
    ],
    image: "project-inthink",
    tone: "cream",
  },
]

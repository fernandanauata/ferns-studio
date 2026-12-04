// The images in each project's dialog (Fernanda, 2026-11-26). The first one
// is the card's cover at full size; the rest follow in the order of the
// numbered files in image-sources/DONE/<project>/.
//
// Every entry is a 4:3 WebP at 1200 × 900 (the sources are 1400 × 1050, so
// nothing is cropped or stretched) plus a 320 × 240 thumbnail. Make them
// with `node scripts/export-gallery.mjs` after adding or changing an entry
// here: it reads `source` and writes public/images/work/<project>-<n>.webp
// and <project>-<n>-thumb.webp, each under 150 KB.
//
// title: a short name, shown under the image and read out on its thumbnail.
// alt:   what the image shows. The cover's comes from images.ts.
// Titles and alt text approved by Fernanda on 2026-11-26.
// No dashes of any kind in either.
//
// Left out on purpose:
//   The Big Win 01 and FourBurgers 02 are the same files as their covers.
//   InThink 01 is the cover logo again with a label.
//   GreenScene 04 (social media graphics) has "Lorem ipsum" text in one
//   post. Fernanda decided to leave it out (2026-11-26).

import { images, type ImageId } from "./images.ts"

export const galleryImage = { width: 1200, height: 900 } as const
export const galleryThumb = { width: 320, height: 240 } as const

export interface GalleryEntry {
  /** Path inside image-sources/DONE/. */
  source: string
  title: string
  alt: string
}

const cover = (image: ImageId, source: string): GalleryEntry => ({
  source,
  title: "Overview",
  alt: images[image].alt,
})

/** Keyed by the project id in projects.ts. */
export const galleries: Record<string, GalleryEntry[]> = {
  "led-therapy": [
    cover("project-led-therapy", "LED Quantum Light Therapy/Cover.png"),
    {
      source: "LED Quantum Light Therapy/01 — Website Design.png",
      title: "Website design",
      alt: "LED Quantum Light Therapy homepage on a desktop monitor: a navy banner reading #BringTheBalanceBack, then mint green sections for pain relief and looking younger.",
    },
    {
      source: "LED Quantum Light Therapy/02 — Brand Presentation Poster.png",
      title: "Brand presentation poster",
      alt: "Poster hung against navy, showing the LED Quantum Light Therapy logo above the website on a desk monitor, a brochure and a business card.",
    },
    {
      source: "LED Quantum Light Therapy/03 — Trifold Brochure.png",
      title: "Trifold brochure",
      alt: "Trifold brochure in navy, cream and blue, open and closed, with panels on the science, therapeutic and aesthetic services, and a list of benefits.",
    },
  ],
  fourburgers: [
    cover("project-fourburgers", "FourBurgers/Cover.png"),
    {
      source: "FourBurgers/01 — Logo & Brand Pattern.png",
      title: "Logo and brand pattern",
      alt: "FourBurgers logo in purple and green script with a yellow swoosh, on yellow patterned with burger, fries and drink icons.",
    },
    {
      source: "FourBurgers/03 — Burger Menu Brochure.png",
      title: "Burger menu brochure",
      alt: "Open menu brochure: a large burger photo on the left page and a yellow Burger Menu page listing four burgers on the right.",
    },
    {
      source: "FourBurgers/04 — Food Truck Brochure Spread.png",
      title: "Food truck brochure spread",
      alt: "Open yellow brochure spread titled Food Truck, with the branded FourBurgers truck across both pages.",
    },
    {
      source: "FourBurgers/05 — Food Truck Wrap.png",
      title: "Food truck wrap",
      alt: "Yellow food truck wrapped in FourBurgers branding, with the logo on the side panel and above the windscreen.",
    },
  ],
  greenscene: [
    cover("project-greenscene", "GreenScene/Cover.png"),
    {
      source: "GreenScene/01 — Website Design.png",
      title: "Website design",
      alt: "GreenScene website as a full homepage and on a desktop monitor, with horses grazing on green hills under a large globe.",
    },
    {
      source: "GreenScene/02 — Brochure & Letterhead.png",
      title: "Brochure and letterhead",
      alt: "GreenScene print pieces: a racehorse poster reading “Join us in the race for a zero waste world”, a folded brochure with infographics, and a letterhead.",
    },
    {
      source: "GreenScene/03 — Brand Infographics.png",
      title: "Brand infographics",
      alt: "Two GreenScene infographics in green and slate: an arrow turning knowledge, environment and technology into care, respect and accountability, and a row of labelled circles.",
    },
    {
      source: "GreenScene/05 — Valentine's Day Campaign.png",
      title: "Valentine's Day campaign",
      alt: "GreenScene Valentine's Day card: hands pulling a note reading “Thank you for doing something” from a green envelope.",
    },
  ],
  "big-win": [
    cover("project-big-win", "FVSP — The Big Win/Cover.png"),
    {
      source: "FVSP — The Big Win/02 — Campaign Key Visual.png",
      title: "Campaign key visual",
      alt: "The Big Win key visual: large gold lettering on red, with Chinese text announcing a New Year prize draw.",
    },
  ],
  cardero: [
    cover("project-cardero", "Cardero Clothing/Cover.png"),
    {
      source: "Cardero Clothing/01 — Logo Construction & Color Palette.png",
      title: "Logo construction and palette",
      alt: "Cardero logo construction: a pocket square plus the letter C form the diamond mark, beside a navy, cream, burgundy and taupe palette over a tweed jacket and wristwatch.",
    },
    {
      source: "Cardero Clothing/02 — Logo Lockups.png",
      title: "Logo lockups",
      alt: "Cardero Clothing logo in stacked and horizontal versions, cream on navy inside a thin frame.",
    },
    {
      source: "Cardero Clothing/03 — Logo Color Variations.png",
      title: "Logo colour variations",
      alt: "Horizontal Cardero Clothing logo in four colourways: navy, black, cream and taupe.",
    },
    {
      source: "Cardero Clothing/04 — Packaging & Apparel Branding.png",
      title: "Packaging and apparel",
      alt: "Cardero branding on a navy shopping bag, a black hanger, and a navy shirt with a Cardero size XL neck label.",
    },
  ],
  "fraser-valley": [
    cover("project-fraser-valley", "Fraser Valley Specialty Poultry/Cover.png"),
    {
      source: "Fraser Valley Specialty Poultry/01 — Website & Print Overview.png",
      title: "Website and print",
      alt: "Fraser Valley Specialty Poultry website in Chinese on a desktop monitor and phone, beside a notepad with a hand drawn chicken.",
    },
    {
      source: "Fraser Valley Specialty Poultry/02 — Vehicle Wrap Specifications.png",
      title: "Vehicle wrap specifications",
      alt: "Vehicle wrap specifications for a white van, back and right side, with FVSP.ca, roast chicken artwork, and measurements in centimetres and inches.",
    },
    {
      source: "Fraser Valley Specialty Poultry/03 — Retractable Banner.png",
      title: "Retractable banner",
      alt: "Retractable banner with the Fraser Valley Specialty Poultry logo, the web address, hands holding a packaged chicken, and “Family Farmed, Inspected and Safe” in English and Chinese.",
    },
    {
      source: "Fraser Valley Specialty Poultry/04 — Valentine's Day Campaign.png",
      title: "Valentine's Day campaign",
      alt: "Valentine's Day post: roast chicken legs on a plate of vegetables, with steam rising in a heart shape above the Fraser Valley Specialty Poultry logo.",
    },
  ],
  inthink: [
    cover("project-inthink", "InThink Group/Cover.png"),
    {
      source: "InThink Group/02 — Stacked Logo.png",
      title: "Stacked logo",
      alt: "Stacked InThink Group logo: an IN monogram inside a square above the word Group, light grey on navy.",
    },
    {
      source: "InThink Group/03 — Marketing Sub-brand.png",
      title: "Marketing sub brand",
      alt: "InThink Marketing wordmark, a sub brand, in cream on teal.",
    },
    {
      source: "InThink Group/04 — Branded Mug.png",
      title: "Branded mug",
      alt: "White mug printed with the stacked InThink Group logo, on a dark background.",
    },
  ],
}

/** Where entry n (0 based) of a project's gallery is served. */
export function galleryPaths(projectId: string, n: number) {
  const base = `/images/work/${projectId}-${n + 1}`
  return { src: `${base}.webp`, thumb: `${base}-thumb.webp` }
}

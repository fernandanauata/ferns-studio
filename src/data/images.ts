// Every image on the page. Each slot renders a dashed placeholder until its
// src is set. To swap in the artwork, put the file in public/images/ and set
// src to its path, such as "/images/hero-shop.webp". Nothing else changes:
// width and height keep the space reserved, so the page does not shift.
//
// alt: what the image shows, for people who cannot see it. Decorative images
// (the text next to them already says it) keep alt "".

export interface ImageSlot {
  id: string
  src: string | null
  alt: string
  width: number
  height: number
}

const slots = [
  {
    id: "hero-shop",
    src: "/images/hero-shop.webp",
    alt: "Illustration of a small neighbourhood shop with an awning and a laptop out front.",
    width: 900,
    height: 1200,
  },
  { id: "hero-parrotlet", src: "/images/hero-parrotlet.webp", alt: "", width: 300, height: 380 },
  { id: "hero-evergreen", src: "/images/hero-evergreen.webp", alt: "", width: 256, height: 384 },
  { id: "icon-websites", src: "/images/icon-websites.webp", alt: "", width: 256, height: 256 },
  { id: "icon-logos", src: "/images/icon-logos.webp", alt: "", width: 256, height: 256 },
  { id: "icon-print", src: "/images/icon-print.webp", alt: "", width: 256, height: 256 },
  { id: "step-1", src: "/images/step-1.webp", alt: "", width: 192, height: 192 },
  { id: "step-2", src: "/images/step-2.webp", alt: "", width: 192, height: 192 },
  { id: "step-3", src: "/images/step-3.webp", alt: "", width: 192, height: 192 },
  { id: "step-4", src: "/images/step-4.webp", alt: "", width: 192, height: 192 },
  {
    id: "project-1",
    src: "/images/project-1.webp",
    alt: "",
    width: 640,
    height: 480,
  },
  {
    id: "project-2",
    src: "/images/project-2.webp",
    alt: "",
    width: 640,
    height: 480,
  },
  {
    id: "project-3",
    src: "/images/project-3.webp",
    alt: "",
    width: 640,
    height: 480,
  },
  // Fernanda's portrait for the About section and its dialog. Converted
  // from image-sources/about-portrait.png (800 × 1000, WebP quality 90).
  // The section crops it by screen width with object-fit: see .about__photo
  // in src/styles/site.ts.
  {
    id: "about-portrait",
    src: "/images/about-portrait.webp",
    alt: "Fernanda Nauata smiling over her shoulder, with long dark wavy hair and a cream jacket.",
    width: 800,
    height: 1000,
  },
  {
    id: "product-browser",
    src: "/images/product-browser.webp",
    alt: "An angled browser window showing a simple website layout.",
    width: 960,
    height: 720,
  },
  { id: "product-cursor", src: "/images/product-cursor.webp", alt: "", width: 240, height: 240 },
  { id: "product-shapes", src: "/images/product-shapes.webp", alt: "", width: 400, height: 280 },
  {
    id: "og-image",
    src: "/images/og-image.jpg",
    alt: "Illustration of a woman beside a computer screen showing a website.",
    width: 1200,
    height: 630,
  },
  { id: "footer-mountains", src: "/images/footer-mountains.webp", alt: "", width: 240, height: 160 },
  // A 32px PNG for now (Fernanda, 2026-11-09). Swap to "/favicon.svg" if an SVG arrives.
  { id: "favicon", src: "/favicon-32.png", alt: "", width: 32, height: 32 },
] as const satisfies readonly ImageSlot[]

export type ImageId = (typeof slots)[number]["id"]

export const images: Record<ImageId, ImageSlot> = Object.fromEntries(
  slots.map((slot) => [slot.id, slot]),
) as Record<ImageId, ImageSlot>

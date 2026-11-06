# Image files

Finished images for the page live here, served as is at `/images/<file>`.
The full guide, with where each size comes from, is `IMAGES.md` at the
project root. This README and `.gitkeep` are removed from the build output.

| Slot | Section | Shown at 1280 / 768 / 360px | Largest shown | Export (w × h) | Ratio | Format | Transparent | Max size | File and `src` | Alt now | Alt when the art arrives |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `hero-shop` | Hero | 271×361 / 178×237 / 230×306 | 515×686 at 767px | 1050 × 1400 | 3:4 | WebP with alpha | Yes, sits on the hero gradient | 150 KB (it becomes the LCP image) | `public/images/hero-shop.webp`, `src: "/images/hero-shop.webp"` | "Illustration of a small neighbourhood shop with a bright new sign over the door." | Check it matches the final art; change it if not |
| `hero-parrotlet` | Hero | 98×124 / 64×81 / 83×105 | 185×235 at 767px | 375 × 475 | 15:19 | WebP with alpha | Yes, overlaps the shop and the gradient | 40 KB | `public/images/hero-parrotlet.webp`, `src: "/images/hero-parrotlet.webp"` | `""` (decorative) | Keep `""` unless the bird carries meaning |
| `icon-websites` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes, sits on sage and cream cards | 20 KB | `public/images/icon-websites.webp`, `src: "/images/icon-websites.webp"` | `""` (the card title says it) | Keep `""` |
| `icon-logos` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/icon-logos.webp`, `src: "/images/icon-logos.webp"` | `""` | Keep `""` |
| `icon-print` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/icon-print.webp`, `src: "/images/icon-print.webp"` | `""` | Keep `""` |
| `icon-uxui` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/icon-uxui.webp`, `src: "/images/icon-uxui.webp"` | `""` | Keep `""` |
| `project-1` | Recent work | 294×221 / 290×218 / 278×209 | 685×514 at 767px | 1400 × 1050 | 4:3 | WebP (lossy) | No, the card clips its corners | 120 KB | `public/images/project-1.webp`, `src: "/images/project-1.webp"` | "TODO(Fernanda): describe what the project 1 image shows" | Must change: describe what the image shows. The build fails until it does |
| `project-2` | Recent work | 294×221 / 290×218 / 278×209 | 685×514 at 767px | 1400 × 1050 | 4:3 | WebP (lossy) | No | 120 KB | `public/images/project-2.webp`, `src: "/images/project-2.webp"` | "TODO(Fernanda): describe what the project 2 image shows" | Must change |
| `project-3` | Recent work | 294×221 / 290×218 / 278×209 | 685×514 at 767px | 1400 × 1050 | 4:3 | WebP (lossy) | No | 120 KB | `public/images/project-3.webp`, `src: "/images/project-3.webp"` | "TODO(Fernanda): describe what the project 3 image shows" | Must change |
| `product-teams` | Product teams | 514×386 / 337×252 / 328×246 | 735×551 at 767px | 1480 × 1110 | 4:3 | WebP with alpha | Yes, sits on the pale sage section | 120 KB | `public/images/product-teams.webp`, `src: "/images/product-teams.webp"` | "Illustration of app screens and interface parts laid out side by side." | Check it matches the final art |
| `step-1` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes, sits on the page background | 20 KB | `public/images/step-1.webp`, `src: "/images/step-1.webp"` | `""` (the step title says it) | Keep `""` |
| `step-2` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/step-2.webp`, `src: "/images/step-2.webp"` | `""` | Keep `""` |
| `step-3` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/step-3.webp`, `src: "/images/step-3.webp"` | `""` | Keep `""` |
| `step-4` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/step-4.webp`, `src: "/images/step-4.webp"` | `""` | Keep `""` |
| `og-image` | Social preview (not on the page) | Not shown on the page | 1200×630 in link previews | 1200 × 630 | 40:21 (1.91:1) | JPG | No, link previews drop transparency | 300 KB | `public/images/og-image.jpg`, `src: "/images/og-image.jpg"` | "Fernanda Nauata, web and logo designer in Vancouver, BC." | Change it to describe what the image shows, if it differs |
| `favicon` | Browser tab (not on the page) | Not shown on the page | 16 to 32px in tabs | SVG (square artboard) | 1:1 | SVG | Yes, can be transparent | 5 KB | `public/favicon.svg`, `src: "/favicon.svg"` | `""` | Keep `""` |
| (no slot) 32px favicon | Browser tab fallback | Not shown on the page | 32×32 | 32 × 32 | 1:1 | PNG | Yes | 5 KB | `public/favicon-32.png` | none | Linked from the page head automatically once the file is in `public/` |
| (no slot) Apple touch icon | iPhone home screen | Not shown on the page | 180×180 | 180 × 180 | 1:1 | PNG | No: iOS fills transparent areas with black, so use a solid background | 30 KB | `public/apple-touch-icon.png` | none | iOS finds it at this exact path without a `<link>` |

The favicon files (`favicon.svg`, `favicon-32.png`, `apple-touch-icon.png`)
go one level up, in `public/`.

## Naming

Lowercase, hyphens, no spaces. The file name is the slot id plus the
extension, such as `hero-shop.webp`. No `-final` or `-v2`: replace the file.

## Colour

sRGB, 8 bit, metadata stripped. Keep each slot's exact aspect ratio.

## Swap a placeholder

1. Save the file here with the name from the table.
2. In `src/data/images.ts`, set the slot's `src`, such as
   `src: "/images/hero-shop.webp"`. Nothing else changes, except alt text
   the table says to change.
3. `npm run build:preview`, then `npm run preview`, and look at the page.

Nothing is converted at build time: export WebP (with alpha where the table
says so) and JPG for `og-image`.

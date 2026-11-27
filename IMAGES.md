# Images to make

Every image slot on the page, measured in the browser (layout size in CSS
pixels, with headless Chrome from 320 to 1920px wide). The slot list lives in
`src/data/images.ts`; each slot renders through
`src/components/ImagePlaceholder.tsx`.

Most slots are largest at 767px, the widest phone layout, where cards and
pictures run the full width of the screen. Desktop shows them smaller. Export
sizes are 2× the largest size, rounded up to the slot's exact aspect ratio.

## The table

| Slot | Section | Shown at 1280 / 768 / 360px | Largest shown | Export (w × h) | Ratio | Format | Transparent | Max size | File and `src` | Alt now | Alt when the art arrives |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `hero-shop` | Hero | 271×361 / 178×237 / 230×306 | 515×686 at 767px | 1050 × 1400 | 3:4 | WebP with alpha | Yes, sits on the hero gradient | 150 KB (it becomes the LCP image) | `public/images/hero-shop.webp`, `src: "/images/hero-shop.webp"` | "Illustration of a small neighbourhood shop with an awning and a laptop out front." | Done 2026-11-09, matches the art |
| `hero-parrotlet` | Hero | 98×124 / 64×81 / 83×105 | 185×235 at 767px | 375 × 475 | 15:19 | WebP with alpha | Yes, overlaps the shop and the gradient | 40 KB | `public/images/hero-parrotlet.webp`, `src: "/images/hero-parrotlet.webp"` | `""` (decorative) | Keep `""` unless the bird carries meaning |
| `hero-evergreen` | Hero | 76×114 / 49×73 / 61×92 | 128×192 at 767px | 256 × 384 | 2:3 | WebP with alpha | Yes | 40 KB | `public/images/hero-evergreen.webp`, `src: "/images/hero-evergreen.webp"` | `""` (decorative) | Keep `""` |
| `icon-websites` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes, sits on sage and cream cards | 20 KB | `public/images/icon-websites.webp`, `src: "/images/icon-websites.webp"` | `""` (the card title says it) | Keep `""` |
| `icon-logos` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/icon-logos.webp`, `src: "/images/icon-logos.webp"` | `""` | Keep `""` |
| `icon-print` | Services | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/icon-print.webp`, `src: "/images/icon-print.webp"` | `""` | Keep `""` |
| `project-led-therapy` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-led-therapy.webp`, `src: "/images/project-led-therapy.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `project-fourburgers` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-fourburgers.webp`, `src: "/images/project-fourburgers.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `project-greenscene` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-greenscene.webp`, `src: "/images/project-greenscene.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `project-big-win` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-big-win.webp`, `src: "/images/project-big-win.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `project-cardero` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-cardero.webp`, `src: "/images/project-cardero.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `project-fraser-valley` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-fraser-valley.webp`, `src: "/images/project-fraser-valley.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `project-inthink` | Recent work carousel, and the project dialog | about 300×225 on phones, 361×271 at 768px, 448×336 at 1440px | 685×514 in the dialog at 767px | 800 × 600 | 4:3 | WebP (lossy, quality 85) | No, the card clips its corners | 150 KB (files are 4 to 50 KB) | `public/images/project-inthink.webp`, `src: "/images/project-inthink.webp"` | See images.ts | Done 2026-11-26, from `image-sources/DONE/<project>/Cover.png` |
| `about-portrait` | About, and its dialog | 311×389 / 174×218 / 278×209 (cropped by width: 4:5 from 768px, 4:3 below) | 349×437 in the dialog at 1440px | 800 × 1000 | 4:5 | WebP (lossy, quality 90) | No, it sits in a blush card that clips its corners | 100 KB (the file is 47 KB) | `public/images/about-portrait.webp`, `src: "/images/about-portrait.webp"` | "Fernanda Nauata smiling over her shoulder, with long dark wavy hair and a cream jacket." | Done 2026-11-13, from `image-sources/about-portrait.png`. A replacement photo needs the face in the same place (right of centre, top third), or a new `object-position` on `.about__photo img` in `src/styles/site.ts` |
| `product-teams` | Product teams | 514×386 / 337×252 / 328×246 | 735×551 at 767px | 1480 × 1110 | 4:3 | WebP with alpha | Yes, sits on the pale sage section | 120 KB | `public/images/product-teams.webp`, `src: "/images/product-teams.webp"` | "Illustration of app screens and interface parts laid out side by side." | Check it matches the final art |
| `step-1` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes, sits on the pale sage section | 20 KB | `public/images/step-1.webp`, `src: "/images/step-1.webp"` | `""` (the step title says it) | Keep `""` |
| `step-2` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/step-2.webp`, `src: "/images/step-2.webp"` | `""` | Keep `""` |
| `step-3` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/step-3.webp`, `src: "/images/step-3.webp"` | `""` | Keep `""` |
| `step-4` | How it works | 96×96 at every width | 96×96 | 192 × 192 | 1:1 | WebP with alpha | Yes | 20 KB | `public/images/step-4.webp`, `src: "/images/step-4.webp"` | `""` | Keep `""` |
| `footer-mountains` | Footer | 120×80 at every width | 120×80 | 240 × 160 | 3:2 | WebP with alpha | Yes | 20 KB | `public/images/footer-mountains.webp`, `src: "/images/footer-mountains.webp"` | `""` (decorative) | Keep `""` |
| `og-image` | Social preview (not on the page) | Not shown on the page | 1200×630 in link previews | 1200 × 630 | 40:21 (1.91:1) | JPG | No, link previews drop transparency | 300 KB | `public/images/og-image.jpg`, `src: "/images/og-image.jpg"` | "Illustration of a woman beside a computer screen showing a website." | Done 2026-11-09, matches the art |
| `favicon` | Browser tab (not on the page) | Not shown on the page | 16 to 32px in tabs | 32 × 32 | 1:1 | PNG (an SVG is optional and sharper) | Yes, can be transparent | 5 KB | `public/favicon-32.png`, `src: "/favicon-32.png"` | `""` | Keep `""` |
| (no slot) 32px favicon | Browser tab fallback | Not shown on the page | 32×32 | 32 × 32 | 1:1 | PNG | Yes | 5 KB | `public/favicon-32.png` | none | Linked from the page head automatically once the file is in `public/` |
| (no slot) Apple touch icon | iPhone home screen | Not shown on the page | 180×180 | 180 × 180 | 1:1 | PNG | No: iOS fills transparent areas with black, so use a solid background | 30 KB | `public/apple-touch-icon.png` | none | iOS finds it at this exact path without a `<link>` |

The evergreen and footer mountains are installed. Their optimized WebPs
are 7,790 and 5,388 bytes. The source PNGs are in `image-sources/`.

Your starting sizes were close for the hero, but the service icons
display at 96px, not 256px, so 192 × 192 is enough. The hero shop, the project
images and the product teams image each need a larger export than first
planned, because the phone layout shows them wider than desktop does.

## Where the files go

```
public/
  favicon.svg            favicon slot, src "/favicon.svg"
  favicon-32.png         fallback, linked automatically once the file exists
  apple-touch-icon.png   found by iOS at this path
  images/                every other slot, src "/images/<file>"
    README.md            this guide (removed from the build output)
```

Everything in `public/` is copied to the site unchanged, with the same URL.

## Formats: what the build does

**Nothing is converted at build time.** The image slots render a plain `<img>`
with the `src` you set, so the browser downloads the file exactly as
exported. Export WebP from your design tool, not PNG, for every page image
(alpha for the transparent ones).

Astro's built in optimization (`astro:assets`, which uses sharp, already
installed with Astro) only processes images imported from `src/`. Using it
would mean changing `ImagePlaceholder` and moving these files to
`src/assets/images/`. It would make WebP and AVIF in several widths, so
phones download a smaller file than the 2× desktop export. That change is not
made here.

What must stay in `public/`: `favicon.svg`, `favicon-32.png`,
`apple-touch-icon.png` and `og-image.jpg`, because browsers and link previews
ask for them by a fixed address. `robots.txt` is generated at build by
`src/pages/robots.txt.ts`; do not add one to `public/`.

## Naming rules

- Lowercase, hyphens between words, no spaces: `hero-shop.webp`, not
  `Hero Shop.webp`.
- The file name is the slot id plus the extension, as in the table.
- No version suffixes such as `-final` or `-v2`. Replace the file instead.

## Colour and export settings

- sRGB colour profile. Convert to sRGB on export (Display P3 art shifts in
  colour on most screens).
- 8 bit per channel. Strip metadata.
- WebP: quality 80 to 85 is a good start. Lower it until the file is under its
  maximum size and the gloss still looks clean.
- Keep the exact aspect ratio in the table. A different ratio does not move
  the layout, but it leaves empty bands inside the slot.

## Swapping a placeholder for the real image

1. Export the file at the size and format in the table, with the exact file
   name.
2. Put it in `public/images/` (or `public/` for the favicon files).
3. In `src/data/images.ts`, set that slot's `src`, such as
   `src: "/images/hero-shop.webp"`. Change nothing else, except the alt text
   where the table says it must change.
4. Run `npm run build:preview` and `npm run preview`, and look at the page.
5. Run `npm run build` for production. It also checks for unfinished
   copy and missing Recent work details, including project image alt text.

## Layout shift

Every slot on the page reserves its space before the image loads: the
wrapper gets `aspect-ratio` from the slot's width and height, and the `<img>`
gets `width` and `height`. A real image cannot move the layout. `og-image`
and `favicon` are not drawn on the page.

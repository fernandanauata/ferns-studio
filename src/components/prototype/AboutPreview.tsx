import { Sparkle, X } from "lucide-react"
import { Badge } from "../../design-system/Components/Atoms/Badge.tsx"
import { Button } from "../../design-system/Components/Atoms/Button.tsx"
import { Link } from "../../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../../design-system/Components/Atoms/Text.tsx"
import { images, type ImageId } from "../../data/images.ts"
import { FORM_HREF, ctaLines, site } from "../../data/content.ts"

// PROTOTYPE ONLY: a short About section and a "More about me" dialog, for
// Fernanda to review. Static HTML; the script in
// src/pages/prototype/[name].astro opens and closes the dialog, the same
// one the project preview uses. Not on the live page.
//
// The copy is a DRAFT. It only restates facts already on the page (the hero
// proof line and the Product teams section); nothing new is claimed. The
// photo is a placeholder: no portrait is in the project yet.

const draft = {
  heading: "A real person behind the pixels.",
  intro:
    "I'm Fernanda, a designer based in Vancouver, BC. When you work with me, you talk directly with the person designing your website or logo.",
  more: "More about me",
  draftBadge: "Draft copy",
  close: "Close",
  dialogTitle: "Hi, I'm Fernanda.",
  paragraphs: [
    "I'm a designer based in Vancouver, BC, with 16+ years of design experience. That includes 8+ years of UX and UI work for games and software teams, including EA and ProtoPie.",
    "I bring the same care to small businesses. You talk directly with me from the first conversation to launch, and I explain each step along the way.",
  ],
  cta: ctaLines.afterTestimonials.link,
  portfolio: "See my portfolio",
  photo: "Placeholder photo",
  photoNote: "Your portrait goes here",
}

// Decoration directions for the photo, for Fernanda to compare. Each uses
// two or three small pieces on the corners and edges of the photo, so the
// middle, where a face sits, stays clear. All are decorative
// (aria-hidden) and cannot be clicked. The two tag phrases restate the
// hero proof line; nothing new is claimed.
const directions = [
  { key: "none", name: "Today", note: "The section as approved, for comparison." },
  { key: "icons", name: "A. Floating icons", note: "Two of your Soft Gloss service icons drift at opposite corners." },
  { key: "tags", name: "B. Tags and a sparkle", note: "Two small labels overlap the edges, with one sparkle accent." },
  { key: "layers", name: "C. Layered card and the parrotlet", note: "A lavender card sits tilted behind the photo and the hero bird perches on its corner." },
] as const
type DirectionKey = (typeof directions)[number]["key"]

const tags = { place: "Based in Vancouver, BC", years: "16+ years of design" }

function Art({ id, className }: { id: ImageId; className: string }) {
  const slot = images[id]
  return <img className={`about-deco ${className}`} src={slot.src ?? ""} alt="" width={slot.width} height={slot.height} loading="lazy" decoding="async" />
}

function Decorations({ direction }: { direction: DirectionKey }) {
  if (direction === "icons")
    return (
      <>
        <Art id="icon-logos" className="about-deco--top-end about-deco--icon" />
        <Art id="icon-websites" className="about-deco--bottom-start about-deco--icon about-deco--late" />
      </>
    )
  if (direction === "tags")
    return (
      <>
        <span className="about-deco about-deco--tag about-deco--top-end">{tags.years}</span>
        <span className="about-deco about-deco--tag about-deco--bottom-start about-deco--late">{tags.place}</span>
        <span className="about-deco about-deco--sparkle">
          <SystemIcon size="lg">
            <Sparkle />
          </SystemIcon>
        </span>
      </>
    )
  if (direction === "layers")
    return (
<Art id="hero-parrotlet" className="about-deco--bird" />
    )
  return null
}


function Photo({ className }: { className: string }) {
  return (
    <div className={`img-slot ${className}`} role="img" aria-label={draft.photo}>
      <span className="img-slot__label" aria-hidden="true">
        <span className="img-slot__name">{draft.photo}</span>
        <span>{draft.photoNote}</span>
      </span>
    </div>
  )
}

function AboutSection({ direction }: { direction: DirectionKey }) {
  const headingId = `about-heading-${direction}`
  return (
    <div className="container about">
      <div className="about__figure" data-about-figure data-direction={direction}>
        <Surface tone="blush">
          <Photo className="about__photo" />
        </Surface>
        <div className="about__decorations" aria-hidden="true">
          <Decorations direction={direction} />
        </div>
      </div>
      <div className="about__copy">
        <Text variant="h2" color="secondary" id={headingId}>
          {draft.heading}
        </Text>
        <p className="lede">{draft.intro}</p>
        <div>
          <Button variant="secondary" fullWidth="never" aria-haspopup="dialog" data-preview-open="preview-about">
            {draft.more}
          </Button>
        </div>
      </div>
    </div>
  )
}

export function AboutPreviewPrototype() {
  return (
    <>
      {directions.map((direction) => (
        <section key={direction.key} className="section section--subtle about-option" aria-labelledby={`about-heading-${direction.key}`}>
          <div className="container about-option__label">
            <Badge size="md" tone="brand">
              {direction.name}
            </Badge>
            <span>{direction.note}</span>
          </div>
          <AboutSection direction={direction.key} />
        </section>
      ))}
      <dialog className="work-preview" id="preview-about" aria-labelledby="preview-about-title" data-preview>
        <div className="work-preview__top">
          <div className="work-preview__badges">
            <Badge size="md" tone="brand">
              {draft.draftBadge}
            </Badge>
          </div>
          <Button variant="secondary" fullWidth="never" icon={<X />} data-preview-close>
            {draft.close}
          </Button>
        </div>
        <div className="work-preview__body about-dialog">
          <div className="work-preview__media">
            <Photo className="about-dialog__photo" />
          </div>
          <div className="work-preview__copy">
            <Text variant="h3" as="h2" color="secondary" id="preview-about-title">
              {draft.dialogTitle}
            </Text>
            {draft.paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="sub" color="primary">
                {paragraph}
              </Text>
            ))}
            <div className="work-preview__cta">
              <Button href={`/${FORM_HREF}`} data-preview-close>
                {draft.cta}
              </Button>
            </div>
            <p className="about-dialog__link">
              <Link href={site.portfolioUrl}>{draft.portfolio}</Link>
            </p>
          </div>
        </div>
      </dialog>
    </>
  )
}

import { Sparkle, X } from "lucide-react"
import { Badge } from "../../design-system/Components/Atoms/Badge.tsx"
import { Button } from "../../design-system/Components/Atoms/Button.tsx"
import { Link } from "../../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../../design-system/Components/Atoms/Text.tsx"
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

// Photo decorations (Fernanda chose "Tags and a sparkle", 2026-11-13): two
// small labels on the edges of the photo and one sparkle, so the middle,
// where a face sits, stays clear. Decorative (aria-hidden) and not
// clickable. The two phrases restate the hero proof line; nothing new is
// claimed.
const tags = { place: "Based in Vancouver, BC", years: "16+ years of design" }

function Decorations() {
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

export function AboutPreviewPrototype() {
  return (
    <section id="about" className="section section--subtle" aria-labelledby="about-heading">
      <div className="container about">
        <div className="about__figure" data-about-figure>
          <Surface tone="blush">
            <Photo className="about__photo" />
          </Surface>
          <div className="about__decorations" aria-hidden="true">
            <Decorations />
          </div>
        </div>
        <div className="about__copy">
          <Text variant="h2" color="secondary" id="about-heading">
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
    </section>
  )
}

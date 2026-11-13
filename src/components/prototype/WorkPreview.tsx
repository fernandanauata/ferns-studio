import { ArrowUpRight, Check, X } from "lucide-react"
import { Badge } from "../../design-system/Components/Atoms/Badge.tsx"
import { Button } from "../../design-system/Components/Atoms/Button.tsx"
import { Surface } from "../../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../../design-system/Components/Atoms/Text.tsx"
import { FORM_HREF, ctaLines } from "../../data/content.ts"
import { placeholderProjects, type PlaceholderProject } from "./placeholderProjects.ts"

// PROTOTYPE ONLY: the Recent work cards as dialog triggers, and one native
// <dialog> per project. Static HTML; the small script in
// src/pages/prototype/[name].astro opens and closes them.
// The live page still uses the static cards in sections/Sections.tsx.

const SAMPLE_RATIO = { aspectRatio: "640 / 480" }

const labels = {
  heading: "Recent work",
  cue: "View project",
  placeholder: "Placeholder",
  close: "Close",
  needed: "What was needed",
  delivered: "What I delivered",
  cta: ctaLines.afterTestimonials.link,
}

function Card({ project }: { project: PlaceholderProject }) {
  return (
    <li className="work-card">
      <Surface tone={project.tone}>
        <div className="project">
          <div className="img-slot img-slot--img" style={SAMPLE_RATIO}>
            <img src={project.image.src} alt="" width={640} height={480} loading="lazy" decoding="async" />
          </div>
          <Text variant="h3" color="secondary">
            {/* The title is the button. Its ::after covers the card, so the
                whole card opens the dialog with one tab stop. */}
            <button
              type="button"
              className="work-card__trigger"
              aria-haspopup="dialog"
              data-preview-open={`preview-${project.id}`}
            >
              {project.title}
            </button>
          </Text>
          <Badge size="md">{project.category}</Badge>
          <Text variant="sub">{project.outcome}</Text>
          <span className="work-card__cue" aria-hidden="true">
            {labels.cue}
            <SystemIcon size="sm">
              <ArrowUpRight />
            </SystemIcon>
          </span>
        </div>
      </Surface>
    </li>
  )
}

function Preview({ project }: { project: PlaceholderProject }) {
  const id = `preview-${project.id}`
  const titleId = `${id}-title`
  const main = project.image
  return (
    <dialog className="work-preview" id={id} aria-labelledby={titleId} data-preview>
      <div className="work-preview__top">
        <div className="work-preview__badges">
          <Badge size="md">{project.category}</Badge>
          <Badge size="md" tone="brand">
            {labels.placeholder}
          </Badge>
        </div>
        <Button variant="secondary" fullWidth="never" icon={<X />} data-preview-close>
          {labels.close}
        </Button>
      </div>
      <div className="work-preview__body">
        <div className="work-preview__media">
          <div className="img-slot img-slot--img" style={SAMPLE_RATIO}>
            <img src={main.src} alt={main.alt} width={640} height={480} decoding="async" />
          </div>
        </div>
        <div className="work-preview__copy">
          <Text variant="h3" as="h2" color="secondary" id={titleId}>
            {project.title}
          </Text>
          <Text variant="sub" color="primary">
            {project.outcome}
          </Text>
          <div className="work-preview__block">
            <Text variant="emphasis" as="h3" color="secondary">
              {labels.needed}
            </Text>
            <Text variant="sub" color="primary">
              {project.needed}
            </Text>
          </div>
          <div className="work-preview__block">
            <Text variant="emphasis" as="h3" color="secondary">
              {labels.delivered}
            </Text>
            <ul className="feature-list">
              {project.delivered.map((item) => (
                <li key={item}>
                  <SystemIcon size="sm">
                    <Check />
                  </SystemIcon>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="work-preview__cta">
            <Button href={`/${FORM_HREF}`} data-preview-close>
              {labels.cta}
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

export function WorkPreviewPrototype() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="section__intro">
          <Text variant="h2" color="secondary" id="work-heading">
            {labels.heading}
          </Text>
        </div>
        <ul className="grid-3">
          {placeholderProjects.map((project) => (
            <Card key={project.id} project={project} />
          ))}
        </ul>
      </div>
      {placeholderProjects.map((project) => (
        <Preview key={project.id} project={project} />
      ))}
    </section>
  )
}

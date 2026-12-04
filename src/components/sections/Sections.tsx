import * as React from "react"
import { ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight, Menu, Sparkle, X } from "lucide-react"
import { Badge } from "../../design-system/Components/Atoms/Badge.tsx"
import { Button } from "../../design-system/Components/Atoms/Button.tsx"
import { IconButton } from "../../design-system/Components/Atoms/IconButton.tsx"
import { Eyebrow } from "../../design-system/Components/Atoms/Eyebrow.tsx"
import { Link } from "../../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../../design-system/Components/Atoms/Text.tsx"
import { below, breakpoints, theme } from "../../design-system/DesignSystem/Tokens.tsx"
import { QuoteMark } from "../../design-system/DesignSystem/QuoteMark.tsx"
import { ImagePlaceholder } from "../ImagePlaceholder.tsx"
import { galleries, galleryImage, galleryPaths, galleryThumb } from "../../data/gallery.ts"
import { Chip } from "../Chip.tsx"
import { DarkLink } from "../DarkLink.tsx"
import {
  about,
  contact,
  ctaLines,
  FORM_HREF,
  mainAction,
  footer,
  formatPrice,
  header,
  hero,
  nav,
  plans,
  productTeams,
  questions,
  recentWork,
  services,
  site,
  steps,
  stickyCta,
  testimonialsCopy,
} from "../../data/content.ts"
import { testimonials } from "../../data/testimonials.ts"
import { images } from "../../data/images.ts"
import { projects, projectLimits, type Project } from "../../data/projects.ts"
import { privacy, type PrivacyPiece } from "../../data/privacy-copy.ts"

// Page sections. Every one renders to static HTML at build time; none of
// them ship JavaScript. Only the contact form is an island.

// Every call to action goes straight to the form, not the section intro.

function NavList() {
  return (
    <ul>
      {nav.map((item) => (
        <li key={item.href}>
          <Link variant="nav" href={item.href}>
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

// href: "#top" on the home page, "/" on other pages, so it always leads home.
function StudioLogo({ src, href = "#top" }: { src?: string; href?: string }) {
  return (
    <a className="studio-logo" href={href} aria-label={site.name}>
      {src ? <img src={src} alt="" /> : <span aria-hidden="true">{site.name}</span>}
    </a>
  )
}

export function SiteHeader({ logo }: { logo?: string }) {
  return (
    <>
      <a className="skip-link" href="#main">
        {header.skipLink}
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <StudioLogo src={logo} />
          {/* 1280px and up: the links in the row. */}
          <nav className="site-header__nav" aria-label="Page sections">
            <NavList />
          </nav>
          <div className="site-header__actions">
            <span className="site-header__cta">
              <Button href={mainAction.href} fullWidth="never">
                {header.cta}
              </Button>
            </span>
            {/* Below 1280px: the same links behind a Menu button. */}
            <details className="site-header__menu" data-header-menu>
              <summary>
                <span className="visually-hidden">{header.menu}</span>
                <SystemIcon size="sm">
                  <Menu />
                </SystemIcon>
              </summary>
              <nav className="site-header__menu-panel" aria-label="Page sections">
                <NavList />
              </nav>
            </details>
          </div>
        </div>
      </header>
    </>
  )
}

const { gutter, maxWidth } = theme.layout
const heroArtMax = `calc(${theme.spacing[64]} + ${theme.spacing[32]})`
const heroColumnWidth = (columnFraction: string) =>
  `min(${heroArtMax}, calc((min(100vw - 2 * ${gutter.desktop}, ${maxWidth.content}) - ${theme.spacing[8]}) * ${columnFraction}))`
const heroSizes = [
  `${below(breakpoints.tablet)} min(${heroArtMax}, 100vw - 2 * ${gutter.mobile})`,
  `${below(breakpoints.desktop)} ${heroArtMax}`,
  `${below(parseInt(maxWidth.wide, 10))} ${heroColumnWidth("2 / 5")}`,
  heroColumnWidth("1 / 3"),
].join(", ")
const heroSrcset = (format: "avif" | "webp") => [384, 768]
  .map((width) => `/images/hero-studio-v2-${width}.${format} ${width}w`).join(", ")
const heroAlt = "3D illustration of a small shop and a laptop with a matching awning, and a parrot."

export function Hero({ hasArtwork }: { hasArtwork: boolean }) {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__copy">
          {hero.eyebrow ? <Eyebrow>{hero.eyebrow}</Eyebrow> : null}
          <Text variant="h1" color="secondary" id="hero-heading">
            {hero.heading}
          </Text>
          <p className="lede">{hero.lede}</p>
          <div className="button-row">
            <Button href={mainAction.href}>{hero.primaryCta}</Button>
            <Button href="#plans" variant="secondary">
              {hero.secondaryCta}
            </Button>
          </div>
          <p className="small">{hero.note}</p>
        </div>
        <div className="hero__art">
          <div className="hero__hill" aria-hidden="true" />
          <div className="hero__figure" data-drift-figure>
            {hasArtwork ? (
              <picture className="hero__picture art-drift">
                <source type="image/avif" srcSet={heroSrcset("avif")} sizes={heroSizes} />
                <img
                  src="/images/hero-studio-v2-384.webp"
                  srcSet={heroSrcset("webp")}
                  sizes={heroSizes}
                  width={384}
                  height={338}
                  alt={heroAlt}
                  loading="eager"
                  decoding="async"
                  {...{ fetchpriority: "high" }}
                />
              </picture>
            ) : (
              <div className="img-slot hero__placeholder" role="img" aria-label={heroAlt} data-empty-slot="hero-studio" />
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

// Phones only (CSS). An inline script in index.astro hides it while the
// contact form or the hero's button is on screen.
export function StickyCta() {
  return (
    <div className="sticky-cta" data-sticky-cta="">
      <Button href={mainAction.href} fullWidth="always">
        {stickyCta.label}
      </Button>
    </div>
  )
}

function CtaLine(props: { lead: string; link: string }) {
  return (
    <p className="cta-line">
      {props.lead} <Link href={FORM_HREF}>{props.link}</Link>
    </p>
  )
}

function SectionIntro(props: { id: string; heading: string; children?: React.ReactNode; onDark?: boolean }) {
  return (
    <div className="section__intro">
      <Text variant="h2" color={props.onDark ? "onDark" : "secondary"} id={props.id}>
        {props.heading}
      </Text>
      {props.children}
    </div>
  )
}

export function Services() {
  return (
    <section id="services" className="section section--subtle" aria-labelledby="services-heading">
      <div className="container">
        <SectionIntro id="services-heading" heading={services.heading}>
          <p className="lede">{services.intro}</p>
        </SectionIntro>
        {/* Phones: stacked. 768 to 1023px: one card per row, icon beside the
            text. 1024px and up: three across. No links: the one call to
            action stays the form, and the plans below have their own buttons. */}
        <ul className="service-grid">
          {services.items.map((item) => (
            <li key={item.title}>
              <Surface tone={item.tone}>
                <div className="service">
                  <ImagePlaceholder id={item.image} className="icon-slot service__icon" />
                  <div className="service__text">
                    <Text variant="h3" color="secondary">
                      {item.title}
                    </Text>
                    <Text variant="sub">{item.body}</Text>
                  </div>
                </div>
              </Surface>
            </li>
          ))}
        </ul>
        <p className="services__note">{services.note}</p>
      </div>
    </section>
  )
}

// Recent work: three cards, each opening a preview dialog. Static HTML; the
// script in src/scripts/previewDialog.ts opens and closes the dialogs.
// Empty fields in projects.ts show labelled sample text, and the card is
// marked so the production build stops (scripts/check-placeholders.mjs).
function projectView(project: Project) {
  const sample = recentWork.sample
  const title = project.title.trim()
  const services = project.services.map((item) => item.trim()).filter(Boolean)
  const outcome = project.outcome.trim()
  const needed = project.needed.trim()
  const delivered = project.delivered.map((item) => item.trim()).filter(Boolean)
  const alt = images[project.image].alt.trim()
  const gallery = galleries[project.id] ?? []
  const galleryComplete = gallery.length > 0 && gallery.every((entry) => entry.alt.trim() && entry.title.trim())
  const complete = Boolean(title && services.length && outcome && needed && delivered.length && alt && galleryComplete)
  const tooLong = [
    title.length > projectLimits.title ? "title" : "",
    outcome.length > projectLimits.outcome ? "outcome" : "",
  ].filter(Boolean)
  return {
    id: `preview-${project.id}`,
    complete,
    tooLong,
    title: title || sample.title,
    services: services.length ? services : sample.services,
    outcome: outcome || sample.outcome,
    needed: needed || sample.needed,
    delivered: delivered.length ? delivered : sample.delivered,
    alt: alt || sample.imageAlt,
  }
}

// A project's categories as a short list of badges, the main one first.
// A list, so screen readers hear them as separate items.
function ProjectTags({ services }: { services: string[] }) {
  return (
    <ul className="project-tags">
      {services.map((item) => (
        <li key={item}>
          <Badge size="md">{item}</Badge>
        </li>
      ))}
    </ul>
  )
}

function ProjectCard({ project, label }: { project: Project; label: string }) {
  const view = projectView(project)
  return (
    <li
      className="work-card"
      role="group"
      aria-roledescription="slide"
      aria-label={label}
      data-work-slide
      data-incomplete-project={view.complete ? undefined : project.image}
      data-project-too-long={view.tooLong.length ? `${project.image} ${view.tooLong.join(" and ")}` : undefined}
    >
      <Surface tone={project.tone}>
        <div className="project project--card">
          {/* Decorative here: the title names the project, the dialog's image has the alt text. */}
          <ImagePlaceholder id={project.image} alt="" />
          <Text variant="h3" color="secondary">
            {/* The title is the button. Its ::after covers the card, so the
                whole card opens the dialog with one tab stop. */}
            <button type="button" className="work-card__trigger" aria-haspopup="dialog" data-preview-open={view.id}>
              {view.title}
            </button>
          </Text>
          <ProjectTags services={view.services} />
          <div className="work-card__description">
            <Text variant="sub">{view.outcome}</Text>
            {project.credit ? <Text variant="bodyS">{project.credit.card}</Text> : null}
          </div>
          <span className="work-card__cue" aria-hidden="true">
            {recentWork.cue}
            <SystemIcon size="sm">
              <ArrowUpRight />
            </SystemIcon>
          </span>
        </div>
      </Surface>
    </li>
  )
}

// The dialog's images: one large image with its counter and title, and a
// row of thumbnail buttons that swap it (script: galleryScript in
// src/scripts/previewDialog.ts). The swap is instant, so reduced motion
// needs nothing extra. The large image only loads when the dialog opens
// (the script copies data-open-src to src: Chrome fetches lazy images in a
// closed dialog once it is near the screen); the others load when picked. Without a
// gallery entry the cover from images.ts shows on its own.
function ProjectGallery({ project, alt }: { project: Project; alt: string }) {
  const entries = galleries[project.id] ?? []
  if (!entries.length) return <ImagePlaceholder id={project.image} alt={alt} />
  const total = entries.length
  const count = (n: number) => recentWork.count.replace("{n}", String(n)).replace("{total}", String(total))
  const first = entries[0]
  return (
    <div className="work-gallery" data-gallery>
      <figure className="work-gallery__figure">
        <div className="img-slot img-slot--img work-gallery__frame">
          <img
            data-open-src={galleryPaths(project.id, 0).src}
            alt={first.alt}
            width={galleryImage.width}
            height={galleryImage.height}
            loading="lazy"
            decoding="async"
            data-gallery-main
          />
        </div>
        {total > 1 ? (
          <figcaption className="work-gallery__caption" aria-live="polite" data-gallery-caption>
            <span className="work-gallery__count" data-gallery-count>
              {count(1)}
            </span>{" "}
            {/* The space keeps "1 of 5 Overview" apart for screen readers. */}
            <span data-gallery-title>{first.title}</span>
          </figcaption>
        ) : null}
      </figure>
      {total > 1 ? (
        <ul className="work-gallery__thumbs" aria-label={recentWork.galleryLabel}>
          {entries.map((entry, n) => (
            <li key={entry.source}>
              <button
                type="button"
                className="work-gallery__thumb"
                aria-label={entry.title}
                aria-current={n === 0 ? "true" : undefined}
                data-gallery-thumb={n}
                data-src={galleryPaths(project.id, n).src}
                data-alt={entry.alt}
                data-title={entry.title}
                data-count={count(n + 1)}
              >
                <img
                  data-open-src={galleryPaths(project.id, n).thumb}
                  alt=""
                  width={galleryThumb.width}
                  height={galleryThumb.height}
                  loading="lazy"
                  decoding="async"
                />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function ProjectPreview({ project }: { project: Project }) {
  const view = projectView(project)
  const titleId = `${view.id}-title`
  return (
    <dialog className="work-preview" id={view.id} aria-labelledby={titleId} data-preview>
      <div className="work-preview__top">
        <div className="work-preview__badges">
          {/* Tablet and up: the tags sit in the top bar. Phones: under the
              title (below), so the bar keeps one row (Fernanda, 2026-11-26).
              Only one copy is displayed at a time, so screen readers hear
              the tags once. */}
          <div className="work-preview__tags work-preview__tags--bar">
            <ProjectTags services={view.services} />
          </div>
          {view.complete ? null : (
            <Badge size="md" tone="brand">
              {recentWork.sampleBadge}
            </Badge>
          )}
        </div>
        <Button variant="secondary" fullWidth="never" icon={<X />} data-preview-close>
          {recentWork.close}
        </Button>
      </div>
      <div className="work-preview__body">
        <div className="work-preview__media">
          <ProjectGallery project={project} alt={view.alt} />
        </div>
        <div className="work-preview__copy">
          <Text variant="h3" as="h2" color="secondary" id={titleId}>
            {project.dialogTitle?.trim() || view.title}
          </Text>
          <div className="work-preview__tags work-preview__tags--title">
            <ProjectTags services={view.services} />
          </div>
          <Text variant="sub" color="primary">
            {view.outcome}
          </Text>
          <div className="work-preview__block">
            <Text variant="sub" as="h3" color="secondary">
              {recentWork.needed}
            </Text>
            <Text variant="sub" color="primary">
              {view.needed}
            </Text>
          </div>
          <div className="work-preview__block">
            <Text variant="sub" as="h3" color="secondary">
              {recentWork.delivered}
            </Text>
            <ul className="feature-list">
              {view.delivered.map((item) => (
                <li key={item}>
                  <SystemIcon size="sm">
                    <Check />
                  </SystemIcon>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {project.credit ? <Text variant="bodyS">{project.credit.dialog}</Text> : null}
          <div className="work-preview__cta">
            <Button href={FORM_HREF} data-preview-close>
              {ctaLines.afterTestimonials.link}
            </Button>
            {project.link ? <Link href={project.link.href}>{project.link.label}</Link> : null}
          </div>
        </div>
      </div>
    </dialog>
  )
}

// Recent work: a carousel of project cards, the current one on the content
// edge with the next ones peeking in (styles: .work-carousel). Native
// scroll snap gives swipe on touch; the inline script in index.astro adds
// the arrow buttons, arrow keys and the counter. Every card opens its dialog
// right away, without moving the track. Without the script the cards still
// scroll and open.
export function RecentWork() {
  const total = projects.length
  const count = (n: number) => recentWork.count.replace("{n}", String(n)).replace("{total}", String(total))
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      {/* The controls come before the cards in reading order. From 768px up
          they share the heading's row, on the right; on phones they sit
          under the cards (grid areas in .work-carousel, site.ts). */}
      <div className="work-carousel" data-work>
        <div className="container work-carousel__head">
          <SectionIntro id="work-heading" heading={recentWork.heading} />
        </div>
        <div className="container work-carousel__nav">
          <div className="work-carousel__controls" data-work-controls hidden>
            <IconButton variant="onPage" label={recentWork.previous} data-work-prev disabled>
              <ChevronLeft />
            </IconButton>
            <p className="work-carousel__count" aria-live="polite" data-work-count data-template={recentWork.count}>
              {count(1)}
            </p>
            <IconButton variant="onPage" label={recentWork.next} data-work-next>
              <ChevronRight />
            </IconButton>
          </div>
        </div>
        <ul
          className="work-carousel__track"
          role="region"
          aria-roledescription="carousel"
          aria-label={recentWork.carouselLabel}
          tabIndex={0}
          data-work-track
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} label={count(index + 1)} />
          ))}
        </ul>
      </div>
      {projects.map((project) => (
        <ProjectPreview key={project.id} project={project} />
      ))}
    </section>
  )
}

// The sparkle on a photo card: the About portrait and the footer's birds
// photo. Decorative; its parent hides it from screen readers. It arrives and
// drifts with the About decoration motion (site.ts) once its card is shown.
function PhotoSparkle() {
  return (
    <span className="about-deco about-deco--sparkle">
      <SystemIcon size="lg">
        <Sparkle />
      </SystemIcon>
    </span>
  )
}

// About: a photo beside a short intro, and a "More about me" dialog (the
// same dialog as the project previews). The two tags and the sparkle on the
// photo are decorative: hidden from screen readers and not clickable. They
// sit on the edges so the middle of the portrait stays clear.
export function About() {
  return (
    <section id="about" className="section section--subtle" aria-labelledby="about-heading" data-draft-copy={about.draft ? "about" : undefined}>
      <div className="container about">
        <div className="about__figure" data-about-figure>
          <Surface tone="blush">
            <ImagePlaceholder id="about-portrait" className="about__photo" ratio="css" />
          </Surface>
          <div className="about__decorations" aria-hidden="true">
            <span className="about-deco about-deco--tag about-deco--top-end">{about.tags.top}</span>
            <span className="about-deco about-deco--tag about-deco--bottom-start about-deco--late">{about.tags.bottom}</span>
            <PhotoSparkle />
          </div>
        </div>
        <div className="about__copy">
          <Text variant="h2" color="secondary" id="about-heading">
            {about.heading}
          </Text>
          <p className="lede">{about.intro}</p>
          <div>
            <Button variant="secondary" fullWidth="mobile" aria-haspopup="dialog" data-preview-open="preview-about">
              {about.more}
            </Button>
          </div>
        </div>
      </div>

      <dialog className="work-preview" id="preview-about" aria-labelledby="preview-about-title" data-preview>
        <div className="work-preview__top">
          <div className="work-preview__badges">
            {about.draft ? (
              <Badge size="md" tone="brand">
                {about.draftBadge}
              </Badge>
            ) : null}
          </div>
          <Button variant="secondary" fullWidth="never" icon={<X />} data-preview-close>
            {about.close}
          </Button>
        </div>
        <div className="work-preview__body about-dialog">
          <div className="work-preview__media">
            <ImagePlaceholder id="about-portrait" className="about-dialog__photo" />
          </div>
          <div className="work-preview__copy">
            <Text variant="h3" as="h2" color="secondary" id="preview-about-title">
              {about.dialogTitle}
            </Text>
            {about.paragraphs.map((paragraph) => (
              <Text key={paragraph} variant="sub" color="primary">
                {paragraph}
              </Text>
            ))}
            <div className="work-preview__cta">
              <Button href={FORM_HREF} data-preview-close>
                {ctaLines.afterTestimonials.link}
              </Button>
              <Link href={site.portfolioUrl}>{about.portfolio}</Link>
            </div>
          </div>
        </div>
      </dialog>
    </section>
  )
}

export function ProductTeams() {
  return (
    <section className="section section--tint" aria-labelledby="product-heading">
      <div className="container product">
        <div className="product__copy">
          <Text variant="h2" color="secondary" id="product-heading">
            {productTeams.heading}
          </Text>
          <Text variant="sub" color="primary">{productTeams.body}</Text>
          <p className="visually-hidden" id="product-skills">
            {productTeams.skillsLabel}
          </p>
          <ul className="skill-chip-list" role="list" aria-labelledby="product-skills">
            {productTeams.skills.map((skill) => (
              <li key={skill}>
                <Chip label={skill} variant="filled" />
              </li>
            ))}
          </ul>
          <div className="button-row">
            <Button href={site.portfolioUrl} variant="secondary">
              {productTeams.cta}
            </Button>
          </div>
        </div>
        <div className="product__art" data-drift-figure>
          <div className="product__figure">
            <ImagePlaceholder id="product-browser" className="product__browser art-drift" />
            <ImagePlaceholder id="product-shapes" className="product__shapes" />
            <ImagePlaceholder id="product-cursor" className="product__cursor art-drift art-drift--early" />
          </div>
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--tint" aria-labelledby="steps-heading">
      <div className="container">
        <SectionIntro id="steps-heading" heading={steps.heading}>
          <Text variant="sub" color="primary">{steps.intro}</Text>
        </SectionIntro>
        <ol className="steps">
          {steps.items.map((step, index) => (
            <li className="step" key={step.title}>
              <ImagePlaceholder id={step.image} className="icon-slot" />
              <span className="step__number">Step {index + 1}</span>
              <Text variant="h3" color="secondary">
                {step.title}
              </Text>
              <Text variant="sub" color="primary">{step.body}</Text>
              {/* The thin line to the next step (desktop only, CSS). Drawn
                  in by Motion when the steps come on screen. */}
              {index < steps.items.length - 1 ? (
                <svg className="step__line" aria-hidden="true" focusable="false" viewBox="0 0 1 1" preserveAspectRatio="none">
                  <line x1="0" y1="0.5" x2="1" y2="0.5" />
                </svg>
              ) : null}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

if (plans.bestValue !== null && !plans.items.some((plan) => plan.name === plans.bestValue))
  throw new Error(`plans.bestValue is "${plans.bestValue}", which is not a plan name.`)

export function Plans() {
  return (
    <section id="plans" className="section section--subtle" aria-labelledby="plans-heading">
      <div className="container">
        <SectionIntro id="plans-heading" heading={plans.heading}>
          <p className="lede">{plans.sub}</p>
        </SectionIntro>
        <ul className="grid-3">
          {plans.items.map((plan) => {
            const bestValue = plan.name === plans.bestValue
            return (
            <li key={plan.id} className={bestValue ? "plan-card plan-card--recommended" : "plan-card"}>
              <Surface tone={plan.tone} as="article">
                <div className="plan">
                  <div className="plan__badges">
                    {bestValue ? <Badge size="md">{plans.bestValueBadge}</Badge> : null}
                  </div>
                  <div className="plan__heading">
                    <Text variant="h3" color="secondary">
                      {plan.name}
                    </Text>
                    <Text variant="bodyS" color="secondary">from {formatPrice(plan.startingPrice)}</Text>
                  </div>
                  <p className="plan__best-for">{plan.bestFor}</p>
                  <ul className="feature-list">
                    {plan.included.map((feature) => (
                      <li key={feature}>
                        <SystemIcon size="sm">
                          <Check />
                        </SystemIcon>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="plan__turnaround">{plans.turnaroundLead} {plan.turnaround}</p>
                  <Button
                    href={FORM_HREF}
                    fullWidth="always"
                    data-package-id={plan.id}
                    aria-label={`${plans.cta}: ${plan.name}`}
                  >
                    {plans.cta}
                  </Button>
                </div>
              </Surface>
            </li>
            )
          })}
        </ul>
        <p className="plans__extras">{plans.extras}</p>
        <div className="plans__note">
          <CtaLine lead={plans.note.lead} link={plans.note.link} />
        </div>
      </div>
    </section>
  )
}

// The first review shown is the one marked featured; the rest keep their
// order in testimonials.ts.
const orderedTestimonials = [...testimonials.filter((t) => t.featured), ...testimonials.filter((t) => !t.featured)]

// Split layout: heading on the left, one review at a time in the lavender
// card on the right. The card holds a scroll snap track with every review
// in it, the same structure as Nest Atlas KindWordsCarousel (focusable
// region, arrow keys, previous and next buttons), one review per view.
// All reviews are in the HTML, so they can be reached by swiping or
// scrolling even if the script in index.astro never runs; the buttons and
// the counter appear only once it has.
export function Testimonials() {
  const total = orderedTestimonials.length
  const count = (n: number) => testimonialsCopy.count.replace("{n}", String(n)).replace("{total}", String(total))
  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-heading">
      <div className="container testimonials">
        <div className="testimonials__intro">
          <Text variant="h2" color="secondary" id="testimonials-heading">
            {testimonialsCopy.heading}
          </Text>
          {testimonialsCopy.intro ? <p className="lede">{testimonialsCopy.intro}</p> : null}
          <CtaLine {...ctaLines.afterTestimonials} />
        </div>
        <div className="testimonials__card" data-testimonials>
          <QuoteMark />
          <div
            className="testimonials__track"
            role="region"
            aria-roledescription="carousel"
            aria-label={testimonialsCopy.carouselLabel}
            tabIndex={0}
            data-testimonials-track
          >
            {orderedTestimonials.map((t, index) => (
              <div
                key={t.name}
                className="testimonials__slide"
                role="group"
                aria-roledescription="slide"
                aria-label={count(index + 1)}
              >
                <figure className="quote">
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption>
                    <span className="quote__name">{t.name}</span>
                    <span className="quote__project">{t.projectType}</span>
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>
          <div className="testimonials__controls" data-testimonials-controls hidden>
            <p
              className="testimonials__count"
              aria-live="polite"
              data-testimonials-count
              data-template={testimonialsCopy.count}
            >
              {count(1)}
            </p>
            <IconButton variant="onPage" label={testimonialsCopy.previous} data-testimonials-prev disabled>
              <ChevronLeft />
            </IconButton>
            <IconButton variant="onPage" label={testimonialsCopy.next} data-testimonials-next>
              <ChevronRight />
            </IconButton>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Questions() {
  return (
    <section id="questions" className="section section--subtle" aria-labelledby="questions-heading">
      <div className="container">
        <SectionIntro id="questions-heading" heading={questions.heading} />
        <div className="faq">
          {questions.items.map((item) => (
            <details key={item.q}>
              <summary>
                <Text variant="h4" as="span">{item.q}</Text>
                <SystemIcon size="md">
                  <ChevronDown />
                </SystemIcon>
              </summary>
              <div className="faq__answer">
                <p>{item.a}</p>
              </div>
            </details>
          ))}
        </div>
        <div className="section__cta">
          <CtaLine {...ctaLines.afterQuestions} />
        </div>
      </div>
    </section>
  )
}

export function ContactIntro() {
  return (
    <div className="contact__copy">
      <Text variant="h2" color="onDark" id="contact-heading">
        {contact.heading}
      </Text>
      <p className="lede">{contact.lede}</p>
      <p>{contact.replyTime}</p>
      <p>
        {contact.emailIntro} <DarkLink href={`mailto:${site.email}`}>{site.email}</DarkLink>
      </p>
    </div>
  )
}

type BirdPhoto = {
  src: string
  width: number
  height: number
  webp?: string
  avif?: string
}

export function SiteFooter({ logo, birdPhoto, logoHref }: { logo?: string; birdPhoto: BirdPhoto | null; logoHref?: string }) {
  const year = new Date().getFullYear()
  const birdsAlt = "My birds Jonny and Jiraiya."
  const birdSizes = `(max-width: ${parseInt(theme.spacing[64]) + 2 * parseInt(gutter.mobile)}px) calc(100vw - 2 * ${gutter.mobile}), ${theme.spacing[64]}`

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__row">
          <StudioLogo src={logo} href={logoHref} />
          <p className="site-footer__location">{site.locality}</p>
          <DarkLink href={`mailto:${site.email}`}>{site.email}</DarkLink>
          <DarkLink href={site.portfolioUrl}>{footer.portfolio}</DarkLink>
          <DarkLink href={privacy.path}>{footer.privacy}</DarkLink>
        </div>
        <div className="site-footer__credit">
          <p>{footer.copyrightMark} <span data-footer-year>{year}</span> {site.name}</p>
          <p>
            {footer.creditIntro}{" "}
            <button type="button" className="site-footer__birds" aria-controls="birds-popover" aria-expanded="false" {...{ popovertarget: "birds-popover" }} data-birds-trigger>
              {footer.birds}
            </button>.
          </p>
        </div>
        <div id="birds-popover" className="site-footer__popover" {...{ popover: "auto" }} data-birds-popover>
          <div className="about__decorations" aria-hidden="true">
            <PhotoSparkle />
          </div>
          {birdPhoto ? (
            <picture>
              {birdPhoto.avif && <source type="image/avif" srcSet={birdPhoto.avif} sizes={birdSizes} />}
              {birdPhoto.webp && <source type="image/webp" srcSet={birdPhoto.webp} sizes={birdSizes} />}
              <img src={birdPhoto.src} width={birdPhoto.width} height={birdPhoto.height} alt={birdsAlt} loading="lazy" decoding="async" />
            </picture>
          ) : (
            <div className="img-slot site-footer__birds-placeholder" role="img" aria-label={birdsAlt} data-empty-slot="jonny-jiraiya">
              <span aria-hidden="true">Jonny and Jiraiya</span>
            </div>
          )}
        </div>
      </div>
    </footer>
  )
}

// The privacy page (/privacy). Its header has only the logo and a link
// home: the landing nav's # links would not work on another page, and
// there is no sticky bar.
export function PrivacyHeader({ logo }: { logo?: string }) {
  return (
    <>
      <a className="skip-link" href="#main">
        {header.skipLink}
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <StudioLogo src={logo} href="/" />
          <span className="site-header__back">
            <Link href="/">{privacy.back}</Link>
          </span>
        </div>
      </header>
    </>
  )
}

function PrivacyParagraph({ pieces }: { pieces: PrivacyPiece[] }) {
  return (
    <Text variant="sub" color="primary">
      {pieces.map((piece, i) =>
        typeof piece === "string" ? (
          <React.Fragment key={i}>{piece}</React.Fragment>
        ) : (
          <Link key={i} href={piece.href}>
            {piece.text}
          </Link>
        ),
      )}
    </Text>
  )
}

// "December 4, 2026" from "2026-12-04", read as a calendar day (UTC), so
// the build machine's time zone never moves it.
const privacyDate = new Intl.DateTimeFormat("en-CA", { dateStyle: "long", timeZone: "UTC" }).format(new Date(`${privacy.lastUpdated}T00:00:00Z`))

export function PrivacyContent() {
  return (
    <article className="container section privacy" aria-labelledby="privacy-heading">
      <div className="privacy__intro">
        <Text variant="h1" color="secondary" id="privacy-heading">
          {privacy.heading}
        </Text>
        <p className="small privacy__updated">
          {privacy.lastUpdatedLabel} <time dateTime={privacy.lastUpdated}>{privacyDate}</time>
        </p>
        {privacy.intro.map((pieces, i) => (
          <PrivacyParagraph key={i} pieces={pieces} />
        ))}
      </div>
      {privacy.sections.map((section) => (
        <section key={section.heading} className="privacy__section">
          <Text variant="h3" as="h2" color="secondary">
            {section.heading}
          </Text>
          {section.paragraphs.map((pieces, i) => (
            <PrivacyParagraph key={i} pieces={pieces} />
          ))}
        </section>
      ))}
    </article>
  )
}

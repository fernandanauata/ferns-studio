import * as React from "react"
import { Check, ChevronDown, ChevronLeft, ChevronRight, Menu } from "lucide-react"
import { Badge } from "../../design-system/Components/Atoms/Badge.tsx"
import { Button } from "../../design-system/Components/Atoms/Button.tsx"
import { IconButton } from "../../design-system/Components/Atoms/IconButton.tsx"
import { Eyebrow } from "../../design-system/Components/Atoms/Eyebrow.tsx"
import { Link } from "../../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../../design-system/Components/Atoms/Text.tsx"
import { ImagePlaceholder } from "../ImagePlaceholder.tsx"
import { Chip } from "../Chip.tsx"
import { DarkLink } from "../DarkLink.tsx"
import {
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
import { projects } from "../../data/projects.ts"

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

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main">
        {header.skipLink}
      </a>
      <header className="site-header">
        <div className="container site-header__inner">
          <span className="site-header__name">{site.name}</span>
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

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container hero__grid">
        <div className="hero__copy">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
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
          <div className="hero__figure">
            <ImagePlaceholder id="hero-evergreen" className="hero__evergreen" loading="eager" />
            <ImagePlaceholder id="hero-shop" loading="eager" priority />
            <ImagePlaceholder id="hero-parrotlet" className="hero__bird" loading="eager" />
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

export function RecentWork() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <SectionIntro id="work-heading" heading={recentWork.heading} />
        <ul className="grid-3">
          {projects.map((project) => {
            const title = project.title.trim()
            const service = project.service.trim()
            const outcome = project.outcome.trim()
            const complete = title && service && outcome && images[project.image].alt.trim()
            return (
              <li key={project.image} data-incomplete-project={complete ? undefined : project.image}>
                <Surface tone={project.tone}>
                  <div className="project">
                    <ImagePlaceholder id={project.image} />
                    <Text variant="h3" color="secondary">{title || recentWork.preview.title}</Text>
                    <Badge size="md">{service || recentWork.preview.service}</Badge>
                    <Text variant="sub">{outcome || recentWork.preview.outcome}</Text>
                  </div>
                </Surface>
              </li>
            )
          })}
        </ul>
      </div>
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
          <Text variant="subheading" color="primary">{productTeams.body}</Text>
          <p className="visually-hidden" id="product-skills">
            {productTeams.skillsLabel}
          </p>
          <ul className="skill-chip-list" role="list" aria-labelledby="product-skills">
            {productTeams.skills.map((skill) => (
              <li key={skill}>
                <Chip label={skill} />
              </li>
            ))}
          </ul>
          <div className="button-row">
            <Button href={site.portfolioUrl} variant="secondary">
              {productTeams.cta}
            </Button>
          </div>
        </div>
        <ImagePlaceholder id="product-teams" />
      </div>
    </section>
  )
}

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--tint" aria-labelledby="steps-heading">
      <div className="container">
        <SectionIntro id="steps-heading" heading={steps.heading}>
          <Text variant="subheading" color="primary">{steps.intro}</Text>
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
            <li key={plan.name} className={bestValue ? "plan-card plan-card--recommended" : "plan-card"}>
              <Surface tone={plan.tone} as="article">
                <div className="plan">
                  <div className="plan__badges">
                    {bestValue ? <Badge size="md">{plans.bestValueBadge}</Badge> : null}
                  </div>
                  <Text variant="h3" color="secondary">
                    {plan.name}
                  </Text>
                  <p className="plan__price">from {formatPrice(plan.startingPrice)}</p>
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
                    data-plan={plan.need}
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
          <span className="testimonials__mark" aria-hidden="true">
            “
          </span>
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
                <Text variant="emphasisLarge" as="span">{item.q}</Text>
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

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__identity">
          <ImagePlaceholder id="footer-mountains" className="site-footer__illustration" />
          <p>{footer.line}</p>
        </div>
        <DarkLink href={`mailto:${site.email}`}>{site.email}</DarkLink>
        <DarkLink href={site.portfolioUrl}>{footer.portfolio}</DarkLink>
      </div>
    </footer>
  )
}

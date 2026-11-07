import * as React from "react"
import { ArrowRight, Check, ChevronDown, Star } from "lucide-react"
import { Badge } from "../../design-system/Components/Atoms/Badge.tsx"
import { Button } from "../../design-system/Components/Atoms/Button.tsx"
import { Eyebrow } from "../../design-system/Components/Atoms/Eyebrow.tsx"
import { Link } from "../../design-system/Components/Atoms/Link.tsx"
import { Surface } from "../../design-system/Components/Atoms/Surface.tsx"
import { SystemIcon } from "../../design-system/Components/Atoms/SystemIcon.tsx"
import { Text } from "../../design-system/Components/Atoms/Text.tsx"
import { ImagePlaceholder } from "../ImagePlaceholder.tsx"
import { DarkLink } from "../DarkLink.tsx"
import {
  contact,
  ctaLines,
  footer,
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
import { projects } from "../../data/projects.ts"

// Page sections. Every one renders to static HTML at build time; none of
// them ship JavaScript. Only the contact form is an island.

// Every call to action goes straight to the form, not the section intro.
const FORM_HREF = "#contact-form"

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
          {/* 768 to 1279px: the same links behind a Menu button, so the name,
              the menu and the call to action fit on one row. Only one of the
              two navs is displayed at any width. */}
          <details className="site-header__menu" data-header-menu>
            <summary>
              <span>{header.menu}</span>
              <SystemIcon size="sm">
                <ChevronDown />
              </SystemIcon>
            </summary>
            <nav className="site-header__menu-panel" aria-label="Page sections">
              <NavList />
            </nav>
          </details>
          <span className="site-header__cta">
            <Button href={FORM_HREF} fullWidth="never">
              {header.cta}
            </Button>
          </span>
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
            <Button href={FORM_HREF}>{hero.primaryCta}</Button>
            <Button href="#plans" variant="secondary">
              {hero.secondaryCta}
            </Button>
          </div>
          <p className="small">{hero.note}</p>
        </div>
        <div className="hero__art">
          <div className="hero__hill" aria-hidden="true" />
          <div className="hero__figure">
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
      <Button href={FORM_HREF} fullWidth="always">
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
        <SectionIntro id="services-heading" heading={services.heading} />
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
      </div>
    </section>
  )
}

// Each card is one link to the project, named by its title and the visible
// "See the project" label. Nothing inside the card is interactive.
export function RecentWork() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <SectionIntro id="work-heading" heading={recentWork.heading}>
          <p className="lede">{recentWork.intro}</p>
        </SectionIntro>
        <ul className="grid-3">
          {projects.map((project, index) => {
            const titleId = `project-${index + 1}-title`
            const linkId = `project-${index + 1}-link`
            return (
              <li key={project.image}>
                <a className="project-card" href={project.url} aria-labelledby={`${titleId} ${linkId}`}>
                  <Surface tone={project.tone}>
                    <div className="project">
                      <ImagePlaceholder id={project.image} />
                      <Text variant="h3" color="secondary" id={titleId}>
                        {project.title}
                      </Text>
                      <div className="project__badges">
                        <Badge size="md">{project.service}</Badge>
                      </div>
                      <dl className="project__facts">
                        <div>
                          <dt>{recentWork.problemLabel}</dt>
                          <dd>{project.problem}</dd>
                        </div>
                        <div>
                          <dt>{recentWork.deliveredLabel}</dt>
                          <dd>{project.delivered}</dd>
                        </div>
                      </dl>
                      <span className="project__link" id={linkId}>
                        {recentWork.link}
                        <SystemIcon size="sm">
                          <ArrowRight />
                        </SystemIcon>
                      </span>
                    </div>
                  </Surface>
                </a>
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
          <p className="lede">{productTeams.body}</p>
          <p className="visually-hidden" id="product-skills">
            {productTeams.skillsLabel}
          </p>
          <ul className="tag-list" aria-labelledby="product-skills">
            {productTeams.skills.map((skill) => (
              <li key={skill} className="tag">
                {skill}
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
          <p className="lede">{steps.intro}</p>
        </SectionIntro>
        <ol className="steps">
          {steps.items.map((step, index) => (
            <li className="step" key={step.title}>
              <ImagePlaceholder id={step.image} className="icon-slot" />
              <span className="step__number">Step {index + 1}</span>
              <Text variant="h3" color="secondary">
                {step.title}
              </Text>
              <Text variant="sub">{step.body}</Text>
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

if (plans.mostChosen !== null && !plans.items.some((plan) => plan.name === plans.mostChosen))
  throw new Error(`plans.mostChosen is "${plans.mostChosen}", which is not a plan name.`)

export function Plans() {
  return (
    <section id="plans" className="section section--subtle" aria-labelledby="plans-heading">
      <div className="container">
        <SectionIntro id="plans-heading" heading={plans.heading}>
          <p className="lede">{plans.sub}</p>
        </SectionIntro>
        <ul className="grid-3">
          {plans.items.map((plan) => {
            const mostChosen = plan.name === plans.mostChosen
            return (
            <li key={plan.name} className={mostChosen ? "plan-card plan-card--recommended" : "plan-card"}>
              <Surface tone={plan.tone} as="article">
                <div className="plan">
                  <div className="plan__badges">
                    <Badge size="md">{plans.placeholderBadge}</Badge>
                    {mostChosen ? <Badge size="md">{plans.mostChosenBadge}</Badge> : null}
                  </div>
                  <Text variant="h3" color="secondary">
                    {plan.name}
                  </Text>
                  <p className="plan__price">{plan.price}</p>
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
                  <p className="plan__turnaround">{plan.turnaround}</p>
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
        <div className="plans__note">
          <CtaLine lead={plans.note.lead} link={plans.note.link} />
        </div>
      </div>
    </section>
  )
}

const QUOTE_TONES = ["cream", "sage"] as const

// The featured review comes first and shows as the larger card; the rest
// keep their order in testimonials.ts.
const orderedTestimonials = [...testimonials.filter((t) => t.featured), ...testimonials.filter((t) => !t.featured)]

export function Testimonials() {
  return (
    <section id="testimonials" className="section" aria-labelledby="testimonials-heading">
      <div className="container">
        <SectionIntro id="testimonials-heading" heading={testimonialsCopy.heading} />
        <ul className="testimonial-grid">
          {orderedTestimonials.map((t, index) => (
            <li key={t.name} className={t.featured ? "testimonial testimonial--featured" : "testimonial"}>
              <Surface tone={t.featured ? "sage" : QUOTE_TONES[(index + 1) % QUOTE_TONES.length]}>
                <figure className="quote">
                  <span className="stars">
                    <span className="stars__icons" aria-hidden="true">
                      {[0, 1, 2, 3, 4].map((n) => (
                        <SystemIcon size="sm" key={n}>
                          <Star fill="currentColor" />
                        </SystemIcon>
                      ))}
                    </span>
                    <span className="visually-hidden">{testimonialsCopy.starsLabel}</span>
                  </span>
                  <blockquote>
                    <p>{t.quote}</p>
                  </blockquote>
                  <figcaption>
                    <span className="quote__name">{t.name}</span>
                    <span className="quote__project">{t.projectType}</span>
                  </figcaption>
                </figure>
              </Surface>
            </li>
          ))}
        </ul>
        <div className="section__cta">
          <CtaLine {...ctaLines.afterTestimonials} />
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
                <span>{item.q}</span>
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
        <p>{footer.line}</p>
        <DarkLink href={`mailto:${site.email}`}>{site.email}</DarkLink>
        <DarkLink href={site.portfolioUrl}>{footer.portfolio}</DarkLink>
      </div>
    </footer>
  )
}

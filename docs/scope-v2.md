# Scope v2

Fernanda's scope for the services landing page, saved word for word on
2026-11-09. It adds to the plan in [handoff.md](handoff.md); it does not
replace it. Conflicts with the current plan, the proposed phases and what
still needs Fernanda's input are in handoff.md, section "Scope v2".

## Scope

Improve my freelance web and brand design landing page based on the requirements below.

### Context

I'm an independent designer based in Vancouver, BC, offering:

* Website design and development
* Logo design and brand identity
* Print and marketing materials

My target customers are independent shops, cafés, studios, makers, and service-based businesses in Vancouver and the surrounding areas.

Many of these customers have limited technical knowledge, are concerned about agency pricing, and may have had frustrating experiences with DIY website builders.

The website should help them feel that working with me is approachable, affordable relative to a traditional agency, professional, and straightforward.

Primary conversion goal: Encourage qualified visitors to book a free 30-minute consultation.

Secondary conversion goal: Encourage visitors to send a simple project inquiry.

### Important Design Constraints

Preserve the existing brand identity and overall page structure.

The current visual direction includes:

* Soft sage green and deep forest green
* Warm cream backgrounds
* Subtle blush and plum accents
* Playful, tactile 3D illustrations
* Editorial typography
* Rounded cards and generous whitespace
* A warm, boutique-inspired aesthetic

Do not replace this with a generic SaaS landing page.

Use the existing design tokens, components, and shared styles wherever possible. Do not introduce arbitrary colours, typography, spacing, or new component patterns when existing ones can be reused.

Follow WCAG 2.2 AA accessibility guidelines and established UX heuristics.

Keep the writing conversational, concise, natural, and welcoming. Avoid marketing buzzwords, jargon, corporate language, exaggerated claims, and em dashes.

### 1. Improve the Hero's Value Proposition

Keep the current headline:

"Need a website or a logo? I'm a designer right in your neighbourhood."

It's approachable, direct, and speaks to the customer's immediate needs.

Update the supporting copy to emphasize that I provide personal guidance throughout the design process.

Suggested direction:

"Custom websites and branding for Vancouver small businesses. I'll guide you from the first idea to launch, without the agency hassle."

You can refine this slightly for readability and length, but maintain the same meaning.

#### Primary CTA

Use:

"Book a free 30-minute chat"

Add optional reassurance near the CTA:

"No pressure, no preparation needed."

The primary CTA must lead to an actual scheduling experience if a booking link is configured.

If scheduling isn't configured yet, preserve the existing functionality and clearly identify what needs to be connected. Do not create a fake calendar or broken link.

Keep the secondary CTA for exploring services.

### 2. Vancouver Illustration Placeholders and Asset List

I want the page to feel connected to Vancouver in a subtle way, with no clichés such as flags, tourist imagery or maple leaves.

I will create the illustrations myself. Do not create, generate or source any illustration, icon, SVG artwork or emoji for this.

#### What you do

1. Propose 2 placements at most:
   * Hero: a small decorative element that sits with the existing storefront illustration without competing with it or the bird.
   * Footer: a small illustration beside "Independent designer based in Vancouver, BC."
2. Build a placeholder slot at each placement using existing components and tokens. Each slot has fixed dimensions so the final asset drops in with no layout shift, is marked decorative for assistive technology, and is clearly labelled as a placeholder in the code.
3. Add "replace illustration placeholders" to the launch checklist so a placeholder cannot ship by accident.

#### What you tell me

Give me an asset list in docs/handoff.md. For each asset:

* Where it goes and what it should depict
* Exact file name, following the naming convention of the existing image assets in the repo, and the folder it belongs in
* Pixel dimensions, aspect ratio and export scale
* File format and whether it needs a transparent background
* Target file size
* Anything I need to match from the existing illustrations, such as lighting direction, perspective and palette

Motifs I am considering, so you can suggest which fits each slot: a mountain silhouette, a West Coast evergreen or cedar, an ocean wave, a ferry silhouette, a coffee cup, a Pacific Northwest bird that matches my existing bird.

Do not add illustrations to any other section.

### 3. Audit Section Hierarchy and Readability Against My Design System

Audit the page's visual hierarchy: heading sizes and weights, heading contrast, supporting text readability, card text density, spacing between sections, CTA prominence and mobile readability.

Some section headings and supporting labels currently blend into the soft backgrounds.

#### Hard rule

My design system is the source of truth. Every fix must use a token or type style that already exists in it.

* Do not invent typography rules, sizes, weights, line heights, spacing values or colours.
* Do not change token values.
* Do not add one-off overrides.

If something fails and no existing token or style fixes it, do not fix it. List it in docs/handoff.md with the measured value (for example the contrast ratio), where it happens, and 1 or 2 options for me to decide.

#### What to check

* Text contrast meets WCAG AA.
* Section headings stand out clearly while keeping the editorial, minimalist look. Not everything bold or oversized.
* Interactive elements have visible hover, focus and active states.
* Tap targets and spacing on mobile.
* Reduced motion preferences are respected.

Before changing anything, show me the list of proposed swaps as "element: current style to design system style" and wait for my approval.

### 4. Improve the Services Section

The existing three service categories are:

1. Websites
2. Logos and branding
3. Print and marketing

Keep these services, the card layout and the icons.

#### Visual change

Two of the three cards (Logos and branding, Print and marketing) currently share the same cream background, while Websites is sage. Give each card its own background so the three read as distinct services. Use only existing background tokens from my design system, check body and heading text contrast on each, and show me the three proposed tokens before applying them.

However, make it clearer that clients can hire me for a complete business identity rather than having to coordinate multiple designers.

For example, add a brief statement near the section:

"Need everything to feel connected? I can help bring your website, branding, and printed materials together."

Keep this concise, and avoid creating an additional large section.

Make the content benefit-oriented rather than focused on design deliverables alone.

#### Buyer perspective

A small shop owner wants to know:

* Can you make my business look professional?
* Will my website be easy for customers to use?
* Can you make my logo, website, and packaging feel consistent?
* Will you guide me through decisions I don't understand?

Make sure the section helps answer these questions.

### 5. Keep the Projects Section as Placeholders, With No Links

Important: My portfolio projects are still being prepared, and these cards will not open another page.

Do not invent clients, project results, testimonials, case studies, screenshots, statistics or client names.

Do not remove the section or fill it with fictional work.

#### Remove every link and link affordance

* Cards are not links or buttons. Remove anchors, `href="#"`, click handlers and keyboard focus from the cards.
* Remove anything that suggests a card can be opened: arrows, "View project" or "Read more" labels, pointer cursor, hover lift, hover colour change, underlines.
* Remove the link field from the project data and the link guard from the build.

#### Presentation

* Make unfinished content clearly unfinished, with a subtle "Projects coming soon" or "Case studies in progress" treatment, so it reads as intentional and not broken.
* Preserve image dimensions and layout consistency.
* Keep the component ready to take a real title, service, description and image later.

### 6. Reduce Friction in the Contact Section

The existing contact form feels too long for someone making their first inquiry.

Simplify the initial experience to the essentials.

#### Required fields

* Name
* Email address
* What do you need help with?

Suggested options for the project type:

* Website
* Logo and branding
* Website and branding
* Print and marketing
* Not sure yet

#### Optional fields

* Business name
* Short message

Do not require a budget range at the initial stage.

If budget collection is useful for qualification, consider making it optional or moving it to a later conversation.

Remove fields that do not help a customer start the conversation.

Detailed questions do not belong on this form. After someone gets in touch, I will send them a separate questionnaire to prepare for our call. Do not build that questionnaire. List every field you remove from the current form in docs/handoff.md so I can reuse it there.

#### Form UX requirements

* Use clear, human-friendly labels.
* Clearly distinguish optional fields.
* Make validation and error messages accessible.
* Use appropriate input types and autocomplete attributes.
* The form does not send yet. It shows "Your message is ready" with a copy button. Keep that behaviour until I pick a form service. Do not wire up a service or report sending as verified.
  *(Note 2026-12-03: the form service was chosen and built: a same-site Cloudflare Worker, Google Apps Script and a private Sheet, with Turnstile spam protection. Fernanda verified sending on the test site. See [handoff.md](handoff.md#contact-form-backend-plan).)*
* Provide clear success and failure feedback.
* Do not expose private information or credentials in client-side code.

#### Contact section heading

Keep the friendly direction of:

"Tell me about your business."

Consider supportive copy such as:

"Have a project in mind, or just an idea? Tell me a little about it and I'll get back to you."

Use a warm, non-judgmental tone.

### 7. Clarify Pricing Without Overcomplicating It

Keep the existing pricing cards and current starting prices.

Do not invent new prices, inclusions, deliverables, timelines, or policies.

Add a short reassurance below the pricing cards:

"Every project starts with a clear scope and quote, so you know what to expect before we begin."

Consider whether recurring expenses such as domains, hosting, or platform subscriptions should be explained.

If these details aren't specified in the codebase, flag them as content decisions rather than inventing a policy.

Make it clear that the listed prices are starting points, not guaranteed fixed quotes.

Avoid unnecessary pricing tables or complex comparisons.

### 8. Preserve the Four-Step Process

The existing four-step process is a strong section.

Keep its overall structure and illustrations.

Evaluate whether the copy reassures customers that:

* They don't need technical knowledge.
* I guide them through the process.
* They can provide feedback.
* They'll understand what happens before launch.

Make small copy adjustments where necessary.

Avoid expanding the section or making it feel like a complicated agency workflow.

### 9. Preserve the Separate Product/UX Offering

The page includes a secondary section for product and app design.

Keep it, because it's another part of my professional work.

However, ensure it stays visually secondary to my website and branding services.

My primary target for this landing page is a small business owner looking for a website, logo, or branding.

Don't let the product-design offering confuse that positioning.

### 10. Technical and Design System Requirements

Before editing:

1. Inspect the existing page architecture and relevant components.
2. Identify reusable design tokens and shared styles.
3. Review the responsive layout and current CTA destinations.
4. Identify the contact form's existing submission logic.
5. Create a concise implementation plan.

During implementation:

* Follow the project's existing component conventions.
* Reuse existing tokens.
* Avoid unnecessary dependencies.
* Avoid duplicated styles or components.
* Keep decorative assets lightweight.
* Preserve SEO and semantic HTML.
* Ensure keyboard accessibility.
* Test mobile, tablet, and desktop layouts.
* Respect prefers-reduced-motion.
* Avoid layout shifts from images or animation.
* Do not modify unrelated pages or components.

### Deliverables

Implement the improvements in the existing codebase, phase by phase, after I approve the plan.

After implementation, provide:

1. A summary of changes made, organized by page section.
2. A list of files modified.
3. Any new illustrations or visual assets added.
4. Accessibility improvements.
5. Any content or functionality that still requires my input, particularly booking integration, pricing policies, and unfinished portfolio projects.
6. Results of available build, lint, and type checks.

### Final Design Goal

The page should feel like visiting a thoughtful independent design studio in Vancouver.

It should be:

* Professional but not corporate
* Friendly but not childish
* Creative but not overwhelming
* Local but not touristy
* Transparent but not overly detailed
* Premium without feeling unaffordable

Most importantly, a busy Vancouver small business owner should understand within a few seconds:

"She can help my business look professional, she'll guide me through everything, and I can comfortably reach out without knowing anything about web design.

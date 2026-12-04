# Edit the landing page copy

Open the file for the part of the page you want to change. Search for
the current wording or the name in the middle column.

| On the page | What to look for | File |
|---|---|---|
| Page title, search description, service areas, navigation, hero, shared buttons and footer | `site`, `serviceAreas`, `nav`, `hero`, `formCta`, `footer` | [site-copy.ts](../src/data/site-copy.ts) |
| Services, How it works, product design, and the Recent work and Testimonials headings | `services`, `steps`, `productTeams`, `recentWork`, `testimonialsCopy` | [section-copy.ts](../src/data/section-copy.ts) |
| Plan names, starting prices, timelines and what's included | `plans.items` | [plans.ts](../src/data/plans.ts) |
| FAQ heading, questions and answers | `questions.items` | [questions.ts](../src/data/questions.ts) |
| Contact intro and reply time, form labels, errors and messages | `contact`, `form` | [contact-copy.ts](../src/data/contact-copy.ts) |
| The About section and its "More about me" dialog | `about` | [section-copy.ts](../src/data/section-copy.ts) |
| The three Recent work cards | `projects` | [projects.ts](../src/data/projects.ts) |
| Client names, project types and original quotes | `testimonials` | [testimonials.ts](../src/data/testimonials.ts) |
| The privacy page: title, search description, "Last updated" date and every section | `privacy` | [privacy-copy.ts](../src/data/privacy-copy.ts) |
| Image filenames and alt text | Find the slot ID, such as `project-1` | [images.ts](../src/data/images.ts) |

## Common edits

- **Set the reply time.** In `contact-copy.ts`, replace the text in quotes
  after `replyTime:`. Use a timeframe you can reliably meet.
- **Edit a question or answer.** In `questions.ts`, each entry has a
  `q` for the question and an `a` for the answer. The page follows the
  order of the entries. For price and timing, edit the plan file instead.
- **Update a plan.** In `plans.ts`, find it by `name`. Use a plain
  number for `startingPrice`, such as `2400`. The page formats it as
  $2,400 CAD. Edit the quoted `turnaround` text for timing. The FAQ
  picks up both changes automatically. If you rename a plan, check
  `bestValue`. A plan's `need` is the text the contact form shows after
  "Asking about" when someone clicks "Request this plan".
- **Finish the About section.** In `section-copy.ts`, edit `about`. The
  length guide is in the comment above it: heading up to 36 characters,
  intro up to 170, dialog title up to 24, two paragraphs up to 200 each,
  the two photo tags up to 24 each. Set `draft` to `false` when the
  wording is final. The portrait is `public/images/about-portrait.webp`;
  the [image guide](../IMAGES.md) says how it is cropped by screen width.
- **Finish a Recent work card.** In `projects.ts`, fill in `title`,
  `service`, `outcome`, `needed` and `delivered`, and add a `link` if the
  project has a real destination. Keep the title to one line (up to 22
  characters) and the outcome to one sentence (up to 110). Replace the
  sample image for the matching slot and fill in its alt text in
  `images.ts`. See the [image guide](../IMAGES.md) for filenames and
  export sizes.

For text edits, keep the surrounding quotes, commas and braces. Text
inside double quotes can include apostrophes, as in `"I'll reply soon."`.
Keep any `${...}` expressions in backticks intact. They insert values
such as the email address or plan prices. Keep client quotes verbatim.
Use sentence case and plain words. Button labels start with a verb and
stay one to three words. Avoid dashes and use link labels that say
where they go.

## Preview your changes

1. Open a terminal in the project folder.
2. Run `npm run dev` and open the localhost address it prints. Save
   your edits and the dev preview updates as you work.
3. Run `npm run check` after editing. Before launch, run
   `npm run build`. It flags unfinished copy and missing project details.

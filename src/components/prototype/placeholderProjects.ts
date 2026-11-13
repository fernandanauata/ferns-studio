// PROTOTYPE ONLY. Placeholder content for the project preview dialog
// prototype (src/pages/prototype/[name].astro). Nothing here is a real
// project, client or outcome, and none of it reaches the production build.
// The three projects differ in length on purpose, to show how much content
// the dialog holds comfortably: short, medium and long.

export interface PlaceholderProject {
  id: string
  title: string
  category: string
  /** One sentence, the same role as the outcome line on today's cards. */
  outcome: string
  needed: string
  delivered: string[]
  tone: "sage" | "cream" | "sky"
  /** Sample artwork already in public/images. */
  image: { src: string; alt: string }
}

const sample = (n: number) => ({
  src: `/images/project-${n}.webp`,
  alt: `Placeholder image for placeholder project ${n}`,
})

export const placeholderProjects: PlaceholderProject[] = [
  {
    id: "one",
    title: "Placeholder project 1",
    category: "Placeholder: Websites",
    outcome: "Placeholder outcome. One short sentence about the result.",
    needed: "Placeholder. One sentence on what the client needed.",
    delivered: ["Placeholder item one", "Placeholder item two"],
    tone: "cream",
    image: sample(1),
  },
  {
    id: "two",
    title: "Placeholder project 2",
    category: "Placeholder: Branding",
    outcome:
      "Placeholder outcome. A medium length sentence about what changed for the business after the project.",
    needed:
      "Placeholder. Two sentences on what the client needed. This is the medium length example, close to what most projects would have.",
    delivered: [
      "Placeholder item one",
      "Placeholder item two",
      "Placeholder item three",
      "Placeholder item four",
    ],
    tone: "sage",
    image: sample(2),
  },
  {
    id: "three",
    title: "Placeholder project 3, with a longer title that wraps",
    category: "Placeholder: Print and marketing",
    outcome:
      "Placeholder outcome. A long sentence, to show how the card and the dialog hold up when the result needs more words than usual to explain properly.",
    needed:
      "Placeholder. This is the long example. It has four sentences on what the client needed. It is here to show when the dialog starts to scroll on a phone. If your real projects need this much text, the dialog is close to its comfortable limit.",
    delivered: [
      "Placeholder item one, a longer line that wraps onto a second line on phones",
      "Placeholder item two",
      "Placeholder item three",
      "Placeholder item four",
      "Placeholder item five",
      "Placeholder item six",
    ],
    tone: "sky",
    image: sample(3),
  },
]

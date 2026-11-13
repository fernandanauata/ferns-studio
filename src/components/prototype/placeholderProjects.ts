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
  tone: "sage" | "cream"
  /** Sample artwork already in public/images. The first is the main image. */
  images: { src: string; alt: string }[]
}

const sample = (n: number, project: number, position: number) => ({
  src: `/images/project-${n}.webp`,
  alt: `Placeholder image ${position} of 3 for placeholder project ${project}`,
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
    images: [sample(1, 1, 1), sample(2, 1, 2), sample(3, 1, 3)],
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
    images: [sample(2, 2, 1), sample(3, 2, 2), sample(1, 2, 3)],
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
    tone: "cream",
    images: [sample(3, 3, 1), sample(1, 3, 2), sample(2, 3, 3)],
  },
]

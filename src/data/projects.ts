// Projects for the "Recent work" section. Every text field stays
// "TODO(Fernanda): ..." until it is written; npm run build fails while any
// TODO(Fernanda) remains. Set url to show a "View project" link; without a
// url the card is not a link and has no hover effect.

import type { ImageId } from "./images.ts"

export interface Project {
  title: string
  /** The service, shown as a Badge, such as Logo, Website or Print. */
  service: string
  problem: string
  delivered: string
  image: ImageId
  tone: "sage" | "cream"
  /** Optional link to the live project or a case study. */
  url?: string
}

export const projects: Project[] = [
  {
    title: "TODO(Fernanda): ...",
    service: "TODO(Fernanda): ...",
    problem: "TODO(Fernanda): ...",
    delivered: "TODO(Fernanda): ...",
    image: "project-1",
    tone: "cream",
  },
  {
    title: "TODO(Fernanda): ...",
    service: "TODO(Fernanda): ...",
    problem: "TODO(Fernanda): ...",
    delivered: "TODO(Fernanda): ...",
    image: "project-2",
    tone: "sage",
  },
  {
    title: "TODO(Fernanda): ...",
    service: "TODO(Fernanda): ...",
    problem: "TODO(Fernanda): ...",
    delivered: "TODO(Fernanda): ...",
    image: "project-3",
    tone: "cream",
  },
]

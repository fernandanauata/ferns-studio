// Projects for the "Recent work" section. Every text field stays
// "TODO(Fernanda): ..." until it is written; npm run build fails while any
// TODO(Fernanda) remains. Every card is a link with a visible "See the
// project" label. url is "#" until the real address is set.

import type { ImageId } from "./images.ts"

export interface Project {
  title: string
  /** The service, shown as a Badge, such as Logo, Website or Print. */
  service: string
  problem: string
  delivered: string
  image: ImageId
  tone: "sage" | "cream"
  /** Where the card links: the live project or a case study. "#" for now. */
  url: string
}

export const projects: Project[] = [
  {
    title: "TODO(Fernanda): ...",
    service: "TODO(Fernanda): ...",
    problem: "TODO(Fernanda): ...",
    delivered: "TODO(Fernanda): ...",
    image: "project-1",
    tone: "cream",
    url: "#",
  },
  {
    title: "TODO(Fernanda): ...",
    service: "TODO(Fernanda): ...",
    problem: "TODO(Fernanda): ...",
    delivered: "TODO(Fernanda): ...",
    image: "project-2",
    tone: "sage",
    url: "#",
  },
  {
    title: "TODO(Fernanda): ...",
    service: "TODO(Fernanda): ...",
    problem: "TODO(Fernanda): ...",
    delivered: "TODO(Fernanda): ...",
    image: "project-3",
    tone: "cream",
    url: "#",
  },
]

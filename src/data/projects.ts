// Projects for "Recent work". Fill in the real title, category, and outcome
// before launch, and replace the sample artwork and add its alt text in
// images.ts. The preview labels empty fields. The production build checks
// for incomplete project markers rendered by the section.

import type { ImageId } from "./images.ts"

export interface Project {
  title: string
  /** The category shown as a badge, such as Websites, Branding, or Print. */
  service: string
  /** One sentence about the business outcome or visual transformation. */
  outcome: string
  image: ImageId
  tone: "sage" | "cream" | "sky"
}

export const projects: Project[] = [
  {
    title: "",
    service: "",
    outcome: "",
    image: "project-1",
    tone: "cream",
  },
  {
    title: "",
    service: "",
    outcome: "",
    image: "project-2",
    tone: "sage",
  },
  {
    title: "",
    service: "",
    outcome: "",
    image: "project-3",
    tone: "sky",
  },
]

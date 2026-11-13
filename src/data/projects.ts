// Projects for "Recent work". Each card opens a preview dialog.
//
// Fill in every field with the real project before launch, and replace the
// sample artwork and add its alt text in images.ts. While a field is empty
// the page shows clearly labelled sample text from recentWork.sample in
// section-copy.ts, and the dialog carries a "Sample content" badge. The
// production build stops on any project that is not complete.
//
// Length guide, so the three cards stay the same height without padding:
//   title     one line on the card: up to 22 characters
//   service   one or two words: Websites, Branding, Print
//   outcome   one medium sentence: 60 to 110 characters
//   needed    about two sentences
//   delivered about four short items
// The build reports a title or outcome that is over its limit.

import type { ImageId } from "./images.ts"

export const projectLimits = { title: 22, outcome: 110 } as const

export interface Project {
  /** Used in the dialog's id. Lowercase, no spaces. */
  id: string
  /** A short display title, not the full project name. */
  title: string
  /** The category shown as a badge, such as Websites, Branding, or Print. */
  service: string
  /** One sentence about what the project delivered or changed. */
  outcome: string
  /** Dialog: what the client or project needed. About two sentences. */
  needed: string
  /** Dialog: what I designed or delivered. About four short items. */
  delivered: string[]
  /** Dialog, optional: a real destination, such as the live website. */
  link?: { label: string; href: string }
  image: ImageId
  tone: "sage" | "cream" | "sky"
}

export const projects: Project[] = [
  {
    id: "one",
    title: "",
    service: "",
    outcome: "",
    needed: "",
    delivered: [],
    image: "project-1",
    tone: "cream",
  },
  {
    id: "two",
    title: "",
    service: "",
    outcome: "",
    needed: "",
    delivered: [],
    image: "project-2",
    tone: "sage",
  },
  {
    id: "three",
    title: "",
    service: "",
    outcome: "",
    needed: "",
    delivered: [],
    image: "project-3",
    tone: "sky",
  },
]

// Edit the contact heading, reply time, form fields and confirmation messages here.

import { site } from "./site-copy.ts"

// Radio cards for "What do you need" in the contact form. A plan's need must
// match one of these values exactly, so "Request this plan" can preselect it.
export const needOptions = ["Website", "Logo and branding", "Website and branding", "Print and marketing", "Not sure yet"] as const

export type NeedOption = (typeof needOptions)[number]

export const contact = {
  heading: "Tell me about your business.",
  lede: "Have a project in mind, or just an idea? Tell me a little about it and I'll get back to you.",
  // When I reply. Shown under the lede and in the form's ready and sent states.
  replyTime: "TODO(Fernanda): reply time",
  emailIntro: "Or email me at",
  formHeading: "Send me a message",
}

export const form = {
  name: { label: "Name", placeholder: "Alex Chen", error: "Enter your name, so I know who to reply to." },
  business: { label: "Business name", placeholder: "Main Street Bakery" },
  email: {
    label: "Email",
    placeholder: "name@example.com",
    helper: "I only use it to reply to you.",
    errorEmpty: "Enter your email address, like name@example.com.",
    errorInvalid: "Enter an email address, like name@example.com.",
  },
  need: {
    label: "What do you need help with?",
    // The line in the composed message: "Needs help with: Website".
    summaryLabel: "Needs help with",
    helper: "Pick the closest one. We can change it later.",
    error: "Pick what you need help with. If you're unsure, pick Not sure yet.",
  },
  message: {
    label: "Short message",
    placeholder: "I run a small bakery and need a simple website with our menu and hours.",
  },
  // Shown after the label of fields that can stay empty.
  optional: "(optional)",
  honeypot: "Leave this field empty",
  submit: "Send message",
  sending: "Sending message",
  sentHeading: "Message sent",
  sentBody: (name: string, email: string) =>
    `Thanks, ${name}. I'll reply to ${email} with ideas and next steps.`,
  failedBody: `Your message did not send. Check your connection and try again, or email me at ${site.email}.`,
  readyHeading: "Your message is ready",
  readyBody: `This form is not connected to email yet, so nothing was sent. Copy your message and email it to ${site.email}.`,
  readyFieldLabel: "Your message",
  copy: "Copy message",
  copied: `Message copied. Paste it into an email to ${site.email}.`,
  copyFailed: "Copying did not work. Select the text in the box and copy it yourself.",
  openEmail: "Open it in your email app",
  edit: "Edit message",
  subject: "New project enquiry",
}

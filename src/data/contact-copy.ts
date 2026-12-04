// Edit the contact heading, reply time, form fields and confirmation messages here.

import { site } from "./site-copy.ts"

export const contact = {
  heading: "Tell me about your business.",
  lede: "Tell me a little about your business or your idea. You don't need to have everything figured out yet.",
  // When I reply. Shown under the lede and in the form's ready and sent states.
  replyTime: "I'll reply as soon as I can.",
  emailIntro: "Or email me at",
  formHeading: "Send me a message",
}

// The first contact is three fields: name, email and a message. Anything
// more (business background, goals, budget, timeline) belongs to the
// discovery questionnaire sent after the first reply. See docs/handoff.md,
// "Client onboarding: two stages".
export const form = {
  name: { label: "Name", placeholder: "First name Last name", error: "Enter your name, so I know what to call you." },
  email: {
    label: "Email",
    placeholder: "name@example.com",
    helper: "I only use it to reply to you.",
    errorEmpty: "Enter your email address, like name@example.com.",
    errorInvalid: "Enter an email address, like name@example.com.",
  },
  message: {
    label: "Message",
    placeholder: "Tell me about your business, your idea, or what you'd like help with...",
    helper: "A few lines is enough.",
    error: "Add a line or two about what you have in mind, so I know how to help.",
  },
  // "Request this plan" adds this line above the message. The visitor can
  // remove it. In the composed message it reads "Asking about: Website".
  plan: { label: "Asking about", remove: "Remove" },
  honeypot: "Leave this field empty",
  submit: "Send message",
  // Under the send button, while the form can still be edited. The link
  // text and the rest of the line, in the order they read.
  privacyNotice: { link: "Read my privacy page", rest: " to see how I store and delete your details." },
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

// Edit FAQ entries in page order. q is the question and a is the answer.

import { formatPrice, plans } from "./plans.ts"
import { serviceRegion } from "./site-copy.ts"

/** ["a", "b", "c"] becomes "a, b and c". */
function listInWords(parts: string[]): string {
  return parts.length < 2 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`
}

export const questions = {
  heading: "Common questions",
  items: [
    {
      q: "Do I need to know anything about design or websites?",
      a: "No. Tell me about your business and I'll explain each step in plain words.",
    },
    {
      q: "Can you redesign or upgrade an existing website or logo?",
      a: "Yes. I can update what you already have or start fresh. We'll talk through what's working and what you'd like to change.",
    },
    {
      q: "How much does it cost?",
      a: `The plans above start at ${listInWords(
        plans.items.map((plan) => `${formatPrice(plan.startingPrice)} for ${plan.name}`),
      )}. After we talk, I'll send you a quote that shows what's included. Printing, photography and help writing your website text are quoted separately.`,
    },
    {
      q: "Do you ask for a deposit?",
      a: "Yes. I ask for 50% to start. The rest is due before I deliver the final files or launch your website.",
    },
    {
      q: "What ongoing website costs should I expect?",
      a: "You pay directly for your website address, hosting and any subscriptions, so the accounts stay in your name. We'll decide together who sets them up. I can handle setup for a separate fee, or you can set them up and give me the access I need to launch.",
    },
    {
      q: "How long does a project take?",
      a: `It depends on the plan: about ${listInWords(
        plans.items.map((plan) => `${plan.turnaround} for ${plan.name}`),
      )}. These estimates depend on when I receive your feedback and any text or photos. We'll agree on what I need and when.`,
    },
    {
      q: "What do I need to provide before we start?",
      a: "Before our first conversation, I’ll send you a brief questionnaire to fill out with a few details about your business and your customers. Once we chat and know what you need, I'll guide you on what to gather next, like text, photos, or existing logo files. If you're missing anything, we can easily talk through your options.",
    },
    {
      q: "How many rounds of changes are included?",
      a: "Each phase of your project includes two rounds of changes. I'll outline the phases in your quote. If you'd like more rounds or something outside the original quote, I'll confirm the cost before I start. Extra work can be priced by the hour or at a fixed price.",
    },
    {
      q: "Who owns the files when we finish?",
      a: "Once the final invoice is paid, you get the final design files and own the original work I created for you. Fonts, stock images and website subscriptions follow their own terms.",
    },
    {
      q: "Can I update my website myself after launch?",
      a: "We'll talk about what you'd like to update yourself, such as text or photos. When I launch your site, I'll show you how to make those updates.",
    },
    {
      q: "Can you help with updates after launch?",
      a: "If you'd like help with updates after launch, tell me when we talk about your website. We can discuss what help you'll need and what it would cost.",
    },
    {
      q: "Where are you based?",
      a: `I'm based in Vancouver, BC. I meet clients in person across ${serviceRegion}, and work remotely with clients anywhere.`,
    },
  ],
}

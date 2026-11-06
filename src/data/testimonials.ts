// Client reviews from Freelancer.com. Quotes are verbatim, word for word:
// never reword, correct, shorten or add to a quote. Only spaces around
// punctuation may be normalised. No dates and no prices.

export interface Testimonial {
  name: string
  projectType: string
  skills: string[]
  quote: string
  /** One review shows as the larger card. */
  featured?: boolean
}

export const testimonials: Testimonial[] = [
  {
    name: "Brennan",
    projectType: "Website mockup",
    skills: ["Website Design", "Graphic Design", "User Interface / IA"],
    quote: "Great Experience. Would highly recommend!",
  },
  {
    name: "Tamilchelvan",
    projectType: "Brochure design",
    skills: ["Graphic Design", "Brochure Design"],
    quote: "very good design sense and always on time. looking forward to work in future",
  },
  {
    name: "Former client",
    projectType: "Logo design",
    skills: ["Logo Design"],
    quote:
      "WOW, The perfect Freelancer, fast, proactive, talented, great value for money and a fantastic communicator. Highly recommended!! and will hire her again for sure.",
  },
  {
    name: "Jeffrey",
    projectType: "Logo and flyer design",
    skills: ["Graphic Design", "Logo Design", "Advertisement Design", "Flyer Design"],
    quote: "Courteous, quick and provides solid results.",
  },
  {
    name: "David",
    projectType: "Brochure design",
    featured: true,
    skills: ["Graphic Design"],
    quote:
      "never had such a great experience with a freelancer before, i admire the patience and the creativity will definitely hire again soon",
  },
  {
    name: "Ola",
    projectType: "Website graphics (WordPress)",
    skills: ["Graphic Design", "Photoshop"],
    quote: "She did a great job! I will hire and recommend her any time.",
  },
  {
    name: "Stephen",
    projectType: "Flyer design",
    skills: ["Graphic Design", "Flyer Design"],
    quote: "Very Fast and understanding. Perfect work. Will hire again",
  },
  {
    name: "Marcus",
    projectType: "Graphic design project",
    skills: ["Graphic Design"],
    quote: "Great designer, good communication and on time. Will use again",
  },
]

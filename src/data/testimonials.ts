// Client reviews. Quotes are verbatim, word for word: never reword,
// correct, shorten or add to a quote. Only spaces around punctuation may be
// normalised. No dates, no prices, no platform names and no ratings.
//
// Order is the order on the page: logo and website reviews first. The
// featured review shows as the larger card.

export interface Testimonial {
  name: string
  /** One plain line naming the project, shown under the name. */
  projectType: string
  quote: string
  /** One review shows as the larger card. */
  featured?: boolean
}

export const testimonials: Testimonial[] = [
  {
    name: "Former client",
    projectType: "Logo design",
    featured: true,
    quote:
      "WOW, Fernanda is the perfect Freelancer, fast, proactive, talented, great value for money and a fantastic communicator. Highly recommended!! and will hire her again for sure.",
  },
  {
    name: "Jeffrey",
    projectType: "Logo and flyer design",
    quote: "Courteous, quick and provides solid results.",
  },
  {
    name: "Brennan",
    projectType: "Website mockup",
    quote: "Great Experience. Would highly recommend!",
  },
  {
    name: "Ola",
    projectType: "Website graphics",
    quote: "She did a great job! I will hire and recommend her any time.",
  },
  {
    name: "David",
    projectType: "Brochure design",
    quote:
      "Never had such a great experience with a freelancer before, i admire the patience and the creativity will definitely hire again soon",
  },
  {
    name: "Tamilchelvan",
    projectType: "Brochure design",
    quote: "Very good design sense and always on time. Looking forward to work in future",
  },
  {
    name: "Stephen",
    projectType: "Flyer design",
    quote: "Very Fast and understanding. Perfect work. Will hire again",
  },
  {
    name: "Marcus",
    projectType: "Graphic design project",
    quote: "Great designer, good communication and on time. Will use again",
  },
]

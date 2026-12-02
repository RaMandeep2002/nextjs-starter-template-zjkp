export type Testimonial = {
  id: number;
  quote: string;
  /** The client's company */
  author: string;
};

/* Client quotes, word for word. 1 featured + 3 supporting.
   Used by the homepage testimonials and the About page. */
export const featuredTestimonial: Testimonial = {
  id: 1,
  quote:
    "Zoho is an extremely powerful tool in the right hands. Rahul and his team have helped us to get the most out of this tool. Rahul has been very good at communicating things, finishing the development tasks in a timely manner, and charging a fair and reasonable price. I would recommend SRG Digiworld to anyone needing a Zoho development team.",
  author: "USTI Operations",
};

export const supportingTestimonials: Testimonial[] = [
  {
    id: 2,
    quote:
      "Rahul and team have been outstanding partners from the very first meeting. The flexibility and dedication to ensuring 100% satisfaction for each project has been a breath of fresh air. We’ve been searching years for a partner like Rahul and are so exciting to continue scaling our operations with his support. We couldn’t be happier!",
    author: "C3 Transports",
  },
  {
    id: 3,
    quote:
      "Rahul is professional and kind, he goes above and beyond to satisfy his clients. If your looking for a Zoho specialist and someone you can communicate with go nowhere else.",
    author: "Deercraft Inc",
  },
  {
    id: 4,
    quote:
      "Great experience with the whole SRG DiGi WORLD team. I have worked with them regularly for the past 6 months and am very happy with the experience! Highly recommended.",
    author: "SG Window Tint",
  },
];

export const testimonials: Testimonial[] = [
  featuredTestimonial,
  ...supportingTestimonials,
];

/** "USTI Operations" -> "UO" */
export const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);

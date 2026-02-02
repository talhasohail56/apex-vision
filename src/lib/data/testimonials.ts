export interface Testimonial {
  name: string;
  role: string;
  company: string;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Chen",
    role: "CEO",
    company: "Meridian Health Systems",
    quote:
      "Apex Vision rebuilt our entire digital presence. Within 6 months, we went from invisible on Google to ranking for every key term in our market. The website they built is fast, clean, and our patients love it.",
  },
  {
    name: "Marcus Rivera",
    role: "Head of Growth",
    company: "Atlas Commerce Group",
    quote:
      "We were burning through ad spend with nothing to show for it. Apex Vision restructured everything — our ROAS went from 1.8x to over 5x. Their AI automation saved us 20+ hours a week on top of that.",
  },
  {
    name: "Priya Kapoor",
    role: "Founder",
    company: "Nova Financial Advisory",
    quote:
      "As a small firm competing with big names, we needed every advantage. Apex Vision gave us a website that builds instant trust and an SEO strategy that consistently brings in qualified leads. Worth every dollar.",
  },
];

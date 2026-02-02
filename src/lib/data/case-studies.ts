export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  services: string[];
  thumbnail: string;
  overview: string;
  challenge: string;
  solution: string;
  results: { metric: string; value: string }[];
  techStack: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "meridian-health",
    title: "Meridian Health Systems",
    industry: "Healthcare",
    services: ["Website Design & Development", "SEO Solutions"],
    thumbnail: "/placeholder-case-1.jpg",
    overview:
      "Meridian Health needed a modern patient-facing website that ranked for key medical terms in their region. Their existing site was slow, outdated, and invisible on Google.",
    challenge:
      "The legacy website scored 32 on Lighthouse performance, had no mobile optimization, and ranked on page 5+ for all target keywords. Patient acquisition through the website was nearly zero.",
    solution:
      "We rebuilt the site from scratch using Next.js with a focus on page speed and local SEO. Every service page was optimized for specific medical keywords. We implemented schema markup, optimized Core Web Vitals, and built a content hub for health topics.",
    results: [
      { metric: "Organic Traffic", value: "+340%" },
      { metric: "Page Load Time", value: "1.2s" },
      { metric: "Keyword Rankings", value: "47 in Top 10" },
      { metric: "Patient Inquiries", value: "+280%" },
    ],
    techStack: ["Next.js", "Tailwind CSS", "Sanity CMS", "Vercel"],
  },
  {
    slug: "atlas-commerce",
    title: "Atlas Commerce Group",
    industry: "E-Commerce",
    services: ["Digital Marketing", "AI Marketing & Automation"],
    thumbnail: "/placeholder-case-2.jpg",
    overview:
      "Atlas Commerce was spending heavily on ads with declining returns. They needed smarter targeting, better creatives, and automation to scale profitably.",
    challenge:
      "ROAS had dropped from 4.2x to 1.8x over 6 months. Ad fatigue was high, audience targeting was broad, and there was no automation in their email or retargeting flows.",
    solution:
      "We restructured their entire paid media strategy, implemented AI-powered audience segmentation, built automated email flows triggered by user behavior, and created a dynamic ad creative system that tested 50+ variations per campaign.",
    results: [
      { metric: "ROAS", value: "5.6x" },
      { metric: "Cost Per Acquisition", value: "-42%" },
      { metric: "Email Revenue", value: "+190%" },
      { metric: "Ad Creative Tests", value: "200+/month" },
    ],
    techStack: ["Meta Ads", "Google Ads", "Klaviyo", "Custom AI Pipeline"],
  },
  {
    slug: "nova-financial",
    title: "Nova Financial Advisory",
    industry: "Finance",
    services: ["Website Design & Development", "SEO Solutions", "Digital Marketing"],
    thumbnail: "/placeholder-case-3.jpg",
    overview:
      "Nova Financial wanted to establish authority in the competitive financial advisory space and generate qualified leads through digital channels.",
    challenge:
      "Competing against established firms with massive budgets. Their website looked generic, they had no SEO presence, and paid campaigns were unfocused.",
    solution:
      "We designed a premium, trust-building website with clear service pages and social proof. Implemented a targeted SEO strategy around long-tail financial planning keywords. Launched focused Google Ads campaigns for high-intent searches.",
    results: [
      { metric: "Qualified Leads", value: "+220%" },
      { metric: "Organic Rankings", value: "32 in Top 10" },
      { metric: "Cost Per Lead", value: "-55%" },
      { metric: "Conversion Rate", value: "4.8%" },
    ],
    techStack: ["Next.js", "Framer Motion", "Google Ads", "SEMrush"],
  },
  {
    slug: "verde-sustainability",
    title: "Verde Sustainability Co.",
    industry: "Clean Energy",
    services: ["Website Design & Development", "AI Marketing & Automation"],
    thumbnail: "/placeholder-case-4.jpg",
    overview:
      "Verde needed a website that communicated their mission clearly and an automated system to nurture leads from awareness to consultation.",
    challenge:
      "Complex product offerings were confusing visitors. The sales cycle was long and manual. Marketing team was stretched thin handling repetitive tasks.",
    solution:
      "Built an interactive website with clear product comparisons and ROI calculators. Implemented AI-driven lead scoring and automated nurture sequences that adapted based on user behavior and engagement signals.",
    results: [
      { metric: "Lead Quality Score", value: "+85%" },
      { metric: "Sales Cycle", value: "-30%" },
      { metric: "Marketing Hours Saved", value: "25hrs/week" },
      { metric: "Website Conversions", value: "+160%" },
    ],
    techStack: ["Next.js", "HubSpot", "Custom AI Models", "Vercel"],
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness Studios",
    industry: "Fitness & Wellness",
    services: ["Website Design & Development", "Digital Marketing", "SEO Solutions"],
    thumbnail: "/placeholder-case-5.jpg",
    overview:
      "Pulse Fitness was opening new locations and needed a scalable digital presence that drove membership sign-ups across multiple cities.",
    challenge:
      "Each location had inconsistent branding online. Local SEO was nonexistent. Paid campaigns were duplicated without local optimization.",
    solution:
      "Created a multi-location website with dynamic city pages optimized for local search. Built location-specific ad campaigns on Google and Meta. Implemented a unified tracking system to measure performance per location.",
    results: [
      { metric: "Local Search Visibility", value: "+400%" },
      { metric: "Sign-ups Per Location", value: "+175%" },
      { metric: "Cost Per Sign-up", value: "-38%" },
      { metric: "Google Maps Rankings", value: "Top 3" },
    ],
    techStack: ["Next.js", "Tailwind CSS", "Google Ads", "Google Business"],
  },
  {
    slug: "cipher-saas",
    title: "Cipher Security Platform",
    industry: "SaaS / Cybersecurity",
    services: ["Website Design & Development", "SEO Solutions", "AI Marketing & Automation"],
    thumbnail: "/placeholder-case-6.jpg",
    overview:
      "Cipher needed a high-converting marketing site for their B2B security platform, plus a content-driven SEO strategy to compete with well-funded competitors.",
    challenge:
      "Operating in a crowded SaaS market with competitors outspending them 10x on ads. Needed to find efficient channels for qualified demo requests.",
    solution:
      "Designed a conversion-focused SaaS landing experience with interactive demos. Built a technical blog engine optimized for developer-focused keywords. Used AI to scale content production and personalize outreach.",
    results: [
      { metric: "Demo Requests", value: "+310%" },
      { metric: "Organic Traffic", value: "+520%" },
      { metric: "Content Output", value: "4x faster" },
      { metric: "Pipeline Value", value: "+$2.4M" },
    ],
    techStack: ["Next.js", "MDX", "Vercel", "Custom AI Tools"],
  },
];

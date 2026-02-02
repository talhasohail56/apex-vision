export interface Service {
  slug: string;
  title: string;
  shortDescription: string;
  bullets: string[];
  icon: string;
  fullDescription: string;
  includes: string[];
  deliverables: string[];
  timeline: string;
  successMetrics: string[];
}

export const services: Service[] = [
  {
    slug: "website-design-development",
    title: "Website Design & Development",
    shortDescription:
      "Custom websites built for speed, conversion, and brand authority. No templates. No compromises.",
    bullets: [
      "Custom UI/UX design tailored to your brand",
      "High-performance Next.js & React builds",
      "Mobile-first, conversion-optimized layouts",
    ],
    icon: "Monitor",
    fullDescription:
      "We design and build custom websites that do more than look good — they convert visitors into customers. Every project starts with strategy: understanding your audience, mapping user journeys, and defining measurable goals. Then we craft pixel-perfect designs and implement them with modern frameworks that load fast and rank well.",
    includes: [
      "Brand discovery & competitive analysis",
      "Wireframing and UI/UX design",
      "Responsive frontend development",
      "CMS integration (if needed)",
      "Performance optimization",
      "Launch support & QA testing",
    ],
    deliverables: [
      "Figma design files",
      "Fully coded, responsive website",
      "SEO-ready page structure",
      "Analytics integration",
      "Documentation & training",
    ],
    timeline: "4–8 weeks depending on scope",
    successMetrics: [
      "Page load under 2 seconds",
      "Mobile score 90+ on Lighthouse",
      "20–40% improvement in bounce rate",
      "Clear conversion path from landing to CTA",
    ],
  },
  {
    slug: "seo-solutions",
    title: "SEO Solutions",
    shortDescription:
      "Rank higher, get found, and drive organic traffic that compounds over time.",
    bullets: [
      "Technical SEO audits and fixes",
      "Content strategy and optimization",
      "Local and national ranking campaigns",
    ],
    icon: "Search",
    fullDescription:
      "SEO is the highest-ROI channel for most businesses — when done right. We run a structured process: audit your current state, fix technical issues, build a content roadmap, and execute month over month. No black-hat tricks. Just disciplined, data-driven work that compounds.",
    includes: [
      "Full technical SEO audit",
      "Keyword research & strategy",
      "On-page optimization",
      "Content creation & optimization",
      "Link building outreach",
      "Monthly reporting & analysis",
    ],
    deliverables: [
      "SEO audit report with priorities",
      "Keyword strategy document",
      "Monthly ranking & traffic reports",
      "Optimized content pieces",
      "Technical fix implementation",
    ],
    timeline: "Ongoing — results typically visible in 3–6 months",
    successMetrics: [
      "Top 10 rankings for target keywords",
      "30–100% increase in organic traffic",
      "Improved domain authority",
      "Higher conversion rate from organic visitors",
    ],
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    shortDescription:
      "PPC, social media, and paid campaigns that drive real revenue — not vanity metrics.",
    bullets: [
      "Google Ads & Meta Ads management",
      "Social media strategy and content",
      "Conversion tracking and attribution",
    ],
    icon: "TrendingUp",
    fullDescription:
      "We manage paid media and social campaigns with one goal: profitable customer acquisition. Every dollar is tracked, every campaign is tested, and every report tells you exactly what moved the needle. We handle Google Ads, Meta, LinkedIn, and more — always optimizing for your cost per acquisition.",
    includes: [
      "Campaign strategy & planning",
      "Ad creative and copywriting",
      "Audience research & targeting",
      "A/B testing and optimization",
      "Conversion tracking setup",
      "Weekly performance reporting",
    ],
    deliverables: [
      "Campaign strategy document",
      "Ad creatives and copy variations",
      "Landing page recommendations",
      "Weekly and monthly performance reports",
      "ROI analysis and scaling plans",
    ],
    timeline: "Ongoing — optimization starts within 2 weeks",
    successMetrics: [
      "Lower cost per acquisition",
      "Higher ROAS (Return on Ad Spend)",
      "Increased qualified lead volume",
      "Better click-through and conversion rates",
    ],
  },
  {
    slug: "ai-marketing",
    title: "AI Marketing & Automation",
    shortDescription:
      "Leverage AI to automate workflows, personalize at scale, and outpace competitors.",
    bullets: [
      "AI-powered content and ad generation",
      "Marketing automation workflows",
      "Predictive analytics and optimization",
    ],
    icon: "Sparkles",
    fullDescription:
      "AI isn't a buzzword for us — it's a set of tools we deploy strategically. From automating repetitive marketing tasks to generating high-performing ad copy to building predictive models that tell you where to spend next, we help you work smarter and move faster than the competition.",
    includes: [
      "AI marketing strategy assessment",
      "Workflow automation setup",
      "AI content generation pipelines",
      "Chatbot and conversational AI",
      "Predictive audience modeling",
      "Integration with existing tools",
    ],
    deliverables: [
      "AI strategy roadmap",
      "Automated workflow implementations",
      "Custom AI content pipelines",
      "Performance dashboards",
      "Training documentation for your team",
    ],
    timeline: "2–6 weeks for initial setup, ongoing optimization",
    successMetrics: [
      "50%+ reduction in manual marketing tasks",
      "Faster content production cycles",
      "Improved personalization and engagement",
      "Data-driven budget allocation",
    ],
  },
];

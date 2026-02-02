export interface PricingTier {
  name: string;
  description: string;
  price: string;
  period: string;
  features: string[];
  highlighted: boolean;
  cta: string;
}

export interface PricingMode {
  label: string;
  tiers: PricingTier[];
}

export const pricingModes: PricingMode[] = [
  {
    label: "Monthly Retainers",
    tiers: [
      {
        name: "Growth",
        description: "For businesses getting started with digital marketing.",
        price: "$2,500",
        period: "/month",
        features: [
          "SEO management (up to 20 keywords)",
          "Monthly performance reports",
          "Basic content optimization",
          "Google Business Profile management",
          "Email support",
        ],
        highlighted: false,
        cta: "Get Started",
      },
      {
        name: "Scale",
        description: "For businesses ready to accelerate growth across channels.",
        price: "$5,000",
        period: "/month",
        features: [
          "Everything in Growth",
          "PPC campaign management",
          "Social media management",
          "AI-powered content creation",
          "Bi-weekly strategy calls",
          "Conversion rate optimization",
        ],
        highlighted: true,
        cta: "Book a Call",
      },
      {
        name: "Enterprise",
        description: "Full-service marketing for high-growth companies.",
        price: "Custom",
        period: "",
        features: [
          "Everything in Scale",
          "Dedicated account manager",
          "Custom AI automation workflows",
          "Multi-channel attribution",
          "Weekly strategy sessions",
          "Priority support & SLA",
        ],
        highlighted: false,
        cta: "Contact Us",
      },
    ],
  },
  {
    label: "One-Time Projects",
    tiers: [
      {
        name: "Starter Site",
        description: "A clean, fast website to establish your digital presence.",
        price: "$5,000",
        period: "",
        features: [
          "Up to 5 custom pages",
          "Mobile-responsive design",
          "Basic SEO setup",
          "Contact form integration",
          "1 round of revisions",
        ],
        highlighted: false,
        cta: "Get Started",
      },
      {
        name: "Growth Site",
        description: "A conversion-optimized website built to perform.",
        price: "$12,000",
        period: "",
        features: [
          "Up to 12 custom pages",
          "Advanced UI/UX design",
          "Full SEO optimization",
          "CMS integration",
          "Analytics & tracking setup",
          "3 rounds of revisions",
        ],
        highlighted: true,
        cta: "Book a Call",
      },
      {
        name: "Full Platform",
        description: "End-to-end digital platform with advanced functionality.",
        price: "$25,000+",
        period: "",
        features: [
          "Unlimited pages",
          "Custom functionality & integrations",
          "E-commerce or SaaS features",
          "AI-powered components",
          "Full SEO & performance audit",
          "Ongoing support included",
        ],
        highlighted: false,
        cta: "Contact Us",
      },
    ],
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const faqItems: FAQItem[] = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Most websites take 4–8 weeks from kickoff to launch. This includes discovery, design, development, and testing. Complex projects with custom functionality may take longer. We'll give you a clear timeline during our strategy call.",
  },
  {
    question: "How long before we see SEO results?",
    answer:
      "SEO is a compounding investment. You'll typically see measurable improvements in 3–6 months, with significant results building over 6–12 months. We focus on quick wins early while building long-term organic authority.",
  },
  {
    question: "What reporting do we get?",
    answer:
      "Every client receives monthly performance reports covering traffic, rankings, conversions, and ROI. Retainer clients get bi-weekly or weekly reports depending on the plan. All data is transparent — no vanity metrics, only numbers that matter to your business.",
  },
  {
    question: "How does AI marketing actually work?",
    answer:
      "We use AI tools strategically across your marketing stack — from generating ad copy and content at scale, to building predictive models that optimize your budget allocation, to automating repetitive workflows like email sequences and lead scoring. It's not about replacing your team, it's about making them faster.",
  },
  {
    question: "How many revisions are included?",
    answer:
      "Project-based work includes revision rounds specified in your proposal (typically 2–3). Retainer clients get ongoing iterations as part of their monthly engagement. We value getting things right, so we build in structured feedback loops at every stage.",
  },
  {
    question: "What kind of support do we get after launch?",
    answer:
      "All projects include 30 days of post-launch support for bug fixes and minor adjustments. For ongoing support, maintenance, and growth, we recommend a retainer plan. We also offer standalone support packages if you just need occasional help.",
  },
];

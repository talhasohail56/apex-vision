"use client";

import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import SectionReveal from "./ui/SectionReveal";
import CaseStudyCard from "./CaseStudyCard";
import Button from "./ui/Button";
import { caseStudies } from "@/lib/data/case-studies";
import GradientOrb from "./graphics/GradientOrb";

export default function CaseStudies() {
  const featured = caseStudies.slice(0, 3);

  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle orbs — consistent with other dark sections */}
      <GradientOrb className="-top-32 -right-32 opacity-15" color="violet" size="lg" />
      <GradientOrb className="-bottom-32 -left-32 opacity-10" color="cyan" size="md" />

      <Container className="relative z-10">
        <SectionHeading
          label="Work"
          title="Results that speak for themselves."
          description="Real projects, real metrics. Here's a sample of what we've delivered."
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((study, i) => (
            <SectionReveal key={study.slug} delay={i * 0.08}>
              <CaseStudyCard study={study} />
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.3}>
          <div className="mt-12 text-center">
            <Button href="/work" variant="secondary">
              View All Work
            </Button>
          </div>
        </SectionReveal>
      </Container>
    </section>
  );
}

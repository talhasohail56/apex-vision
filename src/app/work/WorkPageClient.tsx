"use client";

import Container from "@/components/ui/Container";
import SectionReveal from "@/components/ui/SectionReveal";
import CaseStudyCard from "@/components/CaseStudyCard";
import AuroraBackground from "@/components/graphics/AuroraBackground";
import GridOverlay from "@/components/graphics/GridOverlay";
import FinalCTA from "@/components/FinalCTA";
import { caseStudies } from "@/lib/data/case-studies";

export default function WorkPageClient() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
        <AuroraBackground />
        <GridOverlay />
        <Container className="relative z-10">
          <SectionReveal>
            <span className="mb-4 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
              Our Work
            </span>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Real projects.{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
                Real results.
              </span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="mt-4 max-w-xl text-base text-zinc-400 md:mt-5 md:text-lg">
              Every project is built with strategy first. Here are the outcomes
              we&apos;ve delivered for our clients.
            </p>
          </SectionReveal>
        </Container>
      </section>

      {/* Case studies grid */}
      <section className="py-16 md:py-28">
        <Container>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((study, i) => (
              <SectionReveal key={study.slug} delay={i * 0.06}>
                <CaseStudyCard study={study} />
              </SectionReveal>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}

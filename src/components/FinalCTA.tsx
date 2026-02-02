"use client";

import Container from "./ui/Container";
import Button from "./ui/Button";
import SectionReveal from "./ui/SectionReveal";
import GradientOrb from "./graphics/GradientOrb";

/**
 * FinalCTA — uses subtle gradient orbs instead of AuroraBackground
 * so the transition from the preceding section is seamless on bg-zinc-950.
 * Gradient text has shimmer animation.
 */
export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* Subtle orbs — consistent with the rest of the dark theme */}
      <GradientOrb className="-top-20 left-1/4 opacity-20" color="blue" size="lg" />
      <GradientOrb className="-bottom-20 right-1/4 opacity-15" color="violet" size="md" />

      <Container className="relative z-10">
        <div className="mx-auto max-w-2xl text-center">
          <SectionReveal>
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
              Ready to build something that{" "}
              <span className="animate-shimmer bg-gradient-to-r from-indigo-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                actually performs
              </span>
              ?
            </h2>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <p className="mt-5 text-base text-zinc-400 md:text-lg">
              Let&apos;s talk about your goals, audit your current setup, and map
              out a plan that gets results. No pitch decks. Just strategy.
            </p>
          </SectionReveal>

          <SectionReveal delay={0.2}>
            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button href="/contact" size="lg">
                Book a Free Strategy Call
              </Button>
              <Button href="/work" variant="secondary" size="lg">
                View Our Work
              </Button>
            </div>
          </SectionReveal>
        </div>
      </Container>
    </section>
  );
}

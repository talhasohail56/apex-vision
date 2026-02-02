"use client";

import Container from "./ui/Container";
import SectionReveal from "./ui/SectionReveal";

const logos = [
  "TechCorp",
  "Meridian",
  "Atlas Group",
  "NovaFin",
  "Verde Co.",
  "Cipher",
  "Quantum",
  "Zenith",
];

export default function SocialProof() {
  return (
    <section className="border-y border-zinc-800/40 py-10 md:py-12">
      <Container>
        <SectionReveal>
          <p className="mb-6 text-center text-xs font-medium tracking-wide text-zinc-500 uppercase md:mb-8 md:text-sm">
            Trusted by growth-focused teams
          </p>
        </SectionReveal>
      </Container>

      {/* Infinite marquee */}
      <div className="relative overflow-hidden">
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent md:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent md:w-24" />

        <div className="animate-marquee flex w-max gap-8 md:gap-14">
          {/* Duplicate the logos for seamless loop */}
          {[...logos, ...logos].map((logo, i) => (
            <div
              key={`${logo}-${i}`}
              className="flex-shrink-0 text-base font-bold tracking-tight text-zinc-700 transition-colors hover:text-zinc-400 md:text-lg lg:text-xl"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import {
  Monitor,
  Search,
  TrendingUp,
  Sparkles,
  Check,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import Container from "@/components/ui/Container";
import SectionReveal from "@/components/ui/SectionReveal";
import Button from "@/components/ui/Button";
import AuroraBackground from "@/components/graphics/AuroraBackground";
import GridOverlay from "@/components/graphics/GridOverlay";
import FinalCTA from "@/components/FinalCTA";
import { services } from "@/lib/data/services";

const iconMap: Record<string, LucideIcon> = {
  Monitor,
  Search,
  TrendingUp,
  Sparkles,
};

export default function ServicesPageClient() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
        <AuroraBackground />
        <GridOverlay />
        <Container className="relative z-10">
          <SectionReveal>
            <span className="mb-4 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
              Our Services
            </span>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              Everything you need to{" "}
              <span className="animate-shimmer bg-gradient-to-r from-indigo-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                grow online.
              </span>
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="mt-4 max-w-xl text-base text-zinc-400 md:mt-5 md:text-lg">
              Strategy, design, development, and marketing — all under one roof.
              No handoffs. No fragmented workflows. Just results.
            </p>
          </SectionReveal>
        </Container>
      </section>

      {/* Service blocks */}
      {services.map((service, idx) => {
        const Icon = iconMap[service.icon] || Monitor;
        const isEven = idx % 2 === 0;

        return (
          <section
            key={service.slug}
            id={service.slug}
            className={`py-16 md:py-28 ${isEven ? "" : "bg-white/[0.02]"}`}
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
                {/* Left: info */}
                <div>
                  <SectionReveal>
                    <div className="mb-5 inline-flex rounded-xl bg-indigo-500/10 p-3">
                      <Icon size={28} className="text-indigo-400" />
                    </div>
                  </SectionReveal>

                  <SectionReveal delay={0.05}>
                    <h2 className="text-2xl font-bold text-white sm:text-3xl md:text-4xl">
                      {service.title}
                    </h2>
                  </SectionReveal>

                  <SectionReveal delay={0.1}>
                    <p className="mt-4 text-sm leading-relaxed text-zinc-400 md:text-base">
                      {service.fullDescription}
                    </p>
                  </SectionReveal>

                  <SectionReveal delay={0.15}>
                    <div className="mt-5 flex items-start gap-2 text-sm text-zinc-500 md:mt-6">
                      <ArrowRight size={14} className="mt-0.5 flex-shrink-0 text-indigo-400" />
                      <span>
                        <strong className="text-zinc-300">Timeline:</strong>{" "}
                        {service.timeline}
                      </span>
                    </div>
                  </SectionReveal>

                  <SectionReveal delay={0.2}>
                    <div className="mt-6 md:mt-8">
                      <Button href="/contact">Get Started</Button>
                    </div>
                  </SectionReveal>
                </div>

                {/* Right: includes, deliverables, metrics */}
                <div className="space-y-6 md:space-y-8">
                  <SectionReveal delay={0.1}>
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 md:p-6">
                      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
                        What&apos;s included
                      </h3>
                      <ul className="space-y-2.5">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <Check
                              size={15}
                              className="mt-0.5 flex-shrink-0 text-indigo-400"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SectionReveal>

                  <SectionReveal delay={0.15}>
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 md:p-6">
                      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
                        Deliverables
                      </h3>
                      <ul className="space-y-2.5">
                        {service.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <Check
                              size={15}
                              className="mt-0.5 flex-shrink-0 text-emerald-400"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SectionReveal>

                  <SectionReveal delay={0.2}>
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 md:p-6">
                      <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-zinc-400">
                        What success looks like
                      </h3>
                      <ul className="space-y-2.5">
                        {service.successMetrics.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <TrendingUp
                              size={15}
                              className="mt-0.5 flex-shrink-0 text-violet-400"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SectionReveal>
                </div>
              </div>
            </Container>
          </section>
        );
      })}

      <FinalCTA />
    </>
  );
}

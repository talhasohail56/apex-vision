"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import Container from "@/components/ui/Container";
import SectionReveal from "@/components/ui/SectionReveal";
import Button from "@/components/ui/Button";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import GradientBorder from "@/components/ui/GradientBorder";
import AuroraBackground from "@/components/graphics/AuroraBackground";
import type { CaseStudy } from "@/lib/data/case-studies";

export default function CaseStudyDetail({ study }: { study: CaseStudy }) {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-12 md:pt-40 md:pb-24">
        <AuroraBackground />
        <Container className="relative z-10">
          <SectionReveal>
            <Link
              href="/work"
              className="mb-5 inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white md:mb-6"
            >
              <ArrowLeft size={14} />
              Back to Work
            </Link>
          </SectionReveal>

          <SectionReveal delay={0.05}>
            <div className="mb-3 flex flex-wrap gap-2">
              <span className="rounded-full bg-zinc-800 px-3 py-1 text-xs font-medium text-zinc-300">
                {study.industry}
              </span>
              {study.services.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400"
                >
                  {s}
                </span>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={0.1}>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
              {study.title}
            </h1>
          </SectionReveal>

          <SectionReveal delay={0.15}>
            <p className="mt-4 max-w-xl text-base text-zinc-400 md:mt-5 md:text-lg">
              {study.overview}
            </p>
          </SectionReveal>

          {/* Results strip with animated counters */}
          <SectionReveal delay={0.2}>
            <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-4">
              {study.results.map((r) => (
                <GradientBorder key={r.metric} active>
                  <div className="p-3 text-center md:p-4">
                    <AnimatedCounter
                      value={r.value}
                      className="text-xl font-bold text-white sm:text-2xl md:text-3xl"
                      duration={1.8}
                    />
                    <p className="mt-1 text-[10px] text-zinc-500 sm:text-xs">{r.metric}</p>
                  </div>
                </GradientBorder>
              ))}
            </div>
          </SectionReveal>
        </Container>
      </section>

      {/* Content sections */}
      <section className="py-12 md:py-24">
        <Container>
          <div className="mx-auto max-w-3xl space-y-12 md:space-y-16">
            {/* Challenge */}
            <SectionReveal>
              <div>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-400 md:mb-4">
                  The Challenge
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 md:text-base">
                  {study.challenge}
                </p>
              </div>
            </SectionReveal>

            {/* Solution */}
            <SectionReveal>
              <div>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-400 md:mb-4">
                  Our Solution
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 md:text-base">
                  {study.solution}
                </p>
              </div>
            </SectionReveal>

            {/* Tech stack */}
            <SectionReveal>
              <div>
                <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-400 md:mb-4">
                  Tech Stack
                </h2>
                <div className="flex flex-wrap gap-2">
                  {study.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-800 bg-zinc-900/50 px-3 py-1.5 text-xs text-zinc-300 sm:px-4 sm:py-2 sm:text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </SectionReveal>

            {/* CTA */}
            <SectionReveal>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 text-center md:p-8">
                <h3 className="text-lg font-bold text-white md:text-xl">
                  Want results like these?
                </h3>
                <p className="mt-2 text-sm text-zinc-500">
                  Let&apos;s discuss your project and build a strategy that
                  delivers.
                </p>
                <div className="mt-5 md:mt-6">
                  <Button href="/contact">Book a Strategy Call</Button>
                </div>
              </div>
            </SectionReveal>
          </div>
        </Container>
      </section>
    </>
  );
}

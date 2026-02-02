"use client";

import { motion } from "framer-motion";
import { Target, Eye, Zap, Shield } from "lucide-react";
import Container from "@/components/ui/Container";
import SectionReveal from "@/components/ui/SectionReveal";
import SectionHeading from "@/components/ui/SectionHeading";
import GradientBorder from "@/components/ui/GradientBorder";
import AuroraBackground from "@/components/graphics/AuroraBackground";
import GridOverlay from "@/components/graphics/GridOverlay";
import FinalCTA from "@/components/FinalCTA";

const values = [
  {
    icon: Target,
    title: "Craftsmanship",
    description:
      "Every pixel, every line of code, every campaign — built with intention. We don't cut corners.",
    color: "text-indigo-400",
    glow: "from-indigo-500/20",
  },
  {
    icon: Eye,
    title: "Clarity",
    description:
      "No jargon, no vanity metrics. You'll always know what we're doing, why, and how it's performing.",
    color: "text-violet-400",
    glow: "from-violet-500/20",
  },
  {
    icon: Shield,
    title: "Accountability",
    description:
      "We own our results. If something isn't working, we say so and fix it. Transparency isn't optional.",
    color: "text-cyan-400",
    glow: "from-cyan-500/20",
  },
  {
    icon: Zap,
    title: "Speed with Quality",
    description:
      "We move fast without sacrificing craft. Structured processes let us ship quality work on tight timelines.",
    color: "text-emerald-400",
    glow: "from-emerald-500/20",
  },
];

const team = [
  {
    name: "Talha Sohail",
    role: "Founder & Creative Director",
    bio: "10+ years in digital strategy and design. Obsessed with building things that look beautiful and perform better.",
    initials: "TS",
  },
  {
    name: "Ayesha Khan",
    role: "Head of SEO & Content",
    bio: "SEO strategist with a track record of 500+ keyword rankings. Data-driven, detail-oriented, results-focused.",
    initials: "AK",
  },
  {
    name: "Omar Faruq",
    role: "Lead Developer",
    bio: "Full-stack engineer specializing in Next.js and React. Builds fast, accessible websites that scale.",
    initials: "OF",
  },
];

export default function AboutPageClient() {
  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden pt-28 pb-16 md:pt-40 md:pb-28">
        <AuroraBackground />
        <GridOverlay />
        <Container className="relative z-10">
          <SectionReveal>
            <span className="mb-4 inline-block rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5 text-xs font-medium text-indigo-300">
              About Us
            </span>
          </SectionReveal>
          <SectionReveal delay={0.05}>
            <h1 className="max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl">
              We build{" "}
              <span className="animate-shimmer bg-gradient-to-r from-indigo-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                growth systems
              </span>
              , not just websites.
            </h1>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="mt-4 max-w-xl text-base text-zinc-400 md:mt-5 md:text-lg">
              Apex Vision is a design and marketing studio built for businesses
              that want clarity, craft, and measurable results.
            </p>
          </SectionReveal>
        </Container>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <SectionReveal>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                Our Mission
              </h2>
            </SectionReveal>
            <SectionReveal delay={0.05}>
              <p className="mt-4 text-xl font-medium leading-relaxed text-zinc-300 sm:text-2xl md:text-3xl">
                Build clean, measurable growth systems that help businesses
                attract customers, rank higher, and scale with confidence.
              </p>
            </SectionReveal>
            <SectionReveal delay={0.1}>
              <p className="mt-5 text-sm leading-relaxed text-zinc-500 md:mt-6 md:text-base">
                We started Apex Vision because we were tired of seeing businesses
                waste money on agencies that deliver flashy decks but no real
                outcomes. Every decision we make is guided by one question:{" "}
                <em className="text-zinc-300">does this move the needle?</em>
              </p>
            </SectionReveal>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="bg-white/[0.02] py-16 md:py-28">
        <Container>
          <SectionHeading
            label="Values"
            title="What we stand for."
            description="These aren't wall decorations. They're how we make decisions every day."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
            {values.map((value, i) => (
              <SectionReveal key={value.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <GradientBorder>
                    <div className="group relative p-5 md:p-6">
                      {/* Glow on hover */}
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute top-2 left-4 h-20 w-20 rounded-full bg-gradient-to-b ${value.glow} to-transparent opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                      />
                      <div className="relative">
                        <div className="mb-4 inline-flex rounded-xl bg-indigo-500/10 p-3 transition-transform duration-300 group-hover:scale-110">
                          <value.icon size={22} className={value.color} />
                        </div>
                        <h3 className="mb-2 text-base font-semibold text-white">
                          {value.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-zinc-500">
                          {value.description}
                        </p>
                      </div>
                    </div>
                  </GradientBorder>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Team */}
      <section className="py-16 md:py-28">
        <Container>
          <SectionHeading
            label="Team"
            title="The people behind the work."
            description="Small team, big output. Everyone here is a specialist."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
            {team.map((member, i) => (
              <SectionReveal key={member.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.2 }}
                >
                  <GradientBorder>
                    <div className="p-6 text-center md:p-8">
                      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-lg font-bold text-white">
                        {member.initials}
                      </div>
                      <h3 className="text-lg font-semibold text-white">
                        {member.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-indigo-400">
                        {member.role}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-500">
                        {member.bio}
                      </p>
                    </div>
                  </GradientBorder>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </Container>
      </section>

      <FinalCTA />
    </>
  );
}

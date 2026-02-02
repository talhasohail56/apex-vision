"use client";

import { motion } from "framer-motion";
import { Compass, Hammer, Rocket, TrendingUp, type LucideIcon } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import SectionReveal from "./ui/SectionReveal";

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
  glowColor: string;
}

const steps: Step[] = [
  {
    icon: Compass,
    title: "Discover",
    description:
      "We audit your current presence, study your market, and define clear goals with measurable KPIs.",
    color: "text-indigo-400",
    glowColor: "from-indigo-500/20 to-indigo-500/0",
  },
  {
    icon: Hammer,
    title: "Build",
    description:
      "Design and develop your website and marketing systems with craftsmanship and speed.",
    color: "text-violet-400",
    glowColor: "from-violet-500/20 to-violet-500/0",
  },
  {
    icon: Rocket,
    title: "Launch",
    description:
      "Go live with confidence. We handle QA, performance testing, and launch day coordination.",
    color: "text-cyan-400",
    glowColor: "from-cyan-500/20 to-cyan-500/0",
  },
  {
    icon: TrendingUp,
    title: "Scale",
    description:
      "Optimize continuously. SEO compounds, ads improve, and AI automation keeps you ahead.",
    color: "text-emerald-400",
    glowColor: "from-emerald-500/20 to-emerald-500/0",
  },
];

/**
 * HowWeWork — dark-themed process section with animated step cards
 * and a horizontal connecting gradient line (desktop).
 * Cards have hover glow + icon scale matching the premium style.
 */
export default function HowWeWork() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <Container>
        <SectionHeading
          label="Process"
          title="How we work."
          description="A structured process that turns ambiguity into outcomes. Four phases, zero guesswork."
        />

        <div className="relative">
          {/* Horizontal connecting line — desktop only */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[44px] right-[calc(12.5%+20px)] left-[calc(12.5%+20px)] hidden h-px md:block"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-full w-full origin-left bg-gradient-to-r from-indigo-500/40 via-violet-500/40 to-emerald-500/40"
            />
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 md:gap-4 lg:gap-6">
            {steps.map((step, i) => (
              <SectionReveal key={step.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.25 }}
                  className="group relative flex flex-col items-center rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6 text-center transition-all duration-300 hover:border-zinc-700 hover:bg-zinc-900/60 sm:p-5 md:border-transparent md:bg-transparent md:hover:border-zinc-800/50 md:hover:bg-zinc-900/30"
                >
                  {/* Glow behind icon */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-2 h-24 w-24 rounded-full bg-gradient-to-b ${step.glowColor} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`}
                  />

                  {/* Step number + icon */}
                  <div className="relative mb-5">
                    <div className="flex h-[72px] w-[72px] items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900/80 transition-all duration-300 group-hover:border-zinc-700 group-hover:bg-zinc-900">
                      <step.icon size={28} className={`${step.color} transition-transform duration-300 group-hover:scale-110`} />
                    </div>
                    <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-zinc-800 text-[10px] font-bold text-zinc-400 ring-2 ring-zinc-950 transition-colors group-hover:bg-indigo-500/20 group-hover:text-indigo-300">
                      {i + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mb-2 text-base font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="max-w-[260px] text-sm leading-relaxed text-zinc-500">
                    {step.description}
                  </p>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

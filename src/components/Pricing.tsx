"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check } from "lucide-react";
import clsx from "clsx";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import SectionReveal from "./ui/SectionReveal";
import Button from "./ui/Button";
import { pricingModes } from "@/lib/data/pricing";

export default function Pricing() {
  const [activeMode, setActiveMode] = useState(0);
  const currentTiers = pricingModes[activeMode].tiers;

  return (
    <section className="relative bg-zinc-950 py-24 md:py-32">
      <Container>
        <SectionHeading
          label="Pricing"
          title="Transparent pricing. No surprises."
          description="Choose the model that fits your business. Scale up anytime."
        />

        {/* Toggle */}
        <SectionReveal>
          <div className="mb-12 flex justify-center">
            <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-900/50 p-1">
              {pricingModes.map((mode, i) => (
                <button
                  key={mode.label}
                  onClick={() => setActiveMode(i)}
                  className={clsx(
                    "relative rounded-lg px-5 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                    activeMode === i
                      ? "text-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  )}
                >
                  {activeMode === i && (
                    <motion.div
                      layoutId="pricing-toggle"
                      className="absolute inset-0 rounded-lg bg-zinc-800"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{mode.label}</span>
                </button>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* Cards */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeMode}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid gap-6 md:grid-cols-3"
          >
            {currentTiers.map((tier, i) => (
              <SectionReveal key={tier.name} delay={i * 0.07}>
                <div
                  className={clsx(
                    "relative flex h-full flex-col rounded-2xl border p-6 md:p-8",
                    tier.highlighted
                      ? "border-indigo-500/50 bg-zinc-900/80 shadow-lg shadow-indigo-500/10"
                      : "border-zinc-800 bg-zinc-900/50"
                  )}
                >
                  {/* Glowing border for highlighted */}
                  {tier.highlighted && (
                    <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-b from-indigo-500/20 via-transparent to-violet-500/20 opacity-50" />
                  )}

                  <div className="relative">
                    {tier.highlighted && (
                      <span className="mb-4 inline-block rounded-full bg-indigo-500/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-indigo-400">
                        Most Popular
                      </span>
                    )}

                    <h3 className="text-xl font-semibold text-white">
                      {tier.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-500">
                      {tier.description}
                    </p>

                    <div className="mt-5 mb-6">
                      <span className="text-4xl font-bold text-white">
                        {tier.price}
                      </span>
                      {tier.period && (
                        <span className="text-sm text-zinc-500">
                          {tier.period}
                        </span>
                      )}
                    </div>

                    <ul className="mb-8 space-y-3">
                      {tier.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2.5 text-sm text-zinc-400"
                        >
                          <Check
                            size={16}
                            className="mt-0.5 flex-shrink-0 text-indigo-400"
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto">
                      <Button
                        href="/contact"
                        variant={tier.highlighted ? "primary" : "secondary"}
                        className="w-full"
                      >
                        {tier.cta}
                      </Button>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </Container>
    </section>
  );
}

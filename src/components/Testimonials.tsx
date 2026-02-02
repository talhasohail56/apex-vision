"use client";

import { Quote } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import SectionReveal from "./ui/SectionReveal";
import { testimonials } from "@/lib/data/testimonials";

export default function Testimonials() {
  return (
    <section className="bg-zinc-950 py-24 md:py-32">
      <Container>
        <SectionHeading
          label="Testimonials"
          title="What our clients say."
          description="We let the results and relationships speak."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <SectionReveal key={t.name} delay={i * 0.08}>
              <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-8">
                <Quote
                  size={24}
                  className="mb-4 text-indigo-500/30"
                />
                <p className="mb-6 text-sm leading-relaxed text-zinc-400">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  {/* Avatar placeholder */}
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 text-sm font-bold text-white">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-zinc-500">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

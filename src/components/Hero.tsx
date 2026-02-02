"use client";

import { motion } from "framer-motion";
import Button from "./ui/Button";
import Container from "./ui/Container";
import AuroraBackground from "./graphics/AuroraBackground";
import GridOverlay from "./graphics/GridOverlay";

/**
 * HeroDashboard — floating "SaaS dashboard" mock built from divs.
 * Animated with slow parallax drift, 3D tilt on hover.
 * GPU-friendly: uses only transform and opacity.
 * Visible on ALL screen sizes — scaled down on mobile.
 */
function HeroDashboard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        whileHover={{ rotateY: 3, rotateX: -2 }}
        transition={{ duration: 0.3 }}
        className="relative"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* Main card — Growth Overview */}
        <div
          className="rounded-2xl border border-zinc-700/50 bg-zinc-900/80 p-4 shadow-2xl shadow-indigo-500/10 backdrop-blur-sm sm:p-5 md:p-6"
          style={{ animation: "float-slow 6s ease-in-out infinite" }}
        >
          <div className="mb-3 flex items-center justify-between sm:mb-4">
            <h3 className="text-xs font-semibold text-white sm:text-sm">
              Growth Overview
            </h3>
            <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[9px] font-medium text-emerald-400 sm:px-2.5 sm:py-1 sm:text-[10px]">
              +24% this month
            </span>
          </div>

          {/* Mini chart bars */}
          <div className="flex items-end gap-1 md:gap-1.5">
            {[35, 52, 44, 68, 75, 62, 85, 92, 78, 96, 88, 100].map(
              (h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h * 0.6}px` }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                  className="w-full rounded-sm bg-gradient-to-t from-indigo-500 to-violet-400"
                  style={{ minWidth: "6px" }}
                />
              )
            )}
          </div>

          <div className="mt-3 grid grid-cols-3 gap-1.5 sm:mt-4 sm:gap-2 md:gap-3">
            <div className="rounded-lg bg-zinc-800/50 p-2 md:p-3">
              <p className="text-[9px] text-zinc-500 sm:text-[10px]">Visitors</p>
              <p className="text-[11px] font-bold text-white sm:text-xs md:text-sm">12,847</p>
            </div>
            <div className="rounded-lg bg-zinc-800/50 p-2 md:p-3">
              <p className="text-[9px] text-zinc-500 sm:text-[10px]">Conversions</p>
              <p className="text-[11px] font-bold text-white sm:text-xs md:text-sm">1,284</p>
            </div>
            <div className="rounded-lg bg-zinc-800/50 p-2 md:p-3">
              <p className="text-[9px] text-zinc-500 sm:text-[10px]">Revenue</p>
              <p className="text-[11px] font-bold text-white sm:text-xs md:text-sm">$48.2K</p>
            </div>
          </div>
        </div>

        {/* Floating smaller cards */}
        <motion.div
          className="absolute -right-1 -bottom-3 rounded-xl border border-zinc-700/40 bg-zinc-900/90 p-2.5 shadow-xl shadow-indigo-500/5 backdrop-blur-sm sm:-right-2 sm:-bottom-4 sm:p-3 md:-right-8 md:-bottom-6 md:p-4"
          style={{ animation: "float-slower 7s ease-in-out infinite" }}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <p className="text-[9px] font-medium text-zinc-500 sm:text-[10px]">SEO Health</p>
          <p className="text-sm font-bold text-emerald-400 sm:text-base md:text-lg">92/100</p>
          <div className="mt-1 h-1 w-12 overflow-hidden rounded-full bg-zinc-800 sm:mt-1.5 sm:w-16 md:w-20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "92%" }}
              transition={{ duration: 1, delay: 0.8 }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
            />
          </div>
        </motion.div>

        <motion.div
          className="absolute -top-2 -left-1 rounded-xl border border-zinc-700/40 bg-zinc-900/90 p-2.5 shadow-xl shadow-violet-500/5 backdrop-blur-sm sm:-top-3 sm:-left-2 sm:p-3 md:-top-4 md:-left-8 md:p-4"
          style={{ animation: "float-slow 8s ease-in-out infinite" }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <p className="text-[9px] font-medium text-zinc-500 sm:text-[10px]">
            Ad Performance
          </p>
          <p className="text-sm font-bold text-violet-400 sm:text-base md:text-lg">4.2x ROAS</p>
          <p className="mt-0.5 text-[9px] text-emerald-400 sm:text-[10px]">+18% vs last week</p>
        </motion.div>

        {/* Floating pill badge */}
        <motion.div
          className="absolute -top-5 right-1 flex items-center gap-1 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-2.5 py-1 shadow-lg shadow-indigo-500/10 backdrop-blur-sm sm:-top-6 sm:right-2 sm:gap-1.5 sm:px-3 sm:py-1.5 md:-top-8 md:right-8"
          style={{ animation: "float-slower 5s ease-in-out infinite" }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
          <span className="text-[9px] font-medium text-indigo-300 sm:text-[10px]">
            AI Optimization On
          </span>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16 md:pt-32 md:pb-24">
      {/* Background effects */}
      <AuroraBackground />
      <GridOverlay />

      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(9,9,11,0.8) 100%)",
        }}
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left — copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300 md:mb-6 md:px-4">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-indigo-400" />
                Now offering free SEO audits
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-3xl font-bold leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Build a website that looks{" "}
              <span className="animate-shimmer bg-gradient-to-r from-indigo-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
                premium
              </span>{" "}
              and performs like a machine.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-lg text-base leading-relaxed text-zinc-400 md:mt-6 md:text-lg"
            >
              Apex Vision designs high-conversion websites, ranks them with SEO,
              and scales growth with digital and AI marketing. Clean execution.
              Measurable outcomes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 flex flex-col gap-3 sm:flex-row sm:gap-4 md:mt-8"
            >
              <Button href="/contact" size="lg">
                Book a Free Strategy Call
              </Button>
              <Button href="/services" variant="secondary" size="lg">
                View Services
              </Button>
            </motion.div>
          </div>

          {/* Right — dashboard mock (visible on ALL screen sizes, scaled on mobile) */}
          <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <HeroDashboard />
          </div>
        </div>
      </Container>
    </section>
  );
}

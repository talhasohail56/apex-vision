"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { CaseStudy } from "@/lib/data/case-studies";
import GradientBorder from "./ui/GradientBorder";

/**
 * CaseStudyCard — gradient border on hover, image zoom,
 * overlay with metrics.
 */
export default function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/work/${study.slug}`} className="group block">
      <motion.div
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
      >
        <GradientBorder>
          <div className="overflow-hidden">
            {/* Thumbnail placeholder */}
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900 md:h-56">
              {/* Gradient placeholder instead of image */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-violet-500/10 transition-transform duration-500 group-hover:scale-[1.03]" />

              {/* Hover overlay with metrics */}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-zinc-950/90 via-zinc-950/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex w-full gap-3 p-4">
                  {study.results.slice(0, 2).map((r) => (
                    <div key={r.metric} className="rounded-lg bg-zinc-900/80 px-3 py-2 backdrop-blur-sm">
                      <p className="text-xs text-zinc-500">{r.metric}</p>
                      <p className="text-sm font-bold text-white">{r.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Industry badge */}
              <div className="absolute top-4 left-4 rounded-full bg-zinc-900/80 px-3 py-1 text-[10px] font-medium text-zinc-300 backdrop-blur-sm">
                {study.industry}
              </div>
            </div>

            {/* Content */}
            <div className="p-5 md:p-6">
              <div className="mb-2 flex flex-wrap gap-2">
                {study.services.slice(0, 2).map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-medium text-indigo-400"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <h3 className="mb-1 text-lg font-semibold text-white group-hover:text-indigo-300 transition-colors">
                {study.title}
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-zinc-500 line-clamp-2">
                {study.overview}
              </p>

              <span className="inline-flex items-center gap-1 text-sm font-medium text-indigo-400 transition-colors group-hover:text-indigo-300">
                View case study
                <ArrowUpRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </span>
            </div>
          </div>
        </GradientBorder>
      </motion.div>
    </Link>
  );
}

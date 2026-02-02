"use client";

import { motion } from "framer-motion";
import { Monitor, Search, TrendingUp, Sparkles, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/data/services";
import GradientBorder from "./ui/GradientBorder";

const iconMap: Record<string, LucideIcon> = {
  Monitor,
  Search,
  TrendingUp,
  Sparkles,
};

/**
 * ServiceCard — gradient border on hover, icon rotation,
 * stagger entrance, and subtle gradient wash.
 */
export default function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon] || Monitor;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link href={`/services#${service.slug}`} className="group block">
        <GradientBorder>
          <div className="relative overflow-hidden p-6 transition-all duration-300 md:p-8">
            {/* Gradient wash on hover */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-indigo-500/5 via-transparent to-violet-500/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative">
              <motion.div
                whileHover={{ rotate: 5, scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="mb-5 inline-flex rounded-xl bg-indigo-500/10 p-3"
              >
                <Icon size={24} className="text-indigo-400" />
              </motion.div>

              <h3 className="mb-2 text-lg font-semibold text-white">
                {service.title}
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-zinc-400">
                {service.shortDescription}
              </p>

              <ul className="mb-5 space-y-2">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2 text-sm text-zinc-500"
                  >
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-indigo-400" />
                    {bullet}
                  </li>
                ))}
              </ul>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-400 transition-colors group-hover:text-indigo-300">
                Learn more
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </div>
        </GradientBorder>
      </Link>
    </motion.div>
  );
}

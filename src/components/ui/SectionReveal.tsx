"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

/**
 * SectionReveal — wraps children in a fade-in + translateY animation
 * triggered when the element enters the viewport.
 * Uses Framer Motion whileInView for IntersectionObserver-based triggering.
 * Stagger delay is applied per-child via the staggerIndex prop.
 */
interface SectionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
}

const directionOffsets = {
  up: { y: 16, x: 0 },
  down: { y: -16, x: 0 },
  left: { x: 20, y: 0 },
  right: { x: -20, y: 0 },
};

export default function SectionReveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: SectionRevealProps) {
  const offset = directionOffsets[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

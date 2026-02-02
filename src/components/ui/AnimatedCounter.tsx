"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

/**
 * AnimatedCounter — counts up a number when it scrolls into view.
 * Handles strings like "+340%", "4.2x", "$48.2K", "92/100".
 * Extracts the numeric part, animates it, then reassembles.
 */
interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

function parseValue(raw: string) {
  // Extract prefix (non-numeric leading chars), number, and suffix
  const match = raw.match(/^([^0-9]*?)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { prefix: "", num: 0, suffix: raw, decimals: 0 };
  const prefix = match[1];
  const num = parseFloat(match[2]);
  const suffix = match[3];
  const decimals = match[2].includes(".") ? match[2].split(".")[1].length : 0;
  return { prefix, num, suffix, decimals };
}

export default function AnimatedCounter({
  value,
  className,
  duration = 1.5,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(value);
  const { prefix, num, suffix, decimals } = parseValue(value);

  useEffect(() => {
    if (!isInView) return;

    const startTime = performance.now();
    const endTime = startTime + duration * 1000;

    function tick() {
      const now = performance.now();
      const progress = Math.min((now - startTime) / (duration * 1000), 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = num * eased;
      setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    }

    requestAnimationFrame(tick);
  }, [isInView, num, prefix, suffix, decimals, duration, value]);

  return (
    <motion.span
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4 }}
    >
      {display}
    </motion.span>
  );
}

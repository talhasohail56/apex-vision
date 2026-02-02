"use client";

import clsx from "clsx";

/**
 * GradientOrb — blurred gradient circle placed behind key elements.
 * Position with absolute + top/left/right/bottom from parent.
 */
interface GradientOrbProps {
  className?: string;
  color?: "blue" | "violet" | "cyan";
  size?: "sm" | "md" | "lg";
}

const colorMap = {
  blue: "from-indigo-500/30 to-blue-600/10",
  violet: "from-violet-500/30 to-purple-600/10",
  cyan: "from-cyan-400/25 to-blue-500/10",
};

const sizeMap = {
  sm: "h-[200px] w-[200px]",
  md: "h-[350px] w-[350px]",
  lg: "h-[500px] w-[500px]",
};

export default function GradientOrb({
  className,
  color = "blue",
  size = "md",
}: GradientOrbProps) {
  return (
    <div
      aria-hidden="true"
      className={clsx(
        "pointer-events-none absolute rounded-full bg-gradient-to-br blur-[100px]",
        colorMap[color],
        sizeMap[size],
        className
      )}
    />
  );
}

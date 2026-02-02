"use client";

import { ReactNode } from "react";
import clsx from "clsx";

/**
 * GradientBorder — wraps a card with an animated gradient border.
 * Uses a pseudo-element with a conic gradient that rotates on hover.
 * The inner content sits on top with a solid bg to create the border effect.
 */
interface GradientBorderProps {
  children: ReactNode;
  className?: string;
  active?: boolean;
  rounded?: string;
}

export default function GradientBorder({
  children,
  className,
  active = false,
  rounded = "rounded-2xl",
}: GradientBorderProps) {
  return (
    <div
      className={clsx(
        "group/border relative p-px transition-all duration-500",
        rounded,
        className
      )}
    >
      {/* Gradient border layer */}
      <div
        className={clsx(
          "absolute inset-0 transition-opacity duration-500",
          rounded,
          active
            ? "opacity-100"
            : "opacity-0 group-hover/border:opacity-100"
        )}
        style={{
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.5) 0%, rgba(139,92,246,0.3) 50%, rgba(34,211,238,0.4) 100%)",
        }}
      />
      {/* Inner content — covers the gradient except for the 1px border */}
      <div className={clsx("relative bg-zinc-900", rounded)}>
        {children}
      </div>
    </div>
  );
}

"use client";

/**
 * GradientWave — smooth wave SVG for light section dividers.
 * Uses gradient fill for a soft blue-to-violet transition.
 */
export default function GradientWave({ flip = false }: { flip?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-[0] ${flip ? "rotate-180" : ""}`}
    >
      <svg
        className="relative block h-[60px] w-full md:h-[80px]"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(99,102,241,0.15)" />
            <stop offset="50%" stopColor="rgba(139,92,246,0.1)" />
            <stop offset="100%" stopColor="rgba(34,211,238,0.08)" />
          </linearGradient>
        </defs>
        <path
          d="M0,40 C150,80 350,0 600,40 C850,80 1050,0 1200,40 L1200,120 L0,120 Z"
          fill="url(#wave-grad)"
        />
      </svg>
    </div>
  );
}

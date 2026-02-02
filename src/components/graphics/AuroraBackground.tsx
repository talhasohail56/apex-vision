"use client";

/**
 * AuroraBackground — animated gradient blobs that simulate northern lights.
 * Uses CSS animations for GPU-friendly transforms (translate, rotate, scale).
 * Respects prefers-reduced-motion by applying motion-reduce-hidden class.
 */
export default function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Primary blob — deep blue to violet */}
      <div
        className="motion-reduce-hidden absolute -top-1/4 -left-1/4 h-[600px] w-[600px] rounded-full opacity-30 blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, rgba(99,102,241,0.6) 0%, rgba(139,92,246,0.3) 50%, transparent 70%)",
          animation: "aurora-shift 20s ease-in-out infinite",
        }}
      />
      {/* Secondary blob — cyan accent */}
      <div
        className="motion-reduce-hidden absolute -right-1/4 -bottom-1/4 h-[500px] w-[500px] rounded-full opacity-20 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(34,211,238,0.5) 0%, rgba(99,102,241,0.2) 50%, transparent 70%)",
          animation: "aurora-shift-2 25s ease-in-out infinite",
        }}
      />
      {/* Tertiary — subtle warm fill */}
      <div
        className="motion-reduce-hidden absolute top-1/2 left-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-[100px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.4) 0%, rgba(99,102,241,0.1) 60%, transparent 80%)",
          animation: "aurora-shift 30s ease-in-out infinite reverse",
        }}
      />
    </div>
  );
}

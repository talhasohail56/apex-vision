import clsx from "clsx";
import SectionReveal from "./SectionReveal";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  label,
  title,
  description,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={clsx(
        "mb-10 md:mb-16",
        align === "center" && "text-center",
        align === "center" && "mx-auto max-w-2xl"
      )}
    >
      {label && (
        <SectionReveal>
          <span
            className={clsx(
              "mb-3 inline-block rounded-full px-4 py-1.5 text-xs font-medium tracking-wide uppercase",
              light
                ? "bg-indigo-100 text-indigo-700"
                : "border border-indigo-500/20 bg-indigo-500/10 text-indigo-400"
            )}
          >
            {label}
          </span>
        </SectionReveal>
      )}
      <SectionReveal delay={0.05}>
        <h2
          className={clsx(
            "text-2xl font-bold tracking-tight sm:text-3xl md:text-4xl lg:text-5xl",
            light ? "text-zinc-900" : "text-white"
          )}
        >
          {title}
        </h2>
      </SectionReveal>
      {description && (
        <SectionReveal delay={0.1}>
          <p
            className={clsx(
              "mt-3 text-base leading-relaxed md:mt-4 md:text-lg",
              light ? "text-zinc-600" : "text-zinc-400"
            )}
          >
            {description}
          </p>
        </SectionReveal>
      )}
    </div>
  );
}

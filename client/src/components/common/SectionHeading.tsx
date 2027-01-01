import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "light" | "dark";
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl",
        className
      )}
    >
      <p
        className={cn(
          "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em]",
          dark
            ? "text-brand-300"
            : "text-brand-700"
        )}
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            dark ? "bg-brand-300" : "bg-brand-600"
          )}
        />
        {eyebrow}
      </p>

      <h2
        className={cn(
          "mt-4 text-4xl font-display font-normal tracking-[-0.02em] text-balance sm:text-5xl lg:text-6xl lg:leading-[1.02]",
          dark ? "text-white" : "text-stone-900"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-7 text-pretty sm:text-lg",
            dark ? "text-stone-400" : "text-stone-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

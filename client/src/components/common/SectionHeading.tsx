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
          "inline-flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] text-clay"
        )}
      >
        <span aria-hidden="true" className="h-px w-8 bg-current" />
        {eyebrow}
      </p>

      <h2
        className={cn(
          "font-display mt-3 text-4xl leading-[1] text-balance sm:text-5xl lg:text-6xl",
          dark ? "text-ink" : "text-ink"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-7 text-pretty sm:text-lg",
            "text-neutral-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

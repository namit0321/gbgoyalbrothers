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
            ? "text-black"
            : "text-black"
        )}
      >
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            dark ? "bg-neutral-200" : "bg-black"
          )}
        />
        {eyebrow}
      </p>

      <h2
        className={cn(
          "mt-3 text-3xl font-black uppercase leading-[1] tracking-[-0.01em] text-balance sm:text-4xl lg:text-5xl",
          dark ? "text-black" : "text-neutral-900"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-7 text-pretty sm:text-lg",
            dark ? "text-neutral-500" : "text-neutral-500"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}

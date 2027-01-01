import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: string;
  children?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      {/* Background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_28rem_at_85%_-20%,rgba(23,176,123,0.35),transparent),radial-gradient(35rem_22rem_at_0%_120%,rgba(163,230,53,0.12),transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-[0.08] [background-image:linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-sm text-neutral-500"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-neutral-300">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-400">
            {eyebrow}
          </p>
        )}

        <h1 className="mt-4 max-w-5xl text-5xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl lg:text-7xl lg:leading-[1.02]">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-400 text-pretty sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

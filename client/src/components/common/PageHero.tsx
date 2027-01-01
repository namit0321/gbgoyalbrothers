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
    <section className="surface-dark relative isolate overflow-hidden text-white">
      {/* Background */}

      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-28">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-sm text-stone-500"
          >
            <Link to="/" className="transition hover:text-white">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-stone-300">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-300">
            {eyebrow}
          </p>
        )}

        <h1 className="mt-4 max-w-5xl text-5xl font-display font-normal tracking-[-0.02em] text-balance sm:text-6xl lg:text-7xl lg:leading-[1.02]">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-3xl text-base leading-7 text-stone-400 text-pretty sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

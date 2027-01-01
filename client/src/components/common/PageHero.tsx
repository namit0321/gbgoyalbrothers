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
    <section className="relative isolate overflow-hidden border-b border-neutral-200 bg-[#f3f3f3] text-black">
      {/* Background */}

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-1.5 text-sm text-neutral-500"
          >
            <Link to="/" className="transition hover:text-black">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-neutral-700">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">
            {eyebrow}
          </p>
        )}

        <h1 className="mt-3 max-w-4xl text-4xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-balance sm:text-5xl lg:text-7xl">
          {title}
        </h1>

        {description && (
          <p className="mt-5 max-w-3xl text-base leading-7 text-neutral-500 text-pretty sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}

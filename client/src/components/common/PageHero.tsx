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
    <section className="relative isolate overflow-hidden border-b border-ink/10 bg-tile text-ink">
      {/* Background */}

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex items-center gap-1.5 text-sm text-neutral-500"
          >
            <Link to="/" className="transition hover:text-black">
              Home
            </Link>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
            <span className="text-neutral-700">{breadcrumb}</span>
          </nav>
        )}

        {eyebrow && (
          <p className="eyebrow text-clay">
            {eyebrow}
          </p>
        )}

        <h1 className="font-display mt-3 max-w-4xl text-5xl leading-[0.95] text-balance sm:text-6xl lg:text-7xl">
          {title}
        </h1>

        {description && (
          <p className="mt-4 max-w-3xl text-base leading-7 text-neutral-500 text-pretty sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { Link } from "react-router-dom";

interface PageHeroProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  breadcrumb?: string;
  children?: ReactNode;
}

// Page opening set like a magazine page: small captions, a large serif
// title and a thin rule underneath
export default function PageHero({ eyebrow, title, description, breadcrumb, children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden border-b border-ink/10 bg-tile text-ink">
      <div className="mx-auto max-w-7xl px-4 pb-10 pt-6 sm:px-6 md:pb-14 md:pt-8">
        <div className="flex items-center justify-between gap-4 text-[10px] font-medium uppercase tracking-[0.28em]">
          {breadcrumb ? (
            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-neutral-500">
              <Link to="/" className="transition hover:text-ink">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink">{breadcrumb}</span>
            </nav>
          ) : (
            <span />
          )}
          {eyebrow && <p className="text-clay">{eyebrow}</p>}
        </div>

        <h1 className="font-display mt-8 max-w-5xl text-[52px] leading-[0.92] text-balance sm:text-[76px] lg:text-[112px]">
          {title}
        </h1>

        {description && (
          <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-600 text-pretty sm:text-lg sm:leading-8">
            {description}
          </p>
        )}

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

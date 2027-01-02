import { useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/types/product";
import ProductCard from "../products/ProductCard";

interface ProductRailProps {
  title: string;
  subtitle?: string;
  href: string;
  products: Product[];
}

// A row of product cards that scrolls sideways
export default function ProductRail({ title, subtitle, href, products }: ProductRailProps) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (direction: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: direction * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="bg-paper py-14 md:py-24">
      <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            {subtitle && <p className="eyebrow text-clay">{subtitle}</p>}
            <h2 className="font-display mt-4 text-[52px] leading-[0.9] text-ink sm:text-[80px] lg:text-[104px]">{title}</h2>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={href}
              className="link-draw group mr-2 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-ink"
            >
              View all
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <button
              type="button"
              aria-label={`Scroll ${title} left`}
              onClick={() => scroll(-1)}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-ink hover:bg-ink hover:text-paper md:flex"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title} right`}
              onClick={() => scroll(1)}
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition hover:border-ink hover:bg-ink hover:text-paper md:flex"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:gap-6 sm:px-8"
        >
          {products.map((product) => (
            <div key={product.id} className="w-[62%] shrink-0 snap-start sm:w-[34%] lg:w-[23%]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

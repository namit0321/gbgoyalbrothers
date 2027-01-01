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
    <section className="bg-white py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-black uppercase tracking-[-0.01em] text-black sm:text-3xl">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>}
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={href}
              className="mr-2 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-black underline-offset-4 hover:underline"
            >
              View all
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              aria-label={`Scroll ${title} left`}
              onClick={() => scroll(-1)}
              className="hidden h-10 w-10 items-center justify-center border border-neutral-300 text-black transition hover:border-black md:flex"
            >
              <ChevronLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={`Scroll ${title} right`}
              onClick={() => scroll(1)}
              className="hidden h-10 w-10 items-center justify-center border border-neutral-300 text-black transition hover:border-black md:flex"
            >
              <ChevronRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={track}
          className="no-scrollbar -mx-5 mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-5 pb-2 sm:-mx-8 sm:gap-4 sm:px-8"
        >
          {products.map((product) => (
            <div key={product.id} className="w-[46%] shrink-0 snap-start sm:w-[31%] lg:w-[23.5%]">
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

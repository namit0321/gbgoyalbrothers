import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/product";
import { cn } from "@/lib/utils";
import ProductCard from "../products/ProductCard";

export interface TrendingTab {
  label: string;
  href: string;
  products: Product[];
}

// One product grid with tabs along the top, so several ranges share a section
export default function TrendingTabs({ tabs }: { tabs: TrendingTab[] }) {
  const [active, setActive] = useState(0);
  const tab = tabs[active];

  return (
    <section className="bg-paper py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-clay">Most asked for</p>
            <h2 className="font-display mt-3 text-[44px] leading-none text-ink sm:text-[60px]">
              Best <em>sellers</em>
            </h2>
          </div>

          <div role="tablist" aria-label="Product ranges" className="no-scrollbar -mx-5 flex gap-6 overflow-x-auto px-5 md:mx-0 md:px-0">
            {tabs.map((item, i) => (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={cn(
                  "shrink-0 border-b py-2 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300",
                  i === active ? "border-ink text-ink" : "border-transparent text-neutral-500 hover:text-ink"
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={tab.label}
          role="tabpanel"
          aria-label={tab.label}
          className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-4"
        >
          {tab.products.map((product, i) => (
            <div
              key={product.id}
              className="fade-up w-[62%] shrink-0 snap-start sm:w-auto"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            to={tab.href}
            className="group inline-flex h-12 items-center gap-3 border border-ink px-9 text-[11px] font-medium uppercase tracking-[0.26em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
          >
            View all {tab.label.toLowerCase()}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}

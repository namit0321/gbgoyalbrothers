import { SearchX } from "lucide-react";
import type { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  onReset?: () => void;
}

export default function ProductGrid({ products, onReset }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-none border border-ink/10 bg-tile px-6 py-20 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 text-clay">
          <SearchX aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} />
        </span>
        <h3 className="font-display mt-6 text-[40px] leading-none text-ink">No Products Found</h3>
        <p className="mt-3 text-neutral-600">Try another search or category.</p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="mt-8 h-12 rounded-none bg-ink px-9 text-[11px] font-medium uppercase tracking-[0.26em] text-paper transition-colors hover:bg-black"
          >
            Clear all filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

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
      <div className="rounded-3xl border border-dashed border-white/15 bg-[#141414] px-6 py-20 text-center">
        <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-neutral-400">
          <SearchX aria-hidden="true" className="h-7 w-7" />
        </span>
        <h3 className="mt-5 text-2xl font-semibold text-neutral-100">No Products Found</h3>
        <p className="mt-2 text-neutral-400">Try another search or category.</p>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="mt-6 rounded-full bg-brand-400 px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-brand-300"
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

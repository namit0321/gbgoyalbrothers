import { Link } from "react-router-dom";
import type { Product } from "../../types/product";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_20px_50px_-15px_rgba(29,78,216,0.28)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-200"
    >
      {/* Product Image */}
      <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white">
        {product.featured && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-amber-400 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-950 shadow-sm">
            Featured
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          draggable={false}
          width={400}
          height={400}
          className="aspect-square w-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col border-t border-slate-100 p-5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-md bg-blue-50 px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide text-blue-700 ring-1 ring-blue-100">
            {product.brand}
          </span>
          <span className="truncate text-xs font-medium text-slate-500">
            {product.category}
          </span>
        </div>

        <h3 className="mt-3 line-clamp-2 text-lg font-semibold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-slate-600">
          {product.description}
        </p>

        <span className="mt-5 inline-flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 ring-1 ring-slate-200 transition group-hover:bg-blue-700 group-hover:text-white group-hover:ring-blue-700">
          View Details
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}

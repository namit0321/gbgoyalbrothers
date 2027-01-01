import { Link } from "react-router-dom";
import { ArrowRight, MessageSquareQuote } from "lucide-react";
import type { Product } from "../../types/product";
import { quoteHref } from "@/lib/catalog";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const detailHref = `/products/${product.id}`;

  return (
    <article className="group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden rounded-2xl bg-[#f1f0ec] ring-1 ring-white/5">
        <Link to={detailHref} aria-label={product.name} className="block">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            width={400}
            height={400}
            className="aspect-square w-full object-contain p-5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06] sm:p-7"
          />
        </Link>

        {product.featured && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-black px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-300 shadow-sm">
            Featured
          </span>
        )}

        {/* Quote button that slides up on hover (desktop) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:block">
          <Link
            to={quoteHref(product)}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-full bg-brand-400 text-sm font-semibold text-black shadow-lg transition hover:bg-brand-300"
          >
            <MessageSquareQuote aria-hidden="true" className="h-4 w-4" />
            Get quote
          </Link>
        </div>
      </div>

      {/* Details */}
      <div className="mt-3 flex flex-1 flex-col px-0.5 sm:mt-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
          {product.brand}
        </p>

        <h3 className="mt-1 line-clamp-2 text-sm font-medium leading-snug text-white sm:text-base">
          <Link to={detailHref} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>

        <p className="mt-1 truncate text-xs text-neutral-400 sm:text-sm">{product.category}</p>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-brand-300">Price on request</span>
          <Link
            to={quoteHref(product)}
            aria-label={`Get quote for ${product.name}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-white lg:hidden"
          >
            Quote
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

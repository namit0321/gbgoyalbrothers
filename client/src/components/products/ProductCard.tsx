import { Link } from "react-router-dom";
import { MessageSquareQuote, ShoppingBag } from "lucide-react";
import type { Product } from "../../types/product";
import { cardImageProps, quoteHref } from "@/lib/catalog";
import { formatRupees, priceOf } from "@/lib/pricing";
import { SAMPLE_PRICES } from "@/lib/env";
import { cart } from "@/lib/cart";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const detailHref = `/products/${product.id}`;
  const price = priceOf(product, SAMPLE_PRICES);

  return (
    <article className="group flex flex-col">
      {/* Image */}
      <div className="relative overflow-hidden bg-tile transition-shadow duration-500 group-hover:shadow-[0_24px_50px_-30px_rgba(60,45,30,0.45)]">
        <Link to={detailHref} aria-label={product.name} className="block">
          <img
            {...cardImageProps(product.image)}
            sizes="(min-width: 1024px) 300px, 50vw"
            alt={product.name}
            loading="lazy"
            decoding="async"
            draggable={false}
            width={400}
            height={400}
            className="aspect-[4/5] w-full object-contain p-6 mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.05] sm:p-8"
          />
        </Link>

        {product.featured && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-paper/90 px-2.5 py-1 text-[9px] font-medium uppercase tracking-[0.22em] text-ink backdrop-blur">
            Featured
          </span>
        )}

        {/* Add to cart, or quote when there is no price, rises in on hover (desktop) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 lg:block">
          {price !== null ? (
            <button
              type="button"
              onClick={() => cart.add(product.id)}
              className="flex h-10 w-full items-center justify-center gap-2 bg-ink text-[10px] font-medium uppercase tracking-[0.24em] text-paper transition-colors hover:bg-black"
            >
              <ShoppingBag aria-hidden="true" className="h-3.5 w-3.5" />
              Add to cart
            </button>
          ) : (
            <Link
              to={quoteHref(product)}
              className="flex h-10 w-full items-center justify-center gap-2 bg-paper/90 text-[10px] font-medium uppercase tracking-[0.24em] text-ink backdrop-blur transition-colors hover:bg-ink hover:text-paper"
            >
              <MessageSquareQuote aria-hidden="true" className="h-3.5 w-3.5" />
              Get quote
            </Link>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-clay">
          {product.brand}
        </p>

        <h3 className="mt-1.5 line-clamp-2 text-[13px] leading-snug text-ink sm:text-[14px]">
          <Link to={detailHref} className="link-draw">
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex items-center justify-between gap-2">
          {price !== null ? (
            <>
              <span className="price-tag font-display text-[16px] text-ink">{formatRupees(price)}</span>
              <button
                type="button"
                onClick={() => cart.add(product.id)}
                aria-label={`Add ${product.name} to cart`}
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink underline decoration-clay/50 underline-offset-4 lg:hidden"
              >
                Add
              </button>
            </>
          ) : (
            <>
              <span className="price-tag font-display text-[14px] italic text-neutral-600">Price on request</span>
              <Link
                to={quoteHref(product)}
                aria-label={`Get quote for ${product.name}`}
                className="text-[10px] font-medium uppercase tracking-[0.2em] text-ink underline decoration-clay/50 underline-offset-4 lg:hidden"
              >
                Quote
              </Link>
            </>
          )}
        </div>
      </div>
    </article>
  );
}

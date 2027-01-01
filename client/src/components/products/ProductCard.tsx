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
      <div className="relative overflow-hidden bg-[#f3f3f3]">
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
            className="aspect-square w-full object-contain p-5 mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06] sm:p-7"
          />
        </Link>

        {product.featured && (
          <span className="pointer-events-none absolute left-0 top-3 bg-black px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em] text-white">
            Featured
          </span>
        )}

        {/* Add to cart, or quote when there is no price, slides up on hover (desktop) */}
        <div className="absolute inset-x-0 bottom-0 hidden translate-y-full transition duration-300 group-hover:translate-y-0 group-focus-within:translate-y-0 lg:block">
          {price !== null ? (
            <button
              type="button"
              onClick={() => cart.add(product.id)}
              className="flex h-11 w-full items-center justify-center gap-2 bg-black text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800"
            >
              <ShoppingBag aria-hidden="true" className="h-4 w-4" />
              Add to cart
            </button>
          ) : (
            <Link
              to={quoteHref(product)}
              className="flex h-11 w-full items-center justify-center gap-2 bg-black text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-neutral-800"
            >
              <MessageSquareQuote aria-hidden="true" className="h-4 w-4" />
              Get quote
            </Link>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
          {product.brand}
        </p>

        <h3 className="mt-1 line-clamp-2 text-[13px] font-bold uppercase leading-snug tracking-[0.02em] text-black sm:text-sm">
          <Link to={detailHref} className="hover:underline hover:underline-offset-4">
            {product.name}
          </Link>
        </h3>

        <div className="mt-1.5 flex items-center justify-between gap-2">
          {price !== null ? (
            <>
              <span className="text-sm font-bold text-black">{formatRupees(price)}</span>
              <button
                type="button"
                onClick={() => cart.add(product.id)}
                aria-label={`Add ${product.name} to cart`}
                className="text-[11px] font-bold uppercase tracking-[0.12em] text-black underline underline-offset-4 lg:hidden"
              >
                Add
              </button>
            </>
          ) : (
            <>
              <span className="text-xs font-semibold uppercase tracking-[0.1em] text-neutral-600">Price on request</span>
              <Link
                to={quoteHref(product)}
                aria-label={`Get quote for ${product.name}`}
                className="text-[11px] font-bold uppercase tracking-[0.12em] text-black underline underline-offset-4 lg:hidden"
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

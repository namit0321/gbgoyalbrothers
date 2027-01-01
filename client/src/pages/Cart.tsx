import { Link } from "react-router-dom";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import QtyStepper from "@/components/cart/QtyStepper";
import { cart, useCart } from "@/lib/cart";
import { formatRupees } from "@/lib/pricing";
import { thumbOf } from "@/lib/catalog";
import { deliveryFee, minimumOrder } from "@/lib/delivery";

export default function Cart() {
  const { lines, count, subtotal } = useCart();
  const total = subtotal + (lines.length ? deliveryFee : 0);
  const belowMinimum = subtotal < minimumOrder;

  return (
    <MainLayout>
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
          <h1 className="text-3xl font-black uppercase tracking-[-0.01em] text-black sm:text-4xl">
            Your cart
          </h1>

          {lines.length === 0 ? (
            <div className="mt-10 flex flex-col items-center border border-neutral-200 px-6 py-16 text-center">
              <ShoppingBag aria-hidden="true" className="h-10 w-10 text-neutral-300" />
              <p className="mt-4 text-lg font-semibold text-black">Your cart is empty</p>
              <p className="mt-2 max-w-md text-sm text-neutral-500">
                Products with a price can be added to the cart and paid for online. For anything
                else, or for bulk orders, ask us for a quote.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button asChild className="h-11 rounded-none bg-black px-6 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-neutral-800">
                  <Link to="/products">Shop products</Link>
                </Button>
                <Button asChild variant="outline" className="h-11 rounded-none border-black px-6 text-xs font-bold uppercase tracking-[0.15em] text-black">
                  <Link to="/quote">Request a quote</Link>
                </Button>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
              <ul className="divide-y divide-neutral-200 border-y border-neutral-200">
                {lines.map(({ product, qty, price, total: lineTotal }) => (
                  <li key={product.id} className="flex gap-4 py-5">
                    <Link to={`/products/${product.id}`} className="shrink-0 bg-[#f3f3f3]">
                      <img
                        src={thumbOf(product.image)}
                        alt={product.name}
                        width={96}
                        height={96}
                        loading="lazy"
                        className="h-24 w-24 object-contain p-2 mix-blend-multiply"
                      />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-neutral-500">
                        {product.brand}
                      </p>
                      <Link
                        to={`/products/${product.id}`}
                        className="mt-0.5 line-clamp-2 text-sm font-bold uppercase text-black hover:underline"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-1 text-sm text-neutral-500">{formatRupees(price)} each</p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                        <QtyStepper
                          value={qty}
                          onChange={(next) => cart.setQty(product.id, next)}
                          label={product.name}
                          className="h-10"
                        />
                        <div className="flex items-center gap-4">
                          <p className="text-base font-bold text-black">{formatRupees(lineTotal)}</p>
                          <button
                            type="button"
                            onClick={() => cart.remove(product.id)}
                            aria-label={`Remove ${product.name}`}
                            className="p-2 text-neutral-400 transition hover:text-black"
                          >
                            <Trash2 aria-hidden="true" className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <aside className="h-fit border border-neutral-200 p-6 lg:sticky lg:top-28">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-black">Order summary</h2>
                <dl className="mt-5 space-y-3 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-neutral-500">
                      Items ({count})
                    </dt>
                    <dd className="font-semibold text-black">{formatRupees(subtotal)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-neutral-500">Delivery (Delhi NCR)</dt>
                    <dd className="font-semibold text-black">
                      {deliveryFee > 0 ? formatRupees(deliveryFee) : "Free"}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-neutral-200 pt-3 text-base">
                    <dt className="font-bold text-black">Total</dt>
                    <dd className="font-black text-black">{formatRupees(total)}</dd>
                  </div>
                </dl>

                {belowMinimum && (
                  <p className="mt-4 text-sm text-red-700">
                    The smallest order we can take online is {formatRupees(minimumOrder)}.
                  </p>
                )}

                <Button
                  asChild={!belowMinimum}
                  disabled={belowMinimum}
                  className="mt-6 h-12 w-full rounded-none bg-black text-sm font-bold uppercase tracking-[0.15em] text-white hover:bg-neutral-800"
                >
                  {belowMinimum ? (
                    <span>Checkout</span>
                  ) : (
                    <Link to="/checkout">
                      Checkout
                      <ArrowRight aria-hidden="true" className="h-4 w-4" />
                    </Link>
                  )}
                </Button>
                <p className="mt-3 text-center text-xs text-neutral-500">
                  Pay by UPI, card, net banking or wallet with Razorpay.
                </p>
                <Link
                  to="/products"
                  className="mt-4 block text-center text-xs font-bold uppercase tracking-[0.15em] text-black underline underline-offset-4"
                >
                  Continue shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}

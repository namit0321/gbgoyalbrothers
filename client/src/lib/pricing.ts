// Prices for the cart, checkout and the payment functions in /api.
// Keep imports relative with a .js ending (no "@/"): the /api functions run
// this file on the server, where those are required.
import { products } from "../data/products.js";
import { prices } from "../data/prices.js";
import type { Product } from "../types/product";

// On Vercel preview builds only, a few featured products get sample prices so
// the checkout can be tried with Razorpay test keys before real prices exist.
// The live site never uses these.
const SAMPLE_COUNT = 12;
const sampleIds = new Set(
  products
    .filter((product) => product.featured)
    .slice(0, SAMPLE_COUNT)
    .map((product) => product.id)
);

export function priceOf(product: Product, useSamplePrices = false): number | null {
  const listed = prices[product.id] ?? product.price;
  if (typeof listed === "number" && Number.isFinite(listed) && listed > 0) return listed;
  if (useSamplePrices && sampleIds.has(product.id)) return 149 + (product.id % 6) * 50;
  return null;
}

export const productById = new Map(products.map((product) => [product.id, product]));

export const MAX_QTY_PER_ITEM = 500;

export function formatRupees(amount: number) {
  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

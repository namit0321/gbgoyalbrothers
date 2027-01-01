import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import ProductCard from "../components/products/ProductCard";
import { products } from "@/data/products";
import { categoryList } from "@/lib/catalog";
import { whatsappHref } from "@/lib/contact";

// Four featured dustbins, from different brands where possible
const featuredDustbins = products.filter(
  (product) => product.featured && product.category === "Dustbins"
);
const bestSellers: typeof products = [];
for (const product of featuredDustbins) {
  if (bestSellers.length < 4 && !bestSellers.some((item) => item.brand === product.brand)) {
    bestSellers.push(product);
  }
}
for (const product of featuredDustbins) {
  if (bestSellers.length < 4 && !bestSellers.includes(product)) bestSellers.push(product);
}

const heroImages = products.filter((product) => product.featured).slice(0, 3);

const categoryIcons: Record<string, string> = {
  "Dustbins": "🗑️",
  "Storage Containers": "📦",
  "Lunch Boxes": "🍱",
  "Fridge Bottles": "🥤",
  "Kitchenware": "🍽️",
  "Buckets & Mugs": "🪣",
  "Borosilicate Glassware": "🥣",
  "Ice Boxes": "🧊",
  "Drawers & Racks": "🗄️",
  "Planters": "🪴",
};
const topCategories = categoryList.filter((category) => category in categoryIcons);

export default function Home() {
  return (
    <MainLayout>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#0a0a0a]">
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[-12rem] -z-10 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-brand-500/20 blur-[120px]"
        />

        <div className="mx-auto flex max-w-5xl flex-col items-center px-5 pb-20 pt-20 text-center sm:pt-28">
          <p className="fade-up rounded-full border border-white/10 px-4 py-1.5 text-xs font-medium text-neutral-400">
            Wholesale supply across Delhi NCR · since 2011
          </p>

          <h1 className="fade-up mt-7 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] text-white [animation-delay:80ms] sm:text-7xl md:text-8xl">
            GB Goyal <span className="text-accent">Brothers</span>
          </h1>

          <p className="fade-up mt-6 max-w-md text-base leading-7 text-neutral-400 [animation-delay:160ms] sm:text-lg">
            Your One-Stop Destination for Household, Storage, Kitchen &amp; Utility Products.
          </p>

          <div className="fade-up mt-9 flex w-full flex-col justify-center gap-3 [animation-delay:240ms] sm:w-auto sm:flex-row">
            <Link
              to="/quote"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full bg-brand-400 px-8 text-base font-semibold text-black transition hover:scale-[1.03] hover:bg-brand-300"
            >
              Get a Quote
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-white/15 px-8 text-base font-semibold text-white transition hover:border-white/40"
            >
              <MessageCircle aria-hidden="true" className="h-4 w-4 text-[#25D366]" />
              WhatsApp
            </a>
          </div>

          {/* Floating product cards */}
          <div className="mt-16 grid w-full max-w-3xl grid-cols-3 gap-3 sm:gap-5">
            {heroImages.map((product, index) => (
              <Link
                key={product.id}
                to={`/products/${product.id}`}
                aria-label={product.name}
                style={{ animationDelay: `${index * 0.8}s` }}
                className={`floaty block overflow-hidden rounded-[2rem] bg-[#f1f0ec] ${
                  index === 1 ? "sm:-translate-y-6" : ""
                }`}
              >
                <img
                  src={product.image}
                  alt={product.name}
                  loading="eager"
                  decoding="async"
                  width={280}
                  height={280}
                  className="aspect-square w-full object-contain p-4 mix-blend-multiply transition duration-500 hover:scale-105 sm:p-7"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="bg-[#0a0a0a] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Best sellers
            </h2>
            <Link
              to="/products?category=Dustbins"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition hover:text-white"
            >
              All dustbins
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="bg-[#0a0a0a] pb-20 md:pb-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white sm:text-4xl">
              Shop by category
            </h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-400 transition hover:text-white"
            >
              View all
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-5 mt-8 flex gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-5 sm:overflow-visible sm:px-0">
            {topCategories.map((category) => (
              <Link
                key={category}
                to={`/products?category=${encodeURIComponent(category)}`}
                className="group flex w-32 shrink-0 flex-col items-center gap-3 rounded-[1.75rem] bg-white/[0.04] px-3 py-6 text-center ring-1 ring-white/[0.06] transition duration-300 hover:-translate-y-1 hover:bg-white/[0.07] hover:ring-brand-400/40 sm:w-auto"
              >
                <span aria-hidden="true" className="text-3xl transition duration-300 group-hover:scale-110">
                  {categoryIcons[category]}
                </span>
                <span className="text-sm font-medium leading-snug text-neutral-200">{category}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

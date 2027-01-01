import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { products } from "@/data/products";
import { whatsappHref } from "@/lib/contact";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../products/ProductCard";
import { categoryPath } from "@/lib/seo";

// Best sellers: four featured dustbins from different brands, then other
// featured products
const featured = products.filter((product) => product.featured);

const dustbins: typeof products = [];
const seenBrands = new Set<string>();
for (const product of featured.filter((item) => item.category === "Dustbins")) {
  if (dustbins.length === 4) break;
  if (seenBrands.has(product.brand)) continue;
  seenBrands.add(product.brand);
  dustbins.push(product);
}
for (const product of featured.filter((item) => item.category === "Dustbins")) {
  if (dustbins.length === 4) break;
  if (!dustbins.includes(product)) dustbins.push(product);
}

const others = featured.filter((product) => product.category !== "Dustbins").slice(0, 8 - dustbins.length);
const bestSellers = [...dustbins, ...others];

export default function FeaturedProducts() {
  return (
    <section className="surface-dark py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            tone="dark"
            align="left"
            eyebrow="BEST SELLERS"
            title={
              <>
                Our <span className="text-accent">Best Sellers</span>
              </>
            }
            description="Explore our premium collection of household, kitchenware, storage, commercial and utility plastic products from India's leading brands."
          />

          <Link
            to={categoryPath("Dustbins")}
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-black transition hover:border-black hover:text-black"
          >
            Shop all dustbins
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        {/* Products */}
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Next steps */}
        <div className="mt-14 flex flex-wrap justify-center gap-3">
          <Link
            to="/products"
            className="inline-flex h-12 items-center gap-2 rounded-none bg-black px-7 text-base font-semibold text-white transition hover:bg-neutral-800"
          >
            View All Products
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 rounded-none border border-neutral-300 px-7 text-base font-semibold text-black transition hover:border-[#25D366] hover:text-[#25D366]"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            Ask for price list
          </a>
        </div>
      </div>
    </section>
  );
}

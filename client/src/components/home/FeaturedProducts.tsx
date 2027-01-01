import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { products } from "@/data/products";
import SectionHeading from "../common/SectionHeading";
import ProductCard from "../products/ProductCard";

export default function FeaturedProducts() {
  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 8);

  return (
    <section className="bg-neutral-50 py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Heading */}
        <SectionHeading
          eyebrow="FEATURED PRODUCTS"
          title="Featured Products"
          description="Explore our premium collection of household, kitchenware, storage, commercial and utility plastic products from India's leading brands."
        />

        {/* Products */}
        <div className="mt-12 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All */}
        <div className="mt-12 text-center">
          <Button
            asChild
            variant="outline"
            className="h-12 rounded-full border-neutral-300 bg-white px-7 text-base font-semibold text-neutral-800 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
          >
            <Link to="/products">
              View All Products
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

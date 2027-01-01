import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, Phone, Truck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Industries from "../components/home/Industries";
import CTA from "../components/home/CTA";
import BrandMarquee from "../components/home/BrandMarquee";
import { products } from "@/data/products";
import { site } from "@/lib/site";

const heroProducts = products.filter((product) => product.featured).slice(0, 4);
const categoryCount = new Set(products.map((product) => product.category)).size;
const brandCount = new Set(products.map((product) => product.brand)).size;

const stats = [
  { value: `${site.established}`, label: "Established" },
  { value: `${Math.floor(products.length / 50) * 50}+`, label: "Products" },
  { value: `${categoryCount}`, label: "Categories" },
  { value: `${brandCount}+`, label: "Trusted Brands" },
];

const cardTints = ["bg-[#e6ddd0]", "bg-[#efe7db]", "bg-[#f2ebe3]", "bg-[#e8dfd1]"];

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="surface-cream relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-12 sm:px-6 md:pt-16 lg:min-h-[680px] lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:pb-20">
          {/* Left Side */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-700">
              A UNIT OF DISTRIBUTIONS
            </p>

            <h1 className="font-display mt-6 text-6xl font-normal leading-[0.95] tracking-[-0.03em] text-stone-950 sm:text-7xl lg:text-[6.25rem]">
              GB GOYAL <span className="text-accent-dark">BROTHERS</span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-8 text-stone-700 sm:text-xl">
              Your One-Stop Destination for Household, Storage, Kitchen &amp;
              Utility Products.
            </p>

            <p className="mt-4 max-w-lg text-sm uppercase leading-7 tracking-[0.12em] text-stone-500">
              Houseware • Kitchenware • Storage Solutions • Dustbins • Ice Boxes
              • Containers • Cleaning Products
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-13 rounded-full bg-stone-950 px-8 text-sm font-semibold uppercase tracking-[0.14em] text-[#f4efe7] hover:bg-brand-700 hover:text-white"
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-13 rounded-full border-stone-950 bg-transparent px-8 text-sm font-semibold uppercase tracking-[0.14em] text-stone-950 hover:bg-stone-950 hover:text-[#f4efe7]"
              >
                <Link to="/quote">Request Quote</Link>
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-stone-300/70 pt-6 text-sm text-stone-600">
              <span className="flex items-center gap-2">
                <BadgeCheck aria-hidden="true" className="h-4 w-4 text-brand-700" />
                GST Registered
              </span>
              <span className="flex items-center gap-2">
                <Truck aria-hidden="true" className="h-4 w-4 text-brand-700" />
                Delhi NCR Supply
              </span>
              <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-stone-950">
                <Phone aria-hidden="true" className="h-4 w-4 text-brand-700" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Side: editorial product layout */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {heroProducts.slice(0, 3).map((product, index) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className={`group relative overflow-hidden ${cardTints[index % cardTints.length]} ${
                    index === 0 ? "row-span-2 rounded-t-[999px] rounded-b-3xl" : "rounded-3xl"
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    width={320}
                    height={320}
                    className={`w-full object-contain p-6 mix-blend-multiply transition duration-700 group-hover:scale-105 sm:p-8 ${
                      index === 0 ? "h-full min-h-[320px] sm:min-h-[460px]" : "aspect-square"
                    }`}
                  />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold uppercase tracking-[0.12em] text-stone-950 sm:text-sm">
                        {product.name}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.12em] text-stone-500">{product.brand}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-stone-500 transition group-hover:text-stone-950" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Logo badge */}
            <div className="absolute -right-2 -top-5 hidden rounded-full bg-[#f4efe7] p-3 shadow-lg ring-1 ring-stone-300/60 sm:block">
              <img
                src="/images/logo.png"
                alt="GB Goyal Brothers"
                width={64}
                height={64}
                className="h-14 w-14 object-contain lg:h-16 lg:w-16"
              />
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="border-t border-stone-300/70">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-stone-300/70 px-4 sm:px-6 md:grid-cols-4 md:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-7 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-4xl font-normal tracking-[-0.02em] text-stone-950 sm:text-5xl">
                  {stat.value}
                </dd>
                <dd className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Homepage Sections */}
      <BrandMarquee />
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <Industries />
      <CTA />

      {/* Visit us strip */}
      <section className="bg-white pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start gap-4 rounded-3xl bg-[#e9e1d3] p-6 transition hover:shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-red-600 shadow-sm">
                <MapPin aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-semibold text-stone-950">Visit us</p>
                <p className="mt-1 text-sm leading-6 text-stone-700">
                  Plot No. 45A, Khasra No. 22/7, Matiala Extension, New Delhi – 110059
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-stone-950 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-stone-800">
              Get Directions
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </section>
    </MainLayout>
  );
}

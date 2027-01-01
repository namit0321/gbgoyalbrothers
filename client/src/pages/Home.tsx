import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, MapPin, Phone, Sparkles, Truck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Industries from "../components/home/Industries";
import CTA from "../components/home/CTA";
import PromoBanner from "../components/home/PromoBanner";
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

const cardTints = ["bg-[#e3f6ec]", "bg-[#eee9fc]", "bg-[#eef7d7]", "bg-[#e6f0fb]"];

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="mesh-dark relative isolate overflow-hidden text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-30 [background-image:radial-gradient(rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-14 sm:px-6 md:pt-20 lg:min-h-[700px] lg:grid-cols-[1.05fr_1fr] lg:pb-20">
          {/* Left Side */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-200 backdrop-blur">
              <Sparkles aria-hidden="true" className="h-3.5 w-3.5 text-lime-300" />
              A UNIT OF DISTRIBUTIONS
            </p>

            <h1 className="mt-6 text-6xl font-semibold leading-[0.92] tracking-[-0.05em] sm:text-7xl lg:text-[6.5rem]">
              GB GOYAL <span className="text-gradient">BROTHERS</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-neutral-300 sm:text-xl">
              Your One-Stop Destination for Household, Storage, Kitchen &amp;
              Utility Products.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base">
              Houseware • Kitchenware • Storage Solutions • Dustbins • Ice Boxes
              • Containers • Cleaning Products
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-13 rounded-full bg-white px-7 text-base font-semibold text-neutral-950 shadow-[0_0_40px_-8px_rgba(190,242,100,0.6)] hover:bg-lime-200 hover:text-neutral-950"
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-13 rounded-full border-white/25 bg-white/5 px-7 text-base font-semibold text-white backdrop-blur hover:border-white hover:bg-white/10 hover:text-white"
              >
                <Link to="/quote">Request Quote</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-300">
              <span className="flex items-center gap-2">
                <BadgeCheck aria-hidden="true" className="h-4 w-4 text-brand-400" />
                GST Registered
              </span>
              <span className="flex items-center gap-2">
                <Truck aria-hidden="true" className="h-4 w-4 text-lime-300" />
                PAN India Supply
              </span>
              <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-white">
                <Phone aria-hidden="true" className="h-4 w-4 text-violet-300" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 -z-10 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-brand-500/40 via-violet-500/30 to-lime-300/30 blur-3xl"
            />

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {heroProducts.map((product, index) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className={`group relative overflow-hidden rounded-3xl ${cardTints[index % cardTints.length]} shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:rotate-[-0.5deg] ${
                    index % 2 === 1 ? "translate-y-6 sm:translate-y-10" : ""
                  }`}
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    loading={index < 2 ? "eager" : "lazy"}
                    decoding="async"
                    width={320}
                    height={320}
                    className="aspect-square w-full object-contain p-5 mix-blend-multiply transition duration-500 group-hover:scale-105 sm:p-7"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-white/90 px-3 py-2 shadow-sm backdrop-blur">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-neutral-950 sm:text-sm">
                        {product.name}
                      </p>
                      <p className="text-[11px] text-neutral-500">{product.brand}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-neutral-500 transition group-hover:text-neutral-950" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Logo badge */}
            <div className="absolute -left-3 -top-5 hidden rounded-2xl bg-white p-3 shadow-2xl shadow-black/40 sm:block lg:-left-8">
              <img
                src="/images/logo.png"
                alt="GB Goyal Brothers"
                width={72}
                height={72}
                className="h-16 w-16 object-contain lg:h-[72px] lg:w-[72px]"
              />
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6">
          <dl className="glow-border grid grid-cols-2 rounded-3xl bg-white/[0.04] backdrop-blur md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 text-center md:py-7">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-gradient text-3xl font-semibold tracking-[-0.03em] sm:text-5xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-sm font-medium text-neutral-400">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Homepage Sections */}
      <BrandMarquee />
      <PromoBanner />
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
            className="group flex flex-col items-start gap-4 rounded-3xl bg-gradient-to-r from-[#fdeee3] via-[#f5efdf] to-[#eee9fc] p-6 transition hover:shadow-xl sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white text-red-600 shadow-sm">
                <MapPin aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-semibold text-neutral-950">Visit us</p>
                <p className="mt-1 text-sm leading-6 text-neutral-700">
                  Plot No. 45A, Khasra No. 22/7, Matiala Extension, New Delhi – 110059
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-neutral-950 px-5 py-2.5 text-sm font-semibold text-white transition group-hover:bg-neutral-800">
              Get Directions
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </section>
    </MainLayout>
  );
}

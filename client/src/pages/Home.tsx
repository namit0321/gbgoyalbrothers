import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, MapPin, Phone, Truck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Industries from "../components/home/Industries";
import CTA from "../components/home/CTA";
import PromoBanner from "../components/home/PromoBanner";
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

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(50rem_30rem_at_85%_10%,rgba(59,130,246,0.14),transparent),radial-gradient(40rem_25rem_at_0%_100%,rgba(14,165,233,0.10),transparent)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 opacity-60 [background-image:radial-gradient(rgba(15,23,42,0.08)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />

        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-12 sm:px-6 md:pt-16 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:pb-24">
          {/* Left Side */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-blue-700">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              A UNIT OF DISTRIBUTIONS
            </p>

            <h1 className="mt-6 text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
              GB GOYAL{" "}
              <span className="bg-gradient-to-r from-blue-700 to-sky-500 bg-clip-text text-transparent">
                BROTHERS
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Your One-Stop Destination for Household, Storage, Kitchen &amp;
              Utility Products.
            </p>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
              Houseware • Kitchenware • Storage Solutions • Dustbins • Ice Boxes
              • Containers • Cleaning Products
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button
                asChild
                className="h-12 rounded-full bg-blue-700 px-7 text-base font-semibold text-white shadow-lg shadow-blue-700/25 hover:bg-blue-800"
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full border-slate-300 bg-white px-7 text-base font-semibold text-slate-800 hover:border-blue-700 hover:bg-blue-50 hover:text-blue-700"
              >
                <Link to="/quote">Request Quote</Link>
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-600">
              <span className="flex items-center gap-2">
                <BadgeCheck aria-hidden="true" className="h-4 w-4 text-blue-700" />
                GST Registered
              </span>
              <span className="flex items-center gap-2">
                <Truck aria-hidden="true" className="h-4 w-4 text-blue-700" />
                PAN India Supply
              </span>
              <a href={site.phoneHref} className="flex items-center gap-2 transition hover:text-blue-700">
                <Phone aria-hidden="true" className="h-4 w-4 text-blue-700" />
                {site.phoneDisplay}
              </a>
            </div>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {heroProducts.map((product, index) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className={`group relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-b from-slate-50 to-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${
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
                    className="aspect-square w-full object-contain p-5 transition duration-500 group-hover:scale-105 sm:p-7"
                  />
                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white/90 px-3 py-2 shadow-sm ring-1 ring-slate-200/70 backdrop-blur">
                    <p className="truncate text-xs font-semibold text-slate-900 sm:text-sm">
                      {product.name}
                    </p>
                    <p className="text-[11px] text-slate-500">{product.brand}</p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Logo badge */}
            <div className="absolute -left-3 -top-4 hidden rounded-2xl bg-white p-3 shadow-xl ring-1 ring-slate-200 sm:block lg:-left-8">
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
        <div className="border-y border-slate-200/80 bg-white/70 backdrop-blur">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-slate-200 px-4 sm:px-6 md:grid-cols-4 md:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="px-2 py-6 text-center md:px-6">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-sm font-medium text-slate-500">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Homepage Sections */}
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
            className="flex flex-col items-start gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-6 transition hover:border-blue-300 hover:bg-blue-50/50 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-red-50 text-red-600">
                <MapPin aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <p className="font-semibold text-slate-900">Visit us</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Plot No. 45A, Khasra No. 22/7, Matiala Extension, New Delhi – 110059
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700">
              Get Directions
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </section>
    </MainLayout>
  );
}

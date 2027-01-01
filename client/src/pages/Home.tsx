import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  MapPin,
  MessageCircle,
  Phone,
  Star,
  Truck,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import Categories from "../components/home/Categories";
import FeaturedProducts from "../components/home/FeaturedProducts";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Industries from "../components/home/Industries";
import CTA from "../components/home/CTA";
import BrandMarquee from "../components/home/BrandMarquee";
import QuoteBand from "../components/home/QuoteBand";
import { products } from "@/data/products";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

const heroProducts = products.filter((product) => product.featured).slice(0, 3);
const categoryCount = new Set(products.map((product) => product.category)).size;
const brandCount = new Set(products.map((product) => product.brand)).size;

const stats = [
  { value: `${site.established}`, label: "Established" },
  { value: `${Math.floor(products.length / 50) * 50}+`, label: "Products" },
  { value: `${categoryCount}`, label: "Categories" },
  { value: `${brandCount}+`, label: "Trusted Brands" },
];

const trust = [
  { icon: BadgeCheck, text: "GST Registered" },
  { icon: Truck, text: "Delhi NCR Delivery" },
  { icon: Star, text: `${brandCount}+ Trusted Brands` },
];

const tileBg = ["bg-[#f1f0ec]", "bg-[#ecebe6]", "bg-[#f4f3ef]"];

export default function Home() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section className="surface-dark relative isolate overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-10 sm:px-6 md:pt-16 lg:min-h-[640px] lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-16">
          {/* Left Side */}
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-brand-400/30 bg-brand-400/10 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              A UNIT OF DISTRIBUTIONS
            </p>

            <h1 className="mt-6 text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-white sm:text-7xl lg:text-[5.75rem]">
              GB GOYAL <span className="text-accent">BROTHERS</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-neutral-300 sm:text-xl">
              Your One-Stop Destination for Household, Storage, Kitchen &amp;
              Utility Products.
            </p>

            <p className="mt-3 max-w-xl text-sm leading-7 text-neutral-500 sm:text-base">
              Houseware • Kitchenware • Storage Solutions • Dustbins • Ice Boxes
              • Containers • Cleaning Products
            </p>

            {/* Main actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/quote"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-brand-400 px-8 text-base font-semibold text-black shadow-[0_10px_40px_-10px_rgba(233,178,68,0.6)] transition hover:bg-brand-300"
              >
                Request Quote
                <ArrowRight aria-hidden="true" className="h-5 w-5" />
              </Link>

              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#25D366] px-8 text-base font-semibold text-white transition hover:bg-[#1ebe5b]"
              >
                <MessageCircle aria-hidden="true" className="h-5 w-5" />
                WhatsApp Us
              </a>

              <Link
                to="/products"
                className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/20 px-8 text-base font-semibold text-white transition hover:border-white"
              >
                Explore Products
              </Link>
            </div>

            <p className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-neutral-400">
              <Phone aria-hidden="true" className="h-4 w-4 text-brand-300" />
              Call us:
              <a href={site.phoneHref} className="font-semibold text-white hover:text-brand-300">
                {site.phoneDisplay}
              </a>
              <span aria-hidden="true">·</span>
              <a href={site.phone2Href} className="font-semibold text-white hover:text-brand-300">
                {site.phone2Display}
              </a>
            </p>

            {/* Trust row */}
            <ul className="mt-8 flex flex-wrap gap-2">
              {trust.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className="inline-flex items-center gap-2 rounded-full bg-white/[0.05] px-3.5 py-2 text-sm text-neutral-200 ring-1 ring-white/10"
                  >
                    <Icon aria-hidden="true" className="h-4 w-4 text-brand-300" />
                    {item.text}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Right Side */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {heroProducts.map((product, index) => (
                <Link
                  key={product.id}
                  to={`/products/${product.id}`}
                  className={`group relative overflow-hidden rounded-3xl ${tileBg[index]} ring-1 ring-white/10 ${
                    index === 0 ? "row-span-2" : ""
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
                      index === 0 ? "h-full min-h-[300px] sm:min-h-[440px]" : "aspect-square"
                    }`}
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-2xl bg-black/80 px-3 py-2 backdrop-blur">
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-white sm:text-sm">{product.name}</p>
                      <p className="text-[11px] text-brand-300">{product.brand}</p>
                    </div>
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0 text-neutral-400 transition group-hover:text-white" />
                  </div>
                </Link>
              ))}
            </div>

            {/* Logo badge */}
            <div className="absolute -right-2 -top-5 hidden rounded-2xl bg-white p-2.5 shadow-2xl shadow-black/60 sm:block">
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
        <div className="border-t border-white/10 bg-white/[0.02]">
          <dl className="mx-auto grid max-w-7xl grid-cols-2 divide-white/10 px-4 sm:px-6 md:grid-cols-4 md:divide-x">
            {stats.map((stat) => (
              <div key={stat.label} className="px-4 py-6 text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-accent text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
                  {stat.value}
                </dd>
                <dd className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Homepage Sections */}
      <FeaturedProducts />
      <BrandMarquee />
      <Categories />
      <QuoteBand />
      <WhyChooseUs />
      <Industries />
      <CTA />

      {/* Visit us strip */}
      <section className="surface-dark pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-start gap-4 rounded-3xl bg-[#141414] p-6 ring-1 ring-white/10 transition hover:ring-brand-400/60 sm:flex-row sm:items-center sm:justify-between sm:p-8"
          >
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-400/10 text-brand-300">
                <MapPin aria-hidden="true" className="h-6 w-6" />
              </span>
              <div>
                <p className="text-lg font-semibold text-white">Visit us</p>
                <p className="mt-1 text-sm leading-6 text-neutral-400">
                  Plot No. 45A, Khasra No. 22/7, Matiala Extension, New Delhi – 110059
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-brand-400 px-5 py-2.5 text-sm font-semibold text-black transition group-hover:bg-brand-300">
              Get Directions
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </a>
        </div>
      </section>
    </MainLayout>
  );
}

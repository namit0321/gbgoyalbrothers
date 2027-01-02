import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, BadgeCheck, Boxes, Tag, Truck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import HeroSlider, { type Slide } from "../components/store/HeroSlider";
import TrendingTabs, { type TrendingTab } from "../components/store/TrendingTabs";
import BrandTicker from "../components/store/BrandTicker";
import NumbersBand from "../components/store/NumbersBand";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { brandNames, site } from "@/lib/site";
import { categoryList, thumbOf } from "@/lib/catalog";
import { categoryPath } from "@/lib/seo";
import { cn } from "@/lib/utils";

const byId = (id: number) => products.find((product) => product.id === id);
const pick = (list: Product[], count: number) => [
  ...list.filter((product) => product.featured),
  ...list.filter((product) => !product.featured),
].slice(0, count);

const dustbins = products.filter((product) => product.category === "Dustbins");
const kolorr = products.filter((product) => product.brand === "Kolorr");

const firstImage = (category: string) =>
  (pick(products.filter((product) => product.category === category), 1)[0] ?? products[0]).image;

const slides: Slide[] = [
  {
    eyebrow: "New arrivals",
    title: "Kolorr",
    text: "Thermosteel bottles, lunch boxes and Active and Kids bottles, now at Goyal Brothers.",
    image: byId(2023)?.image ?? kolorr[0].image,
    imageAlt: "Kolorr Thunder+ thermosteel bottles",
    href: "/products?brand=Kolorr",
    tone: "dark",
  },
  {
    eyebrow: "Best sellers",
    title: "Dustbins",
    text: "Commercial and household dustbins, pedal bins, swing bins and waste management solutions.",
    image: pick(dustbins, 1)[0].image,
    imageAlt: "Dustbin",
    href: categoryPath("Dustbins"),
    tone: "light",
  },
  {
    eyebrow: "Everyday essentials",
    title: "Lunch boxes",
    text: "Insulated lunch boxes with steel inner and premium food storage solutions.",
    image: byId(2008)?.image ?? firstImage("Lunch Boxes"),
    imageAlt: "Lunch box set",
    href: categoryPath("Lunch Boxes"),
    tone: "light",
  },
];

// Figures worked out from the catalogue, so they stay true as it changes
const figures = [
  { value: `${Math.floor(products.length / 100) * 100}+`, label: "Products" },
  { value: `${categoryList.length}`, label: "Categories" },
  { value: `${brandNames.length}+`, label: "Brands" },
  { value: `${site.established}`, label: "Since" },
];

const tiles = [
  "Dustbins",
  "Lunch Boxes",
  "Steel Bottles & Flasks",
  "Fridge Bottles",
  "Storage Containers",
  "Kitchenware",
  "Ice Boxes",
  "Drawers & Racks",
];

const features = [
  { icon: Truck, title: "Delhi NCR delivery", text: "Supply across Delhi NCR" },
  { icon: Boxes, title: "Bulk & wholesale", text: "For shops, offices and institutions" },
  { icon: Tag, title: "12+ brands", text: "Aristo, Nakoda, Kolorr and more" },
  { icon: BadgeCheck, title: "GST registered", text: "Trusted since 2011" },
];

const byCategory = (category: string) => products.filter((product) => product.category === category);

const trending: TrendingTab[] = [
  { label: "Dustbins", href: categoryPath("Dustbins"), products: pick(dustbins, 8) },
  { label: "Lunch boxes", href: categoryPath("Lunch Boxes"), products: pick(byCategory("Lunch Boxes"), 8) },
  { label: "Fridge bottles", href: categoryPath("Fridge Bottles"), products: pick(byCategory("Fridge Bottles"), 8) },
  { label: "Ice boxes", href: categoryPath("Ice Boxes"), products: pick(byCategory("Ice Boxes"), 8) },
].filter((tab) => tab.products.length > 0);

const steps = [
  { title: "Add to quote", text: "Pick the products you need and set a quantity for each." },
  { title: "Send on WhatsApp", text: "Your whole list goes to us in one message." },
  { title: "Get your prices", text: "We reply with wholesale prices and availability." },
];

export default function Home() {
  return (
    <MainLayout>
      <h1 className="sr-only">
        Goyal Brothers: Household, Storage, Kitchen &amp; Utility Products
      </h1>
      <HeroSlider slides={slides} />
      <BrandTicker />

      {/* A short statement, set large like a fashion lookbook */}
      <section className="bg-paper py-16 md:py-24">
        <div data-reveal className="mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="eyebrow text-clay">Goyal Brothers · since {site.established}</p>
          <p className="font-display mt-6 text-[34px] leading-[1.12] text-ink text-balance sm:text-[48px] lg:text-[60px]">
            Everyday essentials for the home, <em>chosen with care</em> and supplied wholesale across{" "}
            <em>Delhi NCR</em>.
          </p>
          <Link
            to="/about"
            className="link-draw mt-8 inline-block text-[11px] font-medium uppercase tracking-[0.26em] text-ink"
          >
            Our story
          </Link>
        </div>
      </section>

      {/* Shop by category: one large tile beside smaller ones */}
      <section className="bg-paper pb-14 md:pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-reveal className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-clay">The collection</p>
              <h2 className="font-display mt-3 text-[44px] leading-none text-ink sm:text-[60px]">
                Shop by <em>category</em>
              </h2>
            </div>
            <Link
              to="/products"
              className="link-draw group hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-ink sm:inline-flex"
            >
              All products
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-5 md:overflow-visible md:px-0">
            {tiles.map((category, i) => {
              const big = i === 0;
              return (
                <Link
                  key={category}
                  to={categoryPath(category)}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: `${(i % 4) * 80}ms` }}
                  className={cn(
                    "group relative flex w-[66%] shrink-0 snap-start flex-col overflow-hidden bg-tile md:w-auto",
                    big && "md:col-span-2 md:row-span-2"
                  )}
                >
                  <img
                    src={thumbOf(firstImage(category))}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={big ? 720 : 360}
                    height={big ? 900 : 450}
                    className={cn(
                      "w-full object-contain mix-blend-multiply transition duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105",
                      big ? "aspect-[4/5] p-10 md:aspect-auto md:h-full md:p-16" : "aspect-[4/5] p-8"
                    )}
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 md:p-6">
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-clay">
                        Aisle {String(i + 1).padStart(2, "0")}
                      </p>
                      <p className={cn("font-display mt-1.5 leading-[1.02] text-ink", big ? "text-[34px] md:text-[52px]" : "text-[24px]")}>
                        {category}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/20 bg-paper/70 text-ink backdrop-blur transition duration-500 group-hover:bg-ink group-hover:text-paper">
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
            <Link
              to="/products"
              data-reveal
              className="grain group flex w-[66%] shrink-0 snap-start flex-col justify-between bg-ink p-6 text-paper md:w-auto"
            >
              <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-[#c9b69f]">
                {categoryList.length} aisles
              </p>
              <div className="mt-24 md:mt-0">
                <p className="font-display text-[32px] leading-[1.02]">
                  All <em>categories</em>
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em]">
                  <span className="link-draw">Browse all</span>
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <TrendingTabs tabs={trending} />

      {/* Two banners */}
      <section className="bg-paper pb-14 md:pb-20">
        <div data-reveal className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-2 md:gap-6">
          <Link to="/quote" className="group flex min-h-[360px] flex-col">
            {/* Striped shop awning over the banner */}
            <div aria-hidden="true" className="awning" />
            <div aria-hidden="true" className="awning-edge relative z-10" />
            <div className="grain -mt-[14px] flex flex-1 flex-col justify-end bg-ink p-8 pt-14 text-paper sm:p-12 sm:pt-16">
              <p className="eyebrow text-[#c9b69f]">Buying in bulk?</p>
              <p className="font-display mt-4 text-[60px] leading-[0.9] sm:text-[84px]">
                Get a <em>quote</em>
              </p>
              <span className="mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em]">
                <span className="link-draw">Send your list</span>
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </div>
          </Link>

          <Link
            to={categoryPath("School Bottles")}
            className="group relative flex min-h-[360px] flex-col justify-end overflow-hidden bg-sand p-8 text-ink sm:p-12"
          >
            <img
              src={thumbOf(firstImage("School Bottles"))}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute right-0 top-0 h-full w-1/2 object-contain p-6 mix-blend-multiply transition duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
            />
            <p className="eyebrow relative text-clay">Back to school</p>
            <p className="font-display relative mt-4 text-[60px] leading-[0.9] sm:text-[84px]">
              Kids
              <br />
              <em>bottles</em>
            </p>
            <span className="relative mt-8 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em]">
              <span className="link-draw">Shop now</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      {/* How ordering works */}
      <section className="border-t border-ink/10 bg-paper py-14 md:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div data-reveal className="max-w-xl">
            <p className="eyebrow text-clay">Ordering in bulk</p>
            <h2 className="font-display mt-3 text-[44px] leading-none text-ink sm:text-[60px]">
              How it <em>works</em>
            </h2>
          </div>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-8">
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
                className="border-t border-ink pt-6"
              >
                <span aria-hidden="true" className="font-display numeral-outline text-[88px] leading-none text-ink">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="font-display mt-4 text-[28px] leading-tight text-ink">{step.title}</p>
                <p className="mt-2 max-w-xs text-sm leading-6 text-neutral-600">{step.text}</p>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-12">
            <Link
              to="/products"
              className="group inline-flex h-12 items-center gap-3 bg-ink px-9 text-[11px] font-medium uppercase tracking-[0.26em] text-paper transition-colors hover:bg-black"
            >
              Start your quote list
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      <NumbersBand figures={figures} />

      {/* Shop by brand, as a line of names */}
      <section className="bg-paper py-14 md:py-20">
        <div data-reveal className="mx-auto max-w-6xl px-5 text-center sm:px-8">
          <p className="eyebrow text-clay">The brands we carry</p>
          <ul className="mt-8 flex flex-wrap items-baseline justify-center gap-x-3 gap-y-3 sm:gap-x-5">
            {brandNames.map((brand, i) => (
              <li key={brand} className="flex items-baseline gap-3 sm:gap-5">
                <Link
                  to={`/products?brand=${encodeURIComponent(brand)}`}
                  className="font-display text-[34px] leading-none text-ink transition-colors duration-300 hover:italic hover:text-clay sm:text-[52px]"
                >
                  {brand}
                </Link>
                {i < brandNames.length - 1 && (
                  <span aria-hidden="true" className="text-sm text-clay">
                    ✦
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Why buy from us */}
      <section className="border-t border-ink/10 bg-tile">
        <div data-reveal className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 sm:px-8 md:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col items-center gap-3 text-center">
                <Icon aria-hidden="true" className="h-5 w-5 text-clay" strokeWidth={1.3} />
                <p className="font-display text-xl text-ink">{item.title}</p>
                <p className="text-xs text-neutral-600">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </MainLayout>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Boxes, Tag, Truck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import HeroSlider, { type Slide } from "../components/store/HeroSlider";
import ProductRail from "../components/store/ProductRail";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { brandNames } from "@/lib/site";
import { thumbOf } from "@/lib/catalog";
import { categoryPath } from "@/lib/seo";

const byId = (id: number) => products.find((product) => product.id === id);
const pick = (list: Product[], count: number) => [
  ...list.filter((product) => product.featured),
  ...list.filter((product) => !product.featured),
].slice(0, count);

const dustbins = products.filter((product) => product.category === "Dustbins");
const kolorr = products.filter((product) => product.brand === "Kolorr");
const storage = products.filter(
  (product) => product.category === "Storage Containers" || product.category === "Kitchenware"
);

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

export default function Home() {
  return (
    <MainLayout>
      <h1 className="sr-only">
        Goyal Brothers: Household, Storage, Kitchen &amp; Utility Products
      </h1>
      <HeroSlider slides={slides} />

      {/* Shop by category */}
      <section className="bg-white pt-14 md:pt-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-black uppercase tracking-[-0.01em] text-black sm:text-3xl">Shop by category</h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-black underline-offset-4 hover:underline"
            >
              All products
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-5 mt-7 flex snap-x gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
            {tiles.map((category) => (
              <Link
                key={category}
                to={categoryPath(category)}
                className="group relative block w-[42%] shrink-0 snap-start overflow-hidden bg-[#f3f3f3] sm:w-auto"
              >
                <img
                  src={thumbOf(firstImage(category))}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  width={360}
                  height={450}
                  className="aspect-[4/5] w-full object-contain p-6 mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/70 to-transparent px-4 pb-4 pt-12">
                  <span className="text-sm font-black uppercase leading-tight tracking-[0.04em] text-white sm:text-base">
                    {category}
                  </span>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-white transition group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ProductRail
        title="Best sellers"
        subtitle="Our most asked-for dustbins"
        href={categoryPath("Dustbins")}
        products={pick(dustbins, 10)}
      />

      {/* Two banners */}
      <section className="bg-white pb-4">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-2">
          <Link to="/quote" className="group flex min-h-[260px] flex-col justify-end bg-black p-8 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-neutral-400">Buying in bulk?</p>
            <p className="mt-2 text-4xl font-black uppercase leading-[0.95] tracking-[-0.02em] sm:text-5xl">
              Get a quote
            </p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]">
              Send your list
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>

          <Link
            to={categoryPath("School Bottles")}
            className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden bg-[#efefef] p-8 text-black"
          >
            <img
              src={thumbOf(firstImage("School Bottles"))}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute right-0 top-0 h-full w-1/2 object-contain p-4 mix-blend-multiply transition duration-500 group-hover:scale-105"
            />
            <p className="relative text-xs font-semibold uppercase tracking-[0.3em] text-neutral-500">Back to school</p>
            <p className="relative mt-2 text-4xl font-black uppercase leading-[0.95] tracking-[-0.02em] sm:text-5xl">
              Kids
              <br />
              bottles
            </p>
            <span className="relative mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em]">
              Shop now
              <ArrowRight aria-hidden="true" className="h-4 w-4 transition group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>

      <ProductRail
        title="New arrivals: Kolorr"
        subtitle="Thermosteel, lunch boxes, Active and Kids bottles"
        href="/products?brand=Kolorr"
        products={pick(kolorr, 12)}
      />

      <ProductRail
        title="Storage & kitchen"
        href={categoryPath("Storage Containers")}
        products={pick(storage, 10)}
      />

      {/* Shop by brand */}
      <section className="bg-white py-12 md:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 className="text-2xl font-black uppercase tracking-[-0.01em] text-black sm:text-3xl">Shop by brand</h2>
          <div className="mt-7 grid grid-cols-2 border-l border-t border-neutral-200 sm:grid-cols-3 lg:grid-cols-6">
            {brandNames.map((brand) => (
              <Link
                key={brand}
                to={`/products?brand=${encodeURIComponent(brand)}`}
                className="flex h-20 items-center justify-center border-b border-r border-neutral-200 px-3 text-center text-sm font-black uppercase tracking-[0.12em] text-black transition hover:bg-black hover:text-white"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why buy from us */}
      <section className="border-t border-neutral-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-8 px-5 py-10 sm:px-8 md:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="flex flex-col items-center gap-2 text-center">
                <Icon aria-hidden="true" className="h-6 w-6 text-black" strokeWidth={1.6} />
                <p className="text-xs font-black uppercase tracking-[0.15em] text-black">{item.title}</p>
                <p className="text-xs text-neutral-500">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    </MainLayout>
  );
}

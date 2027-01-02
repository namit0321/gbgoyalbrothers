import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Boxes, Tag, Truck } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import HeroSlider, { type Slide } from "../components/store/HeroSlider";
import ProductRail from "../components/store/ProductRail";
import BrandTicker from "../components/store/BrandTicker";
import TheEdit, { type EditPick } from "../components/store/TheEdit";
import NumbersBand from "../components/store/NumbersBand";
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { brandNames, site } from "@/lib/site";
import { categoryList, thumbOf } from "@/lib/catalog";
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

const picks: EditPick[] = [
  {
    eyebrow: "Kolorr thermosteel",
    title: "Hot or cold, all day",
    image: thumbOf(byId(2023)?.image ?? kolorr[0].image),
    href: categoryPath("Steel Bottles & Flasks"),
    tone: "tile",
  },
  {
    eyebrow: "Lunch boxes",
    title: "Packed for the day",
    image: thumbOf(byId(2008)?.image ?? firstImage("Lunch Boxes")),
    href: categoryPath("Lunch Boxes"),
    tone: "sand",
  },
  {
    eyebrow: "Fridge bottles",
    title: "Chilled, in colour",
    image: thumbOf(firstImage("Fridge Bottles")),
    href: categoryPath("Fridge Bottles"),
    tone: "tile",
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

export default function Home() {
  return (
    <MainLayout>
      <h1 className="sr-only">
        Goyal Brothers: Household, Storage, Kitchen &amp; Utility Products
      </h1>
      <HeroSlider slides={slides} />
      <BrandTicker />

      {/* Shop by category */}
      <section className="bg-paper pt-20 md:pt-28">
        <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-clay">The collection</p>
              <h2 className="font-display mt-3 text-[40px] leading-none text-ink sm:text-[52px]">
                Shop by <em>category</em>
              </h2>
            </div>
            <Link
              to="/products"
              className="link-draw group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-ink"
            >
              All products
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-5 mt-10 flex snap-x gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-6 sm:overflow-visible sm:px-0">
            {tiles.map((category, i) => (
              <Link
                key={category}
                to={categoryPath(category)}
                className="group block w-[58%] shrink-0 snap-start sm:w-auto"
              >
                <div className="overflow-hidden bg-tile">
                  <img
                    src={thumbOf(firstImage(category))}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={360}
                    height={450}
                    className="aspect-[4/5] w-full object-contain p-8 mix-blend-multiply transition duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3 border-b border-ink/10 pb-3 transition-colors duration-300 group-hover:border-ink">
                  <span className="font-display text-[22px] leading-tight text-ink sm:text-2xl">{category}</span>
                  <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-clay">
                    Aisle {String(i + 1).padStart(2, "0")}
                  </span>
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

      <TheEdit picks={picks} />

      {/* Two banners */}
      <section className="bg-paper pb-4">
        <div data-reveal className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-8 md:grid-cols-2 md:gap-6">
          <Link to="/quote" className="group flex min-h-[340px] flex-col">
            {/* Striped shop awning over the banner */}
            <div aria-hidden="true" className="awning" />
            <div aria-hidden="true" className="awning-edge relative z-10" />
            <div className="grain -mt-[14px] flex flex-1 flex-col justify-end bg-ink p-8 pt-14 text-paper sm:p-12 sm:pt-16">
            <p className="eyebrow text-[#c9b69f]">Buying in bulk?</p>
            <p className="font-display mt-4 text-[56px] leading-[0.92] sm:text-[72px]">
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
            className="group relative flex min-h-[340px] flex-col justify-end overflow-hidden bg-sand p-8 text-ink sm:p-12"
          >
            <img
              src={thumbOf(firstImage("School Bottles"))}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute right-0 top-0 h-full w-1/2 object-contain p-6 mix-blend-multiply transition duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
            />
            <p className="eyebrow relative text-clay">Back to school</p>
            <p className="font-display relative mt-4 text-[56px] leading-[0.92] sm:text-[72px]">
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

      <NumbersBand figures={figures} />

      {/* Shop by brand */}
      <section className="bg-paper py-16 md:py-24">
        <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
          <p className="eyebrow text-clay">The brands we carry</p>
          <h2 className="font-display mt-3 text-[40px] leading-none text-ink sm:text-[52px]">
            Shop by <em>brand</em>
          </h2>
          <div className="mt-10 grid grid-cols-2 border-l border-t border-ink/10 sm:grid-cols-3 lg:grid-cols-6">
            {brandNames.map((brand) => (
              <Link
                key={brand}
                to={`/products?brand=${encodeURIComponent(brand)}`}
                className="font-display flex h-24 items-center justify-center border-b border-r border-ink/10 px-3 text-center text-[22px] text-ink transition-colors duration-500 hover:bg-ink hover:text-paper"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why buy from us */}
      <section className="border-t border-ink/10 bg-tile">
        <div data-reveal className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-14 sm:px-8 md:grid-cols-4">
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

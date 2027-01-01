import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SectionHeading from "../common/SectionHeading";
import { products } from "@/data/products";
import { tileTints } from "@/lib/site";
import { categoryPath } from "@/lib/seo";

const categories = [
  {
    icon: "🪣",
    title: "Buckets & Mugs",
    description:
      "Premium plastic buckets, mugs and bathroom essentials for household and commercial use.",
  },
  {
    icon: "🗑️",
    title: "Dustbins",
    description:
      "Commercial and household dustbins, pedal bins, swing bins and waste management solutions.",
  },
  {
    icon: "🧳",
    title: "Packing Containers",
    description:
      "Heavy-duty plastic packing containers for storage, logistics and commercial applications.",
  },
  {
    icon: "📦",
    title: "Storage Containers",
    description:
      "Food storage containers, utility boxes and plastic storage solutions for every need.",
  },
  {
    icon: "🍱",
    title: "Lunch Boxes",
    description:
      "Insulated lunch boxes with steel inner and premium food storage solutions.",
  },
  {
  icon: "🥤",
  title: "Fridge Bottles",
  description:
    "Plastic water bottles, fridge bottles and reusable everyday hydration solutions.",
},
{
  icon: "🎒",
  title: "School Bottles",
  description:
    "Kids water bottles, school bottles, sippers and leak-proof hydration bottles.",
},
{
  icon: "🌡️",
  title: "Steel Bottles & Flasks",
  description:
    "Premium stainless steel bottles, insulated bottles, vacuum flasks and thermal drinkware.",
},
  {
    icon: "🍽️",
    title: "Kitchenware",
    description:
      "Casseroles, trays, bowls, jugs, shakers and premium kitchen accessories.",
  },
  {
    icon: "🛒",
    title: "Shopping & Laundry Baskets",
    description:
      "Shopping baskets and laundry baskets for home, retail stores and commercial use.",
  },
  {
    icon: "🧺",
    title: "Utility Baskets",
    description:
      "Multi-purpose plastic baskets for storage, organization and daily household use.",
  },
  {
    icon: "🪑",
    title: "Stools & Patla",
    description:
      "Plastic stools and bathroom patlas designed for strength and durability.",
  },
  {
    icon: "🗄️",
    title: "Drawers & Racks",
    description:
      "Plastic drawers, storage racks and organizers for home and office.",
  },
  {
    icon: "🛁",
    title: "Bathroom Accessories",
    description:
      "Soap cases, soap dispensers and essential bathroom utility products.",
  },
  {
  icon: "🧹",
  title: "Cleaning",
  description:
    "Cleaning brushes, dustpans, floor cleaning accessories and household cleaning essentials.",
},
  {
    icon: "🌶️",
    title: "Masala & Dry Fruit Boxes",
    description:
      "Masala boxes, dry fruit containers, candy boxes and thread boxes.",
  },
  {
    icon: "🧴",
    title: "Multi Utility Stands",
    description:
      "Multi-purpose stands and organizers for bathrooms, kitchens and homes.",
  },
  {
    icon: "🥣",
    title: "Borosilicate Glassware",
    description:
      "Premium borosilicate glass kitchenware, storage containers, lunch boxes and cookware for modern kitchens.",
  },
{
  icon: "🍴",
  title: "Cutlery & Kitchen Tools",
  description:
    "Premium cutlery, kitchen tools, serving accessories and cooking essentials for everyday use.",
},
{
  icon: "🧸",
  title: "Kids Series",
  description:
    "Kids chairs, baby stools, piggy banks and children's utility products.",
},

{
  icon: "🛢️",
  title: "Drums",
  description:
    "Heavy-duty plastic storage drums with lids for household and commercial use.",
},

{
  icon: "🪴",
  title: "Planters",
  description:
    "Decorative plastic planters and flower pots for homes, offices and gardens.",
},

{
  icon: "🧊",
  title: "Ice Boxes",
  description:
    "Insulated ice boxes and coolers for travel, outdoor activities and commercial applications.",
},
{
  icon: "🗃️",
  title: "Crates",
  description:
    "Commercial plastic crates for dairy, beverages, agriculture, logistics, warehousing and industrial applications.",
},
];

const productCounts = products.reduce<Record<string, number>>((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1;
  return counts;
}, {});

export default function Categories() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            align="left"
            eyebrow="OUR PRODUCTS"
            title="Product Categories"
            description="Discover our extensive range of household, commercial, kitchenware and borosilicate glass products designed to meet every requirement."
          />

          <Link
            to="/products"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-neutral-300 px-5 py-2.5 text-sm font-semibold text-black transition hover:border-black group-hover:bg-black hover:text-black"
          >
            View all products
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => {
            const count = productCounts[category.title] ?? 0;

            return (
              <Link
                key={category.title}
                to={categoryPath(category.title)}
                className={`group relative flex h-full flex-col overflow-hidden rounded-none ${tileTints[index % tileTints.length]} p-5 ring-1 ring-neutral-200 transition-all duration-300 hover:-translate-y-1 hover:ring-black hover:shadow-[0_24px_50px_-20px_rgba(10,10,10,0.35)] sm:p-6`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 items-center justify-center rounded-none bg-neutral-100 text-3xl ring-1 ring-neutral-200 shadow-sm transition duration-300 group-hover:rotate-[-6deg] group-hover:scale-110"
                  >
                    {category.icon}
                  </span>

                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition group-hover:bg-black group-hover:text-white">
                    <ArrowRight aria-hidden="true" className="h-4 w-4 -rotate-45 transition group-hover:rotate-0" />
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-normal leading-snug text-black sm:text-xl">
                  {category.title}
                </h3>

                <p className="mt-2 line-clamp-2 flex-1 text-sm leading-6 text-neutral-500">
                  {category.description}
                </p>

                {count > 0 && (
                  <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-neutral-500">
                    {count} items
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

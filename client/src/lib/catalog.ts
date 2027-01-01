import { products } from "@/data/products";
import type { Product } from "@/types/product";

// The order categories are shown in. Any category that exists in the product
// list but is missing here is added at the end, so no product is left out.
const preferredOrder = [
  "Buckets & Mugs",
  "Dustbins",
  "Packing Containers",
  "Storage Containers",
  "Lunch Boxes",
  "Fridge Bottles",
  "School Bottles",
  "Steel Bottles & Flasks",
  "Bottles & Flasks",
  "Kitchenware",
  "Shopping & Laundry Baskets",
  "Utility Baskets",
  "Stools & Patla",
  "Drawers & Racks",
  "Bathroom Accessories",
  "Cleaning",
  "Masala & Dry Fruit Boxes",
  "Multi Utility Stands",
  "Borosilicate Glassware",
  "Cutlery & Kitchen Tools",
  "Kids Series",
  "Drums",
  "Planters",
  "Ice Boxes",
  "Crates",
];

const inData = new Set(products.map((product) => product.category));

export const categoryList = [
  ...preferredOrder.filter((category) => inData.has(category)),
  ...[...inData].filter((category) => !preferredOrder.includes(category)),
];

export const brandList = [...new Set(products.map((product) => product.brand))].sort(
  (a, b) => a.localeCompare(b)
);

export function countBy(items: Product[], key: "category" | "brand") {
  return items.reduce<Record<string, number>>((counts, item) => {
    counts[item[key]] = (counts[item[key]] ?? 0) + 1;
    return counts;
  }, {});
}

export function quoteHref(product: Product) {
  return `/quote?product=${encodeURIComponent(product.name)}&brand=${encodeURIComponent(
    product.brand
  )}&category=${encodeURIComponent(product.category)}`;
}

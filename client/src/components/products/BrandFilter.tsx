import { products } from "@/data/products";

const brands = [
  "All",
  ...new Set(products.map((product) => product.brand)),
];

interface Props {
  selected: string;
  onSelect: (value: string) => void;
  available?: Set<string>;
}

export default function BrandFilter({ selected, onSelect, available }: Props) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
      {brands.map((brand) => {
        const active = selected === brand;
        const disabled = brand !== "All" && available !== undefined && !available.has(brand);

        return (
          <button
            key={brand}
            type="button"
            aria-pressed={active}
            disabled={disabled}
            onClick={() => onSelect(brand)}
            className={`shrink-0 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
              active
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50"
            }`}
          >
            {brand}
          </button>
        );
      })}
    </div>
  );
}

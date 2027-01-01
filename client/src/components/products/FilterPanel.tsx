import { Check } from "lucide-react";
import { brandList, categoryList } from "@/lib/catalog";
import { cn } from "@/lib/utils";

interface FilterPanelProps {
  category: string;
  onCategory: (value: string) => void;
  categoryCounts: Record<string, number>;
  totalCount: number;
  brands: string[];
  onToggleBrand: (value: string) => void;
  onClearBrands: () => void;
  brandCounts: Record<string, number>;
}

export default function FilterPanel({
  category,
  onCategory,
  categoryCounts,
  totalCount,
  brands,
  onToggleBrand,
  onClearBrands,
  brandCounts,
}: FilterPanelProps) {
  const categories = ["All", ...categoryList];

  return (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
          Category
        </h2>

        <ul className="mt-3 space-y-0.5">
          {categories.map((item) => {
            const active = category === item;
            const count = item === "All" ? totalCount : categoryCounts[item] ?? 0;

            return (
              <li key={item}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategory(item)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-sm transition",
                    active
                      ? "bg-neutral-950 font-semibold text-white"
                      : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"
                  )}
                >
                  <span className="truncate">{item === "All" ? "All products" : item}</span>
                  <span
                    className={cn(
                      "shrink-0 text-xs tabular-nums",
                      active ? "text-neutral-300" : "text-neutral-400"
                    )}
                  >
                    {count}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Brands */}
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
            Brand
          </h2>
          {brands.length > 0 && (
            <button
              type="button"
              onClick={onClearBrands}
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              Clear
            </button>
          )}
        </div>

        <ul className="mt-3 space-y-0.5">
          {brandList.map((brand) => {
            const checked = brands.includes(brand);
            const count = brandCounts[brand] ?? 0;
            const disabled = count === 0 && !checked;

            return (
              <li key={brand}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  disabled={disabled}
                  onClick={() => onToggleBrand(brand)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-neutral-700 transition hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition",
                      checked
                        ? "border-neutral-950 bg-neutral-950 text-white"
                        : "border-neutral-300 bg-white"
                    )}
                  >
                    {checked && <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className={cn("flex-1 truncate", checked && "font-semibold text-neutral-950")}>
                    {brand}
                  </span>
                  <span className="text-xs tabular-nums text-neutral-400">{count}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

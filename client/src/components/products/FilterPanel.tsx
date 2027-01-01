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
        <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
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
                      ? "bg-brand-400 font-semibold text-black"
                      : "text-neutral-300 hover:bg-white/5 hover:text-white"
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
          <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
            Brand
          </h2>
          {brands.length > 0 && (
            <button
              type="button"
              onClick={onClearBrands}
              className="text-xs font-semibold text-brand-300 hover:underline"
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
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm text-neutral-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent"
                >
                  <span
                    className={cn(
                      "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition",
                      checked
                        ? "border-white/40 bg-brand-400 text-black"
                        : "border-white/15 bg-[#141414]"
                    )}
                  >
                    {checked && <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span className={cn("flex-1 truncate", checked && "font-semibold text-white")}>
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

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
        <h2 className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
          Category
        </h2>

        <ul className="mt-4">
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
                    "group flex w-full items-center justify-between gap-3 border-b border-ink/[0.06] py-2.5 text-left text-sm transition",
                    active
                      ? "font-display text-[22px] leading-none text-ink"
                      : "text-neutral-600 hover:translate-x-1 hover:text-ink"
                  )}
                >
                  <span className="truncate">{item === "All" ? "All products" : item}</span>
                  <span
                    className={cn(
                      "shrink-0 text-xs tabular-nums",
                      active ? "font-sans text-clay" : "text-neutral-400"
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
          <h2 className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
            Brand
          </h2>
          {brands.length > 0 && (
            <button
              type="button"
              onClick={onClearBrands}
              className="link-draw text-[10px] font-medium uppercase tracking-[0.22em] text-ink"
            >
              Clear
            </button>
          )}
        </div>

        <ul className="mt-4">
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
                  className="flex w-full items-center gap-3 py-2 text-left text-sm text-neutral-600 transition hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <span
                    className={cn(
                      "flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-none border transition",
                      checked
                        ? "border-ink bg-ink text-paper"
                        : "border-ink/30 bg-transparent"
                    )}
                  >
                    {checked && <Check aria-hidden="true" className="h-2.5 w-2.5" strokeWidth={3} />}
                  </span>
                  <span className={cn("flex-1 truncate", checked && "text-ink")}>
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

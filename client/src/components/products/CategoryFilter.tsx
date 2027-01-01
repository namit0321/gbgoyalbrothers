import { categoryList } from "@/lib/catalog";

const categories = ["All", ...categoryList];

interface Props {
  selected: string;
  onSelect: (value: string) => void;
  counts?: Record<string, number>;
}

export default function CategoryFilter({ selected, onSelect, counts }: Props) {
  return (
    <div className="relative">
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
        {categories.map((category) => {
          const active = selected === category;
          const count = counts?.[category];

          return (
            <button
              key={category}
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(category)}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-medium transition-colors ${
                active
                  ? "border-brand-400 bg-brand-400 text-black"
                  : "border-white/15 bg-white/[0.03] text-neutral-300 hover:border-brand-400 hover:text-brand-300"
              }`}
            >
              {category}
              {count !== undefined && (
                <span
                  className={`rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${
                    active ? "bg-black/15 text-black" : "bg-white/10 text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

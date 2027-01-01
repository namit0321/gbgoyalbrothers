const categories = [
  "All",
  "Buckets & Mugs",
  "Dustbins",
  "Packing Containers",
  "Storage Containers",
  "Lunch Boxes",

  "Fridge Bottles",
  "School Bottles",
  "Steel Bottles & Flasks",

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
                  ? "border-neutral-950 bg-neutral-950 text-white shadow-sm shadow-neutral-950/15"
                  : "border-neutral-200 bg-white text-neutral-700 hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
              }`}
            >
              {category}
              {count !== undefined && (
                <span
                  className={`rounded-full px-1.5 text-[11px] font-semibold tabular-nums ${
                    active ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-500"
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

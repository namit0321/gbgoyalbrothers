import { Search, X } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function ProductSearch({ value, onChange }: Props) {
  return (
    <div className="relative">
      <Search
        aria-hidden="true"
        className="pointer-events-none absolute left-1 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
        strokeWidth={1.6}
      />

      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by product name or brand..."
        aria-label="Search products"
        className="h-12 w-full rounded-none border-0 border-b border-ink/25 bg-transparent pl-8 pr-10 text-base text-ink transition placeholder:text-neutral-500 hover:border-ink/50 focus:border-ink focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />

      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full p-1 text-neutral-500 transition hover:text-ink"
        >
          <X aria-hidden="true" className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

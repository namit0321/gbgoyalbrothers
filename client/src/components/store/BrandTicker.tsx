import { Link } from "react-router-dom";
import { brandNames } from "@/lib/site";

// Slow-moving row of the brands we carry, set in the headline serif
export default function BrandTicker() {
  const row = [...brandNames, ...brandNames];

  return (
    <section aria-label="Brands we carry" className="overflow-hidden border-b border-ink/10 bg-paper py-5">
      <ul className="animate-marquee flex w-max items-center gap-10 pr-10 hover:[animation-play-state:paused]">
        {row.map((brand, index) => {
          const copy = index >= brandNames.length;
          return (
            <li key={`${brand}-${index}`} aria-hidden={copy} className="flex items-center gap-10 whitespace-nowrap">
              <Link
                to={`/products?brand=${encodeURIComponent(brand)}`}
                tabIndex={copy ? -1 : 0}
                className="font-display text-[26px] italic text-neutral-500 transition-colors duration-300 hover:text-ink sm:text-[30px]"
              >
                {brand}
              </Link>
              <span aria-hidden="true" className="text-xs text-clay">✦</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

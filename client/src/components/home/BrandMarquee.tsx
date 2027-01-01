import { brandNames } from "@/lib/site";

// A slowly scrolling row of the brands GB Goyal Brothers supplies
export default function BrandMarquee() {
  const row = [...brandNames, ...brandNames];

  return (
    <section aria-label="Brands we deal in" className="surface-cream border-b border-black/5 py-8">
      <p className="text-center text-xs font-semibold uppercase tracking-[0.25em] text-stone-500">
        Brands We Deal In
      </p>

      <div className="relative mt-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex w-max items-center gap-12 pr-12">
          {row.map((brand, index) => (
            <li
              key={`${brand}-${index}`}
              aria-hidden={index >= brandNames.length}
              className="whitespace-nowrap text-2xl font-display font-normal tracking-[-0.02em] text-stone-800 sm:text-3xl"
            >
              {brand}
              <span aria-hidden="true" className="ml-12 text-brand-500">
                ✦
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

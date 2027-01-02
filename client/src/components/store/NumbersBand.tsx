export interface Figure {
  value: string;
  label: string;
}

// Dark band with a few large figures about the business
export default function NumbersBand({ figures }: { figures: Figure[] }) {
  return (
    <section aria-label="Goyal Brothers in numbers" className="grain bg-ink text-paper">
      <dl className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 py-16 sm:px-8 md:grid-cols-4 md:py-20">
        {figures.map((figure, i) => (
          <div
            key={figure.label}
            data-reveal
            style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
            className="flex flex-col items-center text-center md:border-l md:border-paper/10 md:first:border-l-0"
          >
            <dt className="eyebrow order-last mt-3 text-[#c9b69f]">{figure.label}</dt>
            <dd className="font-display text-[56px] leading-none sm:text-[72px]">{figure.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

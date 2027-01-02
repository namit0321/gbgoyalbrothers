import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface EditPick {
  eyebrow: string;
  title: string;
  image: string;
  href: string;
  tone: "tile" | "sand";
}

// Editorial block: one large pick beside two smaller ones
export default function TheEdit({ picks }: { picks: EditPick[] }) {
  return (
    <section className="bg-paper py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div data-reveal>
          <p className="eyebrow text-clay">Our picks</p>
          <h2 className="font-display mt-3 text-[40px] leading-none text-ink sm:text-[52px]">
            The <em>edit</em>
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:grid-rows-2 md:gap-6">
          {picks.map((pick, i) => {
            const big = i === 0;
            return (
              <Link
                key={pick.title}
                to={pick.href}
                data-reveal
                style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}
                className={cn(
                  "group relative flex overflow-hidden",
                  pick.tone === "sand" ? "bg-sand" : "bg-tile",
                  big ? "min-h-[420px] md:row-span-2 md:min-h-[640px]" : "min-h-[260px] md:min-h-0"
                )}
              >
                <img
                  src={pick.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className={cn(
                    "absolute object-contain mix-blend-multiply transition-transform duration-[900ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105",
                    big ? "inset-x-0 top-0 h-[78%] w-full p-10" : "right-0 top-0 h-full w-[55%] p-6"
                  )}
                />
                <div className="relative mt-auto p-7 sm:p-9">
                  <p className="eyebrow text-clay">{pick.eyebrow}</p>
                  <p className={cn("font-display mt-3 leading-[0.95] text-ink", big ? "text-[48px] sm:text-[64px]" : "text-[36px] sm:text-[44px]")}>
                    {pick.title}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.26em] text-ink">
                    <span className="link-draw">Explore</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

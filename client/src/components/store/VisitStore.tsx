import { ArrowUpRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

// Store-front panel: striped awning, a shop sign and how to get there
export default function VisitStore() {
  return (
    <section aria-labelledby="visit-store" className="bg-paper pb-16 md:pb-24">
      <div data-reveal className="mx-auto max-w-7xl px-5 sm:px-8">
        <div aria-hidden="true" className="awning" />
        <div aria-hidden="true" className="awning-edge relative z-10" />

        <div className="grain mt-[-14px] grid gap-10 bg-ink px-6 pb-12 pt-16 text-paper sm:px-12 md:grid-cols-[1.1fr_1fr] md:items-center md:gap-16 md:pb-16 md:pt-20">
          {/* Shop sign */}
          <div className="border border-[#c9b69f]/40 p-2">
            <div className="flex flex-col items-center border border-[#c9b69f]/40 px-6 py-10 text-center sm:py-14">
              <p className="eyebrow text-[#c9b69f]">Since {site.established}</p>
              <p className="font-display mt-4 text-[44px] leading-none sm:text-[64px]">{site.name}</p>
              <p className="mt-4 text-[9px] font-medium uppercase tracking-[0.38em] text-neutral-400">{site.tagline}</p>
            </div>
          </div>

          <div>
            <p className="eyebrow text-[#c9b69f]">Come say hello</p>
            <h2 id="visit-store" className="font-display mt-3 text-[44px] leading-none sm:text-[56px]">
              Visit our <em>store</em>
            </h2>
            <address className="mt-6 text-[15px] not-italic leading-7 text-neutral-300">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <p className="mt-4 text-sm text-neutral-400">Wholesale supply across Delhi NCR.</p>

            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-12 items-center gap-3 bg-paper px-8 text-[11px] font-medium uppercase tracking-[0.26em] text-ink transition-colors hover:bg-white"
              >
                Get directions
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <div className="flex flex-col gap-1 text-[11px] font-medium uppercase tracking-[0.2em]">
                <a href={site.phoneHref} className="inline-flex items-center gap-2">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[#c9b69f]" />
                  <span className="link-draw">{site.phoneDisplay}</span>
                </a>
                <a href={site.phone2Href} className="inline-flex items-center gap-2">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[#c9b69f]" />
                  <span className="link-draw">{site.phone2Display}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

// Thin band under the banner: come to the shop, or order on WhatsApp
export default function InStoreStrip() {
  return (
    <section aria-label="Shop in person or on WhatsApp" className="border-b border-ink/10 bg-paper">
      <div className="mx-auto grid max-w-7xl divide-y divide-ink/10 px-5 sm:px-8 md:grid-cols-[1fr_auto_auto] md:divide-x md:divide-y-0">
        <p className="font-display py-5 text-center text-[22px] leading-tight text-ink md:pr-8 md:text-left">
          Shop in person or <em>order on WhatsApp</em>
        </p>
        <a
          href={site.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-3 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ink md:px-8"
        >
          <MapPin aria-hidden="true" className="h-4 w-4 text-clay" strokeWidth={1.6} />
          <span className="link-draw">Visit the store, Matiala Extension</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-3 py-4 text-[11px] font-medium uppercase tracking-[0.24em] text-ink md:pl-8"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4 text-[#1fa855]" strokeWidth={1.8} />
          <span className="link-draw">Order on WhatsApp</span>
          <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/lib/contact";

interface QuoteBandProps {
  title?: string;
  text?: string;
}

// A short call to action placed between sections
export default function QuoteBand({
  title = "Buying in bulk?",
  text = "Tell us what you need and we'll send you our best price.",
}: QuoteBandProps) {
  return (
    <section className="surface-cream py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-4 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-2xl font-semibold tracking-[-0.02em] text-white sm:text-3xl">
            {title}
          </p>
          <p className="mt-1 text-neutral-400">{text}</p>
        </div>

        <div className="flex w-full flex-wrap gap-3 md:w-auto">
          <a
            href={whatsappHref()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 text-sm font-semibold text-white transition hover:bg-[#1ebe5b] md:flex-none"
          >
            <MessageCircle aria-hidden="true" className="h-4 w-4" />
            WhatsApp Us
          </a>
          <Link
            to="/quote"
            className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand-400 px-6 text-sm font-semibold text-black transition hover:bg-brand-300 md:flex-none"
          >
            Request Quote
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

// Small floating contact pill on phones: call, WhatsApp or ask for a quote
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 lg:hidden">
      <div className="flex items-center gap-1 rounded-full bg-white/95 p-1.5 shadow-2xl shadow-black/10 ring-1 ring-neutral-200 backdrop-blur-xl">
        <a
          href={site.phoneHref}
          aria-label="Call GB Goyal Brothers"
          className="flex h-10 w-10 items-center justify-center rounded-full text-black transition hover:bg-neutral-100"
        >
          <Phone aria-hidden="true" className="h-4 w-4" />
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-10 w-10 items-center justify-center rounded-full text-[#25D366] transition hover:bg-neutral-100"
        >
          <MessageCircle aria-hidden="true" className="h-5 w-5" />
        </a>
        <Link
          to="/quote"
          className="flex h-10 items-center rounded-full bg-black px-5 text-xs font-bold uppercase tracking-[0.12em] text-white"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}

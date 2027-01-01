import { Link } from "react-router-dom";
import { MessageCircle, MessageSquareQuote, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

// Always-visible contact bar on phones, so a visitor can call, chat or ask
// for a quote from any page
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/90 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-[1fr_1fr_1.3fr] gap-2">
        <a
          href={site.phoneHref}
          className="flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-semibold text-white"
        >
          <Phone aria-hidden="true" className="h-4 w-4 text-brand-300" />
          Call
        </a>
        <a
          href={whatsappHref()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-semibold text-white"
        >
          <MessageCircle aria-hidden="true" className="h-4 w-4" />
          WhatsApp
        </a>
        <Link
          to="/quote"
          className="flex h-12 items-center justify-center gap-2 rounded-full bg-brand-400 text-sm font-semibold text-black"
        >
          <MessageSquareQuote aria-hidden="true" className="h-4 w-4" />
          Get Quote
        </Link>
      </div>
    </div>
  );
}

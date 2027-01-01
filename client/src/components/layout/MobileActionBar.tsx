import { Link } from "react-router-dom";
import { MessageCircle, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

// Small floating contact pill on phones: call, WhatsApp or ask for a quote
export default function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 lg:hidden">
      <div className="flex items-center gap-1 rounded-full bg-paper/90 p-1.5 shadow-[0_20px_50px_-20px_rgba(60,45,30,0.45)] ring-1 ring-ink/10 backdrop-blur-xl">
        <a
          href={site.phoneHref}
          aria-label="Call Goyal Brothers"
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
          className="flex h-10 items-center rounded-full bg-ink px-5 text-[10px] font-medium uppercase tracking-[0.22em] text-paper"
        >
          Get a Quote
        </Link>
      </div>
    </div>
  );
}

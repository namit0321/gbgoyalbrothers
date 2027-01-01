import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingWhatsApp() {
  const message = encodeURIComponent(
    `Hello Goyal Brothers,

I am interested in your products.

Please share your catalogue and price list.

Thank you.`
  );

  return (
    <a
      href={`https://wa.me/${site.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Goyal Brothers on WhatsApp"
      className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-paper/90 text-ink shadow-[0_16px_40px_-18px_rgba(60,45,30,0.5)] ring-1 ring-ink/10 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:ring-ink/40"
    >
      <span aria-hidden="true" className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.22em] text-paper opacity-0 transition duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
        WhatsApp
      </span>
      <MessageCircle aria-hidden="true" className="h-5 w-5 text-[#1fa855]" strokeWidth={1.8} />
    </a>
  );
}

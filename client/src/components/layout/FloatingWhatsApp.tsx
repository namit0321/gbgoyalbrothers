import { MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingWhatsApp() {
  const message = encodeURIComponent(
    `Hello GB Goyal Brothers,

I am interested in your products.

Please share your catalogue and price list.

Thank you.`
  );

  return (
    <a
      href={`https://wa.me/${site.whatsappNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GB Goyal Brothers on WhatsApp"
      className="relative flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-sm font-semibold text-white shadow-xl shadow-green-900/25 transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] md:px-5"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.5s]"
      />
      <MessageCircle aria-hidden="true" className="h-6 w-6" />
      <span className="hidden md:inline">WhatsApp</span>
    </a>
  );
}

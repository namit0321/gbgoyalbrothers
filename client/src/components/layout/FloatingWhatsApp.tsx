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
      title="WhatsApp"
      className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/10 transition hover:-translate-y-0.5"
    >
      <MessageCircle aria-hidden="true" className="h-5 w-5" />
    </a>
  );
}

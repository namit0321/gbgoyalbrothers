import { site } from "./site";

// WhatsApp link that opens a chat with a ready-made message
export function whatsappHref(text?: string) {
  const message =
    text ??
    `Hello GB Goyal Brothers,

I am interested in your products.

Please share your catalogue and price list.

Thank you.`;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

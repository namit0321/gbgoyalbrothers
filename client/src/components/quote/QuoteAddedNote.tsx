import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { products } from "@/data/products";
import { onQuoteAdd, useQuoteCount } from "@/lib/quoteList";

// Small note near the bottom of the screen after a product is added
export default function QuoteAddedNote() {
  const [addedId, setAddedId] = useState<number | null>(null);
  const count = useQuoteCount();

  useEffect(() => onQuoteAdd((id) => setAddedId(id)), []);

  useEffect(() => {
    if (addedId === null) return;
    const timer = window.setTimeout(() => setAddedId(null), 3500);
    return () => window.clearTimeout(timer);
  }, [addedId]);

  const product = addedId === null ? undefined : products.find((item) => item.id === addedId);
  if (!product) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-4 bottom-24 z-50 mx-auto flex max-w-md items-center gap-3 bg-ink px-5 py-4 text-paper shadow-2xl [animation:fadeUp_400ms_cubic-bezier(0.2,0.7,0.2,1)] lg:bottom-8 lg:left-auto lg:right-24 lg:mx-0"
    >
      <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#c9b69f]" />
      <p className="min-w-0 flex-1 truncate text-sm">
        {product.name} added to your quote list
      </p>
      <Link
        to="/quote-list"
        onClick={() => setAddedId(null)}
        className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] underline underline-offset-4"
      >
        View ({count})
      </Link>
    </div>
  );
}

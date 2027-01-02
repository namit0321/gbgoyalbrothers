import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check, X } from "lucide-react";
import { dismissAdded, useLastAdded } from "@/lib/cart";

// Small "Added to cart" note with a link to the cart, shown on every page
export default function AddedToast() {
  const added = useLastAdded();

  useEffect(() => {
    if (!added) return;
    const timer = window.setTimeout(dismissAdded, 3500);
    return () => window.clearTimeout(timer);
  }, [added]);

  if (!added) return null;

  return (
    <div
      role="status"
      className="fixed inset-x-4 top-24 z-[60] mx-auto flex max-w-md items-center gap-3 border border-ink/10 bg-paper px-4 py-3 text-sm text-ink shadow-[0_24px_50px_-24px_rgba(60,45,30,0.45)] [animation:fadeIn_200ms_ease-out] sm:left-auto sm:right-6 sm:mx-0"
    >
      <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-clay" />
      <p className="min-w-0 flex-1 truncate">
        Added <span className="font-medium">{added.name}</span>
      </p>
      <Link
        to="/cart"
        onClick={dismissAdded}
        className="shrink-0 text-[10px] font-medium uppercase tracking-[0.22em] text-ink underline decoration-clay/50 underline-offset-4"
      >
        View cart
      </Link>
      <button type="button" onClick={dismissAdded} aria-label="Close" className="shrink-0 p-1 text-neutral-400 hover:text-ink">
        <X aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}

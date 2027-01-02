import { useEffect, useState } from "react";
import { Check, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { quoteList, useQuoteList } from "@/lib/quoteList";

interface AddToQuoteButtonProps {
  productId: number;
  productName: string;
  variant: "overlay" | "inline" | "page";
  className?: string;
}

// Adds a product to the quote list and says so for a moment
export default function AddToQuoteButton({ productId, productName, variant, className }: AddToQuoteButtonProps) {
  const inList = useQuoteList().find((item) => item.id === productId);
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    if (!justAdded) return;
    const timer = window.setTimeout(() => setJustAdded(false), 1800);
    return () => window.clearTimeout(timer);
  }, [justAdded]);

  const add = () => {
    quoteList.add(productId);
    setJustAdded(true);
  };

  const label = justAdded ? "Added" : inList ? `In quote list (${inList.qty})` : "Add to quote";
  const Icon = justAdded ? Check : Plus;

  return (
    <button
      type="button"
      onClick={add}
      aria-label={`Add ${productName} to your quote list`}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium uppercase transition-colors duration-300",
        variant === "overlay" &&
          "h-10 w-full bg-paper/90 text-[10px] tracking-[0.24em] text-ink backdrop-blur hover:bg-ink hover:text-paper",
        variant === "inline" && "text-[10px] tracking-[0.2em] text-ink underline decoration-clay/50 underline-offset-4",
        variant === "page" &&
          "h-12 w-full rounded-none border border-ink bg-transparent text-[11px] tracking-[0.26em] text-ink hover:bg-ink hover:text-paper",
        className
      )}
    >
      <Icon aria-hidden="true" className={variant === "inline" ? "h-3 w-3" : "h-3.5 w-3.5"} />
      {variant === "inline" ? (justAdded ? "Added" : inList ? `In list (${inList.qty})` : "Add") : label}
    </button>
  );
}

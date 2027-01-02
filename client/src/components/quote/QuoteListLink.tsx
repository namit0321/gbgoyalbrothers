import { Link } from "react-router-dom";
import { ClipboardList } from "lucide-react";
import { cn } from "@/lib/utils";
import { useQuoteCount } from "@/lib/quoteList";

// Header icon for the quote list, with how many products are in it
export default function QuoteListLink({ className }: { className?: string }) {
  const count = useQuoteCount();

  return (
    <Link
      to="/quote-list"
      aria-label={count ? `Quote list, ${count} ${count === 1 ? "product" : "products"}` : "Quote list"}
      className={cn(
        "relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition hover:border-ink",
        className
      )}
    >
      <ClipboardList aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.6} />
      {count > 0 && (
        <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-[10px] font-medium text-paper">
          {count}
        </span>
      )}
    </Link>
  );
}

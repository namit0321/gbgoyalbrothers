import { Link } from "react-router-dom";
import { ShoppingBag } from "lucide-react";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";

// Bag icon in the header with the number of items in the cart
export default function CartLink({ className }: { className?: string }) {
  const { count } = useCart();

  return (
    <Link
      to="/cart"
      aria-label={count > 0 ? `Cart, ${count} ${count === 1 ? "item" : "items"}` : "Cart"}
      className={cn(
        "relative inline-flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors duration-300 hover:bg-tile",
        className
      )}
    >
      <ShoppingBag aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1 text-[10px] font-medium text-paper">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

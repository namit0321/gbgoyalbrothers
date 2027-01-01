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
        "relative inline-flex h-11 w-11 items-center justify-center text-black transition hover:bg-neutral-100",
        className
      )}
    >
      <ShoppingBag aria-hidden="true" className="h-5 w-5" />
      {count > 0 && (
        <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-black px-1 text-[10px] font-bold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

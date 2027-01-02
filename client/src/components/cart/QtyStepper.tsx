import { Minus, Plus } from "lucide-react";
import { MAX_QTY_PER_ITEM } from "@/lib/pricing";
import { cn } from "@/lib/utils";

interface QtyStepperProps {
  value: number;
  onChange: (qty: number) => void;
  min?: number;
  label: string;
  className?: string;
}

// − 2 + control for quantities
export default function QtyStepper({ value, onChange, min = 1, label, className }: QtyStepperProps) {
  const set = (qty: number) => onChange(Math.max(min, Math.min(MAX_QTY_PER_ITEM, qty)));

  return (
    <div className={cn("inline-flex h-11 items-stretch border border-ink/15 bg-paper", className)}>
      <button
        type="button"
        onClick={() => set(value - 1)}
        disabled={value <= min}
        aria-label={`Fewer ${label}`}
        className="flex w-10 items-center justify-center text-ink transition-colors hover:bg-tile disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Minus aria-hidden="true" className="h-4 w-4" />
      </button>
      <input
        type="number"
        inputMode="numeric"
        min={min}
        max={MAX_QTY_PER_ITEM}
        value={value}
        aria-label={`Quantity of ${label}`}
        onChange={(event) => {
          const qty = Number(event.target.value);
          if (Number.isFinite(qty)) set(qty);
        }}
        className="w-12 border-x border-ink/15 bg-transparent text-center text-sm font-medium text-ink [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={() => set(value + 1)}
        disabled={value >= MAX_QTY_PER_ITEM}
        aria-label={`More ${label}`}
        className="flex w-10 items-center justify-center text-ink transition-colors hover:bg-tile disabled:cursor-not-allowed disabled:opacity-30"
      >
        <Plus aria-hidden="true" className="h-4 w-4" />
      </button>
    </div>
  );
}

import { useState, type ChangeEvent, type FormEvent, type InputHTMLAttributes } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Loader2, Lock, MapPin } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { cart, useCart } from "@/lib/cart";
import { formatRupees } from "@/lib/pricing";
import { thumbOf } from "@/lib/catalog";
import { deliveryAreaFor, deliveryAreas, deliveryFee, minimumOrder } from "@/lib/delivery";
import {
  emailPattern,
  LAST_ORDER_KEY,
  normalisePhone,
  phonePattern,
  type CheckoutCustomer,
  type CreateOrderResponse,
  type OrderSummary,
} from "@/lib/orders";
import { loadRazorpay, openRazorpay } from "@/lib/razorpay";
import { site } from "@/lib/site";

const inputClass =
  "h-12 w-full border border-ink/15 bg-paper px-4 text-base text-neutral-900 transition placeholder:text-neutral-400 focus:border-ink/30 bg-transparent focus:outline-none focus:ring-2 focus:ring-neutral-200 aria-invalid:border-red-600";
const labelClass = "mb-1.5 block text-[10px] font-medium uppercase tracking-[0.22em] text-neutral-500";

type Field = keyof CheckoutCustomer;

const emptyCustomer: CheckoutCustomer = {
  name: "",
  phone: "",
  email: "",
  address: "",
  landmark: "",
  city: "",
  pincode: "",
};

function validate(customer: CheckoutCustomer) {
  const errors: Partial<Record<Field, string>> = {};
  if (customer.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!phonePattern.test(normalisePhone(customer.phone)))
    errors.phone = "Enter a 10-digit mobile number.";
  if (!emailPattern.test(customer.email.trim())) errors.email = "Enter a valid email address.";
  if (customer.address.trim().length < 8)
    errors.address = "Enter the house number, street and area.";
  if (customer.city.trim().length < 2) errors.city = "Enter your city.";
  if (!/^\d{6}$/.test(customer.pincode.trim())) errors.pincode = "Enter a 6-digit pincode.";
  else if (!deliveryAreaFor(customer.pincode))
    errors.pincode = "Sorry, we deliver only in Delhi NCR for now.";
  return errors;
}

export default function Checkout() {
  const navigate = useNavigate();
  const { lines, count, subtotal } = useCart();
  const [customer, setCustomer] = useState<CheckoutCustomer>(emptyCustomer);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [busy, setBusy] = useState<"" | "creating" | "paying" | "verifying">("");
  const [message, setMessage] = useState("");

  const total = subtotal + deliveryFee;
  const area = deliveryAreaFor(customer.pincode);

  const onChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setCustomer((previous) => {
      const next = { ...previous, [name]: value };
      // Fill the city from the pincode when it is still empty
      if (name === "pincode" && !previous.city.trim()) {
        const found = deliveryAreaFor(value);
        if (found) next.city = found;
      }
      return next;
    });
    if (errors[name as Field]) setErrors((previous) => ({ ...previous, [name]: undefined }));
  };

  const fail = (text: string) => {
    setBusy("");
    setMessage(text);
  };

  const onSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage("");
    const found = validate(customer);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    if (subtotal < minimumOrder) {
      fail(`The smallest order we can take online is ${formatRupees(minimumOrder)}.`);
      return;
    }

    const clean: CheckoutCustomer = {
      name: customer.name.trim(),
      phone: normalisePhone(customer.phone),
      email: customer.email.trim(),
      address: customer.address.trim(),
      landmark: customer.landmark.trim(),
      city: customer.city.trim(),
      pincode: customer.pincode.trim(),
    };

    try {
      setBusy("creating");
      const [response] = await Promise.all([
        fetch("/api/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: lines.map((line) => ({ id: line.product.id, qty: line.qty })),
            customer: clean,
          }),
        }),
        loadRazorpay(),
      ]);
      const data = (await response.json().catch(() => null)) as
        | (CreateOrderResponse & { error?: string })
        | null;
      if (!response.ok || !data || data.error) {
        fail(data?.error || "We couldn't start the payment. Please try again, or call us to order.");
        return;
      }

      setBusy("paying");
      openRazorpay(
        {
          key: data.keyId,
          order_id: data.orderId,
          amount: data.amount,
          currency: data.currency,
          name: data.businessName,
          description: `${count} ${count === 1 ? "item" : "items"}`,
          prefill: { name: clean.name, email: clean.email, contact: `+91${clean.phone}` },
          theme: { color: "#0a0a0a" },
        },
        {
          onDismiss: () => fail("The payment window was closed before paying. No money was taken."),
          onFailed: (text) => fail(text),
          onPaid: async (paid) => {
            setBusy("verifying");
            try {
              const verify = await fetch("/api/verify-payment", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(paid),
              });
              const result = (await verify.json().catch(() => null)) as
                | { ok: true; order: OrderSummary }
                | { ok?: false; error?: string }
                | null;
              if (!verify.ok || !result || !result.ok) {
                fail(
                  (result && "error" in result && result.error) ||
                    `We couldn't confirm your payment. If money was taken, call us on ${site.phoneDisplay} with payment id ${paid.razorpay_payment_id}.`
                );
                return;
              }
              try {
                window.sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(result.order));
              } catch {
                // The confirmation page then shows the payment id from the address
              }
              cart.clear();
              navigate(`/order/success?payment=${encodeURIComponent(paid.razorpay_payment_id)}`, {
                replace: true,
              });
            } catch {
              fail(
                `We couldn't confirm your payment. If money was taken, call us on ${site.phoneDisplay} with payment id ${paid.razorpay_payment_id}.`
              );
            }
          },
        }
      );
    } catch (error) {
      fail(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  };

  if (lines.length === 0 && busy === "") {
    return (
      <MainLayout>
        <section className="mx-auto flex min-h-[50vh] max-w-xl flex-col items-center justify-center px-6 py-16 text-center">
          <h1 className="font-display text-5xl leading-[0.95] text-ink">Your cart is empty</h1>
          <p className="mt-3 text-neutral-500">Add products to your cart before checking out.</p>
          <Button asChild className="mt-8 h-11 rounded-none bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-paper hover:bg-black">
            <Link to="/products">Shop products</Link>
          </Button>
        </section>
      </MainLayout>
    );
  }

  const field = (name: Field, label: string, props: InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div>
      <label htmlFor={`checkout-${name}`} className={labelClass}>
        {label}
      </label>
      <input
        id={`checkout-${name}`}
        name={name}
        value={customer[name]}
        onChange={onChange}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `checkout-${name}-error` : undefined}
        className={inputClass}
        {...props}
      />
      {errors[name] && (
        <p id={`checkout-${name}-error`} className="mt-1.5 text-sm text-red-700">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <MainLayout>
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-14">
          <h1 className="font-display text-5xl leading-[0.95] text-ink text-balance sm:text-6xl">
            Checkout
          </h1>

          <form noValidate onSubmit={onSubmit} className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="space-y-8">
              <fieldset className="space-y-5">
                <legend className="mb-4 eyebrow text-clay">
                  Contact
                </legend>
                {field("name", "Full name", { autoComplete: "name", placeholder: "Your name" })}
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("phone", "Mobile number", {
                    type: "tel",
                    inputMode: "tel",
                    autoComplete: "tel",
                    placeholder: "98765 43210",
                  })}
                  {field("email", "Email", {
                    type: "email",
                    autoComplete: "email",
                    placeholder: "you@email.com",
                  })}
                </div>
              </fieldset>

              <fieldset className="space-y-5">
                <legend className="mb-4 eyebrow text-clay">
                  Delivery address
                </legend>
                {field("address", "House number, street and area", {
                  autoComplete: "street-address",
                  placeholder: "Flat / House no., street, locality",
                })}
                {field("landmark", "Landmark (optional)", { placeholder: "Near…" })}
                <div className="grid gap-5 sm:grid-cols-2">
                  {field("pincode", "Pincode", {
                    inputMode: "numeric",
                    autoComplete: "postal-code",
                    maxLength: 6,
                    placeholder: "110059",
                  })}
                  {field("city", "City", { autoComplete: "address-level2", placeholder: "New Delhi" })}
                </div>
                <p className="flex items-start gap-2 text-sm text-neutral-500">
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
                  {area
                    ? `We deliver to ${area}.`
                    : `We deliver in Delhi NCR: ${deliveryAreas.map((item) => item.name).join(", ")}.`}
                </p>
              </fieldset>
            </div>

            <aside className="h-fit border border-ink/10 bg-tile/50 p-6 lg:sticky lg:top-28">
              <h2 className="eyebrow text-clay">
                Your order ({count})
              </h2>
              <ul className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
                {lines.map(({ product, qty, total: lineTotal }) => (
                  <li key={product.id} className="flex items-center gap-3">
                    <div className="relative shrink-0 bg-tile">
                      <img
                        src={thumbOf(product.image)}
                        alt=""
                        width={56}
                        height={56}
                        className="h-14 w-14 object-contain p-1 mix-blend-multiply"
                      />
                      <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-clay px-1 text-[10px] font-medium text-paper">
                        {qty}
                      </span>
                    </div>
                    <p className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{product.name}</p>
                    <p className="text-sm font-medium text-ink">{formatRupees(lineTotal)}</p>
                  </li>
                ))}
              </ul>

              <dl className="mt-6 space-y-3 border-t border-ink/10 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Items</dt>
                  <dd className="font-medium text-ink">{formatRupees(subtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-neutral-500">Delivery</dt>
                  <dd className="font-medium text-ink">
                    {deliveryFee > 0 ? formatRupees(deliveryFee) : "Free"}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-ink/10 pt-3 text-base">
                  <dt className="font-medium text-ink">Total</dt>
                  <dd className="font-display text-2xl text-ink">{formatRupees(total)}</dd>
                </div>
              </dl>

              {message && (
                <p role="alert" className="mt-5 border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                  {message}
                </p>
              )}

              <Button
                type="submit"
                disabled={busy !== ""}
                className="mt-6 h-12 w-full rounded-none bg-ink text-[11px] font-medium uppercase tracking-[0.22em] text-paper hover:bg-black"
              >
                {busy === "" || busy === "paying" ? (
                  <>
                    <Lock aria-hidden="true" className="h-4 w-4" />
                    Pay {formatRupees(total)}
                  </>
                ) : (
                  <>
                    <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
                    {busy === "creating" ? "Starting payment…" : "Confirming payment…"}
                  </>
                )}
              </Button>
              <p className="mt-3 text-center text-xs text-neutral-500">
                Secure payment by Razorpay: UPI, cards, net banking and wallets.
              </p>
              <p className="mt-2 text-center text-xs leading-5 text-neutral-500">
                Before you pay, see our{" "}
                <Link to="/terms" className="text-ink underline decoration-clay/50 underline-offset-4">Terms</Link>,{" "}
                <Link to="/refund-policy" className="text-ink underline decoration-clay/50 underline-offset-4">Refund</Link> and{" "}
                <Link to="/shipping-policy" className="text-ink underline decoration-clay/50 underline-offset-4">Shipping</Link>{" "}
                policies.
              </p>
              <Link
                to="/cart"
                className="mt-4 block text-center text-[10px] font-medium uppercase tracking-[0.22em] text-ink underline decoration-clay/50 underline-offset-4"
              >
                Back to cart
              </Link>
            </aside>
          </form>
        </div>
      </section>
    </MainLayout>
  );
}

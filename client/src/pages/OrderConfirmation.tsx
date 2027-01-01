import { useSyncExternalStore } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { Button } from "@/components/ui/button";
import { formatRupees } from "@/lib/pricing";
import { LAST_ORDER_KEY, type OrderSummary } from "@/lib/orders";
import { site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

let cachedRaw: string | null = null;
let cachedOrder: OrderSummary | null = null;

function readOrder(): OrderSummary | null {
  let raw: string | null = null;
  try {
    raw = window.sessionStorage.getItem(LAST_ORDER_KEY);
  } catch {
    raw = null;
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      cachedOrder = raw ? (JSON.parse(raw) as OrderSummary) : null;
    } catch {
      cachedOrder = null;
    }
  }
  return cachedOrder;
}

const noSubscribe = () => () => {};

export default function OrderConfirmation() {
  const [searchParams] = useSearchParams();
  const paymentId = searchParams.get("payment") ?? "";
  const stored = useSyncExternalStore(noSubscribe, readOrder, () => null);
  const order = stored && (!paymentId || stored.paymentId === paymentId) ? stored : null;
  const reference = order?.receipt || paymentId;

  const whatsappText = order
    ? `Hello Goyal Brothers, I just paid for order ${order.receipt} (payment ${order.paymentId}) on your website.`
    : `Hello Goyal Brothers, I just paid on your website. Payment id: ${paymentId}`;

  return (
    <MainLayout>
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
          <div className="flex flex-col items-center text-center">
            <CheckCircle2 aria-hidden="true" className="h-14 w-14 text-emerald-600" />
            <h1 className="mt-5 text-3xl font-black uppercase tracking-[-0.01em] text-black sm:text-4xl">
              Thank you for your order
            </h1>
            <p className="mt-3 max-w-xl text-neutral-500">
              Your payment went through. We'll be in touch about delivery.
            </p>
            {reference && (
              <p className="mt-4 text-sm text-neutral-700">
                Order reference: <span className="font-bold text-black">{reference}</span>
              </p>
            )}
          </div>

          {order && (
            <div className="mt-10 border border-neutral-200 p-6">
              <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-black">Order details</h2>
              <ul className="mt-4 divide-y divide-neutral-200 text-sm">
                {order.lines.map((line) => (
                  <li key={line.id} className="flex justify-between gap-4 py-3">
                    <span className="text-neutral-700">
                      {line.name} × {line.qty}
                    </span>
                    <span className="font-semibold text-black">{formatRupees(line.total)}</span>
                  </li>
                ))}
                <li className="flex justify-between gap-4 py-3">
                  <span className="text-neutral-700">Delivery</span>
                  <span className="font-semibold text-black">
                    {order.deliveryFee > 0 ? formatRupees(order.deliveryFee) : "Free"}
                  </span>
                </li>
                <li className="flex justify-between gap-4 py-3 text-base">
                  <span className="font-bold text-black">Paid</span>
                  <span className="font-black text-black">{formatRupees(order.amount)}</span>
                </li>
              </ul>

              <div className="mt-6 grid gap-6 text-sm sm:grid-cols-2">
                <div>
                  <p className="font-bold uppercase tracking-[0.15em] text-neutral-500">Deliver to</p>
                  <p className="mt-2 text-neutral-800">
                    {order.customer.name}
                    <br />
                    {order.customer.address}
                    {order.customer.landmark && (
                      <>
                        <br />
                        {order.customer.landmark}
                      </>
                    )}
                    <br />
                    {order.customer.city} {order.customer.pincode}
                  </p>
                </div>
                <div>
                  <p className="font-bold uppercase tracking-[0.15em] text-neutral-500">Contact</p>
                  <p className="mt-2 text-neutral-800">
                    +91 {order.customer.phone}
                    <br />
                    {order.customer.email}
                  </p>
                  <p className="mt-3 text-xs text-neutral-500">Payment id: {order.paymentId}</p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Button asChild className="h-11 rounded-none bg-[#25D366] px-6 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-[#1ebe5b]">
              <a href={whatsappHref(whatsappText)} target="_blank" rel="noopener noreferrer">
                <MessageCircle aria-hidden="true" className="h-4 w-4" />
                Message us on WhatsApp
              </a>
            </Button>
            <Button asChild variant="outline" className="h-11 rounded-none border-black px-6 text-xs font-bold uppercase tracking-[0.15em] text-black">
              <a href={site.phoneHref}>
                <Phone aria-hidden="true" className="h-4 w-4" />
                {site.phoneDisplay}
              </a>
            </Button>
            <Button asChild variant="outline" className="h-11 rounded-none border-neutral-300 px-6 text-xs font-bold uppercase tracking-[0.15em] text-black">
              <Link to="/products">Continue shopping</Link>
            </Button>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

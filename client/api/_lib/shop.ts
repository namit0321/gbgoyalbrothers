// Server-side helpers for the online store: prices, Razorpay calls, order
// notes and the order email. Files starting with "_" are not web addresses.
//
// Settings (Vercel > Project > Settings > Environment Variables):
//   RAZORPAY_KEY_ID       required, from Razorpay Dashboard > Account & Settings > API Keys
//   RAZORPAY_KEY_SECRET   required, shown once when the key is generated
//   RESEND_API_KEY        optional, to get an email for every paid order (resend.com)
//   ORDER_EMAIL_TO        optional, where order emails go (comma separated)
//   ORDER_EMAIL_FROM      optional, sender; defaults to Resend's test sender
//   SAMPLE_PRICES=off     optional, turns sample prices off on preview builds
import { createHmac, timingSafeEqual } from "node:crypto";
import { MAX_QTY_PER_ITEM, priceOf, productById } from "../../src/lib/pricing.js";
import { deliveryAreaFor, deliveryFee, minimumOrder } from "../../src/lib/delivery.js";
import {
  emailPattern,
  normalisePhone,
  phonePattern,
  type CheckoutCustomer,
  type OrderLineSummary,
  type OrderSummary,
} from "../../src/lib/orders.js";

export const BUSINESS_NAME = "Goyal Brothers";
export const MAX_LINES = 30;

export class ShopError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export function samplePricesOn() {
  return process.env.VERCEL_ENV === "preview" && process.env.SAMPLE_PRICES !== "off";
}

export function razorpayKeys() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
  if (!keyId || !keySecret) {
    throw new ShopError(
      503,
      "Online payment isn't switched on yet. Please call or WhatsApp us to order."
    );
  }
  return { keyId, keySecret };
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  const text = await request.text();
  if (text.length > 20_000) throw new ShopError(413, "The request is too large.");
  try {
    const value: unknown = JSON.parse(text);
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value as Record<string, unknown>;
    }
  } catch {
    // fall through
  }
  throw new ShopError(400, "The request could not be read.");
}

export async function razorpay<T>(path: string, init: { method?: string; body?: unknown } = {}) {
  const { keyId, keySecret } = razorpayKeys();
  const response = await fetch(`https://api.razorpay.com/v1${path}`, {
    method: init.method ?? "GET",
    headers: {
      Authorization: `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`,
      "Content-Type": "application/json",
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    signal: AbortSignal.timeout(15_000),
  });
  const data = (await response.json().catch(() => ({}))) as T & {
    error?: { description?: string };
  };
  if (!response.ok) {
    console.error("Razorpay error", path, response.status, data?.error?.description);
    throw new ShopError(502, "The payment service didn't respond as expected. Please try again.");
  }
  return data as T;
}

// ---------- Cart checks ----------

const text = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\s+/g, " ").trim().slice(0, max) : "";

export function readCustomer(value: unknown): CheckoutCustomer {
  const raw = (value && typeof value === "object" ? value : {}) as Record<string, unknown>;
  const customer: CheckoutCustomer = {
    name: text(raw.name, 80),
    phone: normalisePhone(text(raw.phone, 20)),
    email: text(raw.email, 120),
    address: text(raw.address, 200),
    landmark: text(raw.landmark, 100),
    city: text(raw.city, 60),
    pincode: text(raw.pincode, 6),
  };
  if (customer.name.length < 2) throw new ShopError(400, "Please enter your full name.");
  if (!phonePattern.test(customer.phone))
    throw new ShopError(400, "Please enter a 10-digit mobile number.");
  if (!emailPattern.test(customer.email)) throw new ShopError(400, "Please enter a valid email.");
  if (customer.address.length < 8) throw new ShopError(400, "Please enter the full address.");
  if (customer.city.length < 2) throw new ShopError(400, "Please enter your city.");
  if (!deliveryAreaFor(customer.pincode))
    throw new ShopError(400, "Sorry, we deliver only in Delhi NCR for now.");
  return customer;
}

export function priceItems(value: unknown) {
  if (!Array.isArray(value) || value.length === 0) throw new ShopError(400, "Your cart is empty.");
  const quantities = new Map<number, number>();
  for (const item of value) {
    const id = Number((item as { id?: unknown })?.id);
    const qty = Number((item as { qty?: unknown })?.qty);
    if (!Number.isInteger(id) || !Number.isInteger(qty) || qty < 1) {
      throw new ShopError(400, "Your cart has an item that can't be read. Please refresh the cart.");
    }
    quantities.set(id, Math.min(MAX_QTY_PER_ITEM, (quantities.get(id) ?? 0) + qty));
  }
  if (quantities.size > MAX_LINES) {
    throw new ShopError(
      400,
      `Online orders can have up to ${MAX_LINES} different products. For bigger orders, please ask us for a quote.`
    );
  }

  const lines: OrderLineSummary[] = [];
  for (const [id, qty] of quantities) {
    const product = productById.get(id);
    const price = product ? priceOf(product, samplePricesOn()) : null;
    if (!product || price === null) {
      throw new ShopError(
        409,
        "Some items in your cart can no longer be bought online. Please check your cart and try again."
      );
    }
    lines.push({ id, name: product.name, qty, price, total: price * qty });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  if (subtotal < minimumOrder) {
    throw new ShopError(400, `The smallest order we can take online is ₹${minimumOrder}.`);
  }
  const amount = subtotal + deliveryFee;
  return { lines, subtotal, deliveryFee, amount };
}

// ---------- Order notes (shown in the Razorpay Dashboard) ----------
// Razorpay allows 15 notes of up to 256 characters each.

const NOTE_MAX = 256;

function packInto(keys: string[], parts: string[], separator: string) {
  const notes: Record<string, string> = {};
  let index = 0;
  let current = "";
  for (const part of parts) {
    const next = current ? `${current}${separator}${part}` : part;
    if (next.length <= NOTE_MAX) {
      current = next;
      continue;
    }
    if (current) notes[keys[index++]] = current;
    if (index >= keys.length) return { notes, complete: false };
    current = part.slice(0, NOTE_MAX);
  }
  if (current && index < keys.length) notes[keys[index]] = current;
  return { notes, complete: true };
}

export function orderNotes(customer: CheckoutCustomer, lines: OrderLineSummary[]) {
  const address = [customer.address, customer.landmark].filter(Boolean).join(", ");
  const ids = packInto(
    ["ids_1", "ids_2"],
    lines.map((line) => `${line.id}:${line.qty}:${line.price}`),
    ","
  );
  if (!ids.complete) throw new ShopError(400, "Your order is too large to pay online. Please ask us for a quote.");
  const items = packInto(
    ["items_1", "items_2", "items_3", "items_4", "items_5", "items_6", "items_7"],
    lines.map((line) => `${line.name} x${line.qty} @ Rs ${line.price}`),
    "; "
  );
  return {
    name: customer.name.slice(0, NOTE_MAX),
    phone: customer.phone,
    email: customer.email.slice(0, NOTE_MAX),
    address: address.slice(0, NOTE_MAX),
    city: customer.city.slice(0, NOTE_MAX),
    pincode: customer.pincode,
    ...ids.notes,
    ...items.notes,
  };
}

export function summaryFromOrder(
  order: { id: string; receipt?: string; amount: number; notes?: Record<string, string> | unknown[] },
  payment: { id: string; created_at?: number }
): OrderSummary {
  const notes = (Array.isArray(order.notes) ? {} : order.notes ?? {}) as Record<string, string>;
  const lines: OrderLineSummary[] = [notes.ids_1, notes.ids_2]
    .filter(Boolean)
    .join(",")
    .split(",")
    .filter(Boolean)
    .map((entry) => {
      const [id, qty, price] = entry.split(":").map(Number);
      const name = productById.get(id)?.name ?? `Product ${id}`;
      return { id, name, qty, price, total: qty * price };
    });
  const itemsTotal = lines.reduce((sum, line) => sum + line.total, 0);
  const amount = order.amount / 100;
  return {
    orderId: order.id,
    paymentId: payment.id,
    receipt: order.receipt ?? order.id,
    amount,
    lines,
    deliveryFee: Math.max(0, Math.round((amount - itemsTotal) * 100) / 100),
    customer: {
      name: notes.name ?? "",
      phone: notes.phone ?? "",
      email: notes.email ?? "",
      address: notes.address ?? "",
      landmark: "",
      city: notes.city ?? "",
      pincode: notes.pincode ?? "",
    },
    paidAt: new Date((payment.created_at ?? Date.now() / 1000) * 1000).toISOString(),
  };
}

// ---------- Payment check ----------

export function signatureIsValid(orderId: string, paymentId: string, signature: string, secret: string) {
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected, "utf8");
  const b = Buffer.from(signature, "utf8");
  return a.length === b.length && timingSafeEqual(a, b);
}

// ---------- Order email ----------

export async function emailOrder(summary: OrderSummary, testMode: boolean) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const to = process.env.ORDER_EMAIL_TO?.split(",").map((item) => item.trim()).filter(Boolean);
  if (!apiKey || !to?.length) return false;

  const from = process.env.ORDER_EMAIL_FROM?.trim() || `${BUSINESS_NAME} Orders <onboarding@resend.dev>`;
  const rupees = (value: number) => `Rs ${value.toLocaleString("en-IN")}`;
  const { customer } = summary;
  const body = [
    `${testMode ? "[TEST PAYMENT, no real money] " : ""}New paid order ${summary.receipt}`,
    "",
    ...summary.lines.map((line) => `- ${line.name} (id ${line.id}) x ${line.qty} = ${rupees(line.total)}`),
    `Delivery: ${summary.deliveryFee > 0 ? rupees(summary.deliveryFee) : "Free"}`,
    `Paid: ${rupees(summary.amount)}`,
    "",
    `Customer: ${customer.name}`,
    `Phone: +91 ${customer.phone}`,
    `Email: ${customer.email}`,
    `Address: ${customer.address}, ${customer.city} ${customer.pincode}`,
    "",
    `Razorpay payment: ${summary.paymentId}`,
    `Razorpay order: ${summary.orderId}`,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: customer.email,
        subject: `${testMode ? "[TEST] " : ""}New order ${summary.receipt}: ${rupees(summary.amount)} from ${customer.name}`,
        text: body,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) console.error("Order email failed", response.status, await response.text());
    return response.ok;
  } catch (error) {
    console.error("Order email failed", error);
    return false;
  }
}

export function handle(fn: (request: Request) => Promise<Response>) {
  return async (request: Request) => {
    try {
      return await fn(request);
    } catch (error) {
      if (error instanceof ShopError) return json(error.status, { error: error.message });
      console.error(error);
      return json(500, { error: "Something went wrong. Please try again, or call us to order." });
    }
  };
}

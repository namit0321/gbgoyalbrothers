// POST /api/verify-payment
// Checks Razorpay's signature for a finished payment, confirms the payment
// belongs to the order, and emails the order to the business.
import {
  emailOrder,
  handle,
  json,
  razorpay,
  razorpayKeys,
  readJson,
  ShopError,
  signatureIsValid,
  summaryFromOrder,
} from "./_lib/shop.js";

interface RazorpayOrder {
  id: string;
  receipt?: string;
  amount: number;
  currency: string;
  notes?: Record<string, string>;
}

interface RazorpayPayment {
  id: string;
  order_id: string;
  status: string;
  amount: number;
  currency: string;
  created_at?: number;
}

const idPattern = /^[A-Za-z0-9_]{6,64}$/;

export const POST = handle(async (request) => {
  const { keyId, keySecret } = razorpayKeys();
  const body = await readJson(request);
  const orderId = String(body.razorpay_order_id ?? "");
  const paymentId = String(body.razorpay_payment_id ?? "");
  const signature = String(body.razorpay_signature ?? "");

  if (!idPattern.test(orderId) || !idPattern.test(paymentId) || !/^[a-f0-9]{64}$/.test(signature)) {
    throw new ShopError(400, "The payment details could not be read.");
  }
  if (!signatureIsValid(orderId, paymentId, signature, keySecret)) {
    throw new ShopError(400, "The payment could not be confirmed.");
  }

  const [order, payment] = await Promise.all([
    razorpay<RazorpayOrder>(`/orders/${orderId}`),
    razorpay<RazorpayPayment>(`/payments/${paymentId}`),
  ]);
  if (payment.order_id !== order.id || payment.amount !== order.amount) {
    throw new ShopError(400, "The payment does not match this order.");
  }

  // If the Razorpay account is set to capture payments by hand, capture now
  if (payment.status === "authorized") {
    await razorpay(`/payments/${paymentId}/capture`, {
      method: "POST",
      body: { amount: payment.amount, currency: payment.currency },
    });
  } else if (payment.status !== "captured") {
    throw new ShopError(400, "The payment hasn't gone through yet.");
  }

  const summary = summaryFromOrder(order, payment);
  await emailOrder(summary, keyId.startsWith("rzp_test_"));
  return json(200, { ok: true, order: summary });
});

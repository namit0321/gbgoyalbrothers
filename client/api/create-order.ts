// POST /api/create-order
// Prices the cart on the server (never trusting the browser's prices), checks
// the delivery pincode, and creates a Razorpay order to pay.
import {
  BUSINESS_NAME,
  handle,
  json,
  orderNotes,
  priceItems,
  razorpay,
  razorpayKeys,
  readCustomer,
  readJson,
} from "./_lib/shop.js";

export const POST = handle(async (request) => {
  const { keyId } = razorpayKeys();
  const body = await readJson(request);
  const customer = readCustomer(body.customer);
  const { lines, amount } = priceItems(body.items);

  const receipt = `GB-${Date.now().toString(36).toUpperCase()}`;
  const order = await razorpay<{ id: string; amount: number; currency: string }>("/orders", {
    method: "POST",
    body: {
      amount: Math.round(amount * 100), // paise
      currency: "INR",
      receipt,
      notes: orderNotes(customer, lines),
    },
  });

  return json(200, {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
    businessName: BUSINESS_NAME,
    testMode: keyId.startsWith("rzp_test_"),
  });
});

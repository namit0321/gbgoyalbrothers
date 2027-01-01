// Shapes shared by the checkout page and the /api payment functions.
// Keep this file free of "@/" imports.

export interface CheckoutCustomer {
  name: string;
  phone: string;
  email: string;
  address: string;
  landmark: string;
  city: string;
  pincode: string;
}

export interface CreateOrderRequest {
  items: { id: number; qty: number }[];
  customer: CheckoutCustomer;
}

export interface CreateOrderResponse {
  orderId: string;
  amount: number; // in paise
  currency: string;
  keyId: string;
  businessName: string;
  testMode: boolean;
}

export interface OrderLineSummary {
  id: number;
  name: string;
  qty: number;
  price: number;
  total: number;
}

export interface OrderSummary {
  orderId: string;
  paymentId: string;
  receipt: string;
  amount: number; // in rupees
  lines: OrderLineSummary[];
  deliveryFee: number;
  customer: CheckoutCustomer;
  paidAt: string;
}

export const phonePattern = /^[6-9]\d{9}$/;
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Indian mobile numbers, with or without +91 / 0 in front
export function normalisePhone(value: string) {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

// The last paid order, kept for the confirmation page (this browser tab only)
export const LAST_ORDER_KEY = "gb-last-order";

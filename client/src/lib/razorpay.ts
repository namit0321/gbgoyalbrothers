// Loads Razorpay's checkout window in the browser. Payments are created and
// checked by the server functions in /api, never trusted from the browser.

interface RazorpaySuccess {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayFailure {
  error?: { description?: string; reason?: string };
}

export interface RazorpayOptions {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description?: string;
  image?: string;
  prefill?: { name?: string; email?: string; contact?: string };
  notes?: Record<string, string>;
  theme?: { color?: string };
  handler: (response: RazorpaySuccess) => void;
  modal?: { ondismiss?: () => void; confirm_close?: boolean };
}

interface RazorpayInstance {
  open: () => void;
  on: (event: "payment.failed", callback: (response: RazorpayFailure) => void) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

const SCRIPT_URL = "https://checkout.razorpay.com/v1/checkout.js";
let loading: Promise<void> | null = null;

export function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  if (!loading) {
    loading = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = SCRIPT_URL;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => {
        loading = null;
        reject(new Error("Could not load the payment window. Check your internet and try again."));
      };
      document.body.appendChild(script);
    });
  }
  return loading;
}

export function openRazorpay(
  options: Omit<RazorpayOptions, "handler" | "modal">,
  callbacks: {
    onPaid: (response: RazorpaySuccess) => void;
    onDismiss: () => void;
    onFailed: (message: string) => void;
  }
) {
  if (!window.Razorpay) throw new Error("Payment window not loaded");
  const instance = new window.Razorpay({
    ...options,
    handler: callbacks.onPaid,
    modal: { ondismiss: callbacks.onDismiss, confirm_close: true },
  });
  instance.on("payment.failed", (response) => {
    callbacks.onFailed(
      response.error?.description || "The payment did not go through. No money was taken."
    );
  });
  instance.open();
}

export type { RazorpaySuccess };

// True on Vercel preview builds (set in vite.config.ts). Turns on sample
// prices so the checkout can be tried before real prices are added.
export const SAMPLE_PRICES = import.meta.env.VITE_SAMPLE_PRICES === "1";

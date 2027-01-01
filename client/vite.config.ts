import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";

// Vercel preview builds (not the live site) show sample prices so the
// checkout can be tried with Razorpay test keys. Set SAMPLE_PRICES=off in
// Vercel to turn them off on previews too. Same rule as api/_lib/env.ts.
const samplePrices =
  process.env.VERCEL_ENV === "preview" && process.env.SAMPLE_PRICES !== "off";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  define: {
    "import.meta.env.VITE_SAMPLE_PRICES": JSON.stringify(samplePrices ? "1" : ""),
  },
});

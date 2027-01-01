import { Store } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingIndiaMart() {
  return (
    <a
      href={site.indiaMartUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="View GB Goyal Brothers on IndiaMART"
      className="group flex items-center gap-2 rounded-full bg-white p-3 text-sm font-semibold text-neutral-800 shadow-lg shadow-neutral-900/10 ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:shadow-xl md:px-5"
    >
      <Store aria-hidden="true" className="h-5 w-5 text-brand-700" />
      <span className="hidden md:inline">IndiaMART</span>
    </a>
  );
}

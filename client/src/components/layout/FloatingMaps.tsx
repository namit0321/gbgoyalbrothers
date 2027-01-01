import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingMaps() {
  return (
    <a
      href={site.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get directions to GB Goyal Brothers"
      className="group flex items-center gap-2 rounded-full bg-[#141414] p-3 text-sm font-semibold text-neutral-200 shadow-lg shadow-black/40 ring-1 ring-white/10 transition hover:-translate-y-0.5 hover:shadow-xl md:px-5"
    >
      <MapPin aria-hidden="true" className="h-5 w-5 text-red-400" />
      <span className="hidden md:inline">Directions</span>
    </a>
  );
}

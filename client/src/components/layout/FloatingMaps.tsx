import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingMaps() {
  return (
    <a
      href={site.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get directions to GB Goyal Brothers"
      className="group flex items-center gap-2 rounded-full bg-white p-3 text-sm font-semibold text-neutral-800 shadow-lg shadow-neutral-900/10 ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:shadow-xl md:px-5"
    >
      <MapPin aria-hidden="true" className="h-5 w-5 text-red-600" />
      <span className="hidden md:inline">Directions</span>
    </a>
  );
}

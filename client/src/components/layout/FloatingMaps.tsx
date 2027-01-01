import { MapPin } from "lucide-react";
import { site } from "@/lib/site";

export default function FloatingMaps() {
  return (
    <a
      href={site.mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get directions to GB Goyal Brothers"
      title="Directions"
      className="flex h-12 w-12 items-center justify-center rounded-full bg-neutral-900 text-white shadow-lg shadow-black/10 ring-1 ring-neutral-200 transition hover:-translate-y-0.5 hover:ring-black"
    >
      <MapPin aria-hidden="true" className="h-5 w-5 text-red-400" />
    </a>
  );
}

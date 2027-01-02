import { site } from "@/lib/site";

const messages = [
  "Wholesale supply across Delhi NCR",
  `Call ${site.phoneDisplay} / ${site.phone2Display}`,
  "New arrivals: Kolorr",
  "GST registered · since 2011",
  "Bulk orders welcome",
];

// Thin black strip with scrolling store messages
export default function AnnouncementBar() {
  const row = [...messages, ...messages];

  return (
    <div className="overflow-hidden bg-ink py-2.5 text-paper/90" aria-label="Store announcements">
      <ul className="animate-marquee flex w-max items-center gap-12 pr-12 text-[10px] font-medium uppercase tracking-[0.3em]">
        {row.map((message, index) => (
          <li key={`${message}-${index}`} aria-hidden={index >= messages.length} className="flex items-center gap-12 whitespace-nowrap">
            {message}
            <span aria-hidden="true" className="text-[#c9b69f]">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

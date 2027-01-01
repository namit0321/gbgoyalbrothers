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
    <div className="overflow-hidden bg-black py-2 text-white" aria-label="Store announcements">
      <ul className="animate-marquee flex w-max items-center gap-10 pr-10 text-[11px] font-semibold uppercase tracking-[0.22em]">
        {row.map((message, index) => (
          <li key={`${message}-${index}`} aria-hidden={index >= messages.length} className="flex items-center gap-10 whitespace-nowrap">
            {message}
            <span aria-hidden="true" className="text-neutral-500">✦</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

import {
  Building2,
  School,
  Hospital,
  Factory,
  Hotel,
  ShoppingBag,
  Landmark,
  Warehouse,
} from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const industries = [
  { icon: School, title: "Schools & Colleges" },
  { icon: Building2, title: "Corporate Offices" },
  { icon: Factory, title: "Factories" },
  { icon: ShoppingBag, title: "Shopping Malls" },
  { icon: Hospital, title: "Hospitals" },
  { icon: Hotel, title: "Hotels & Restaurants" },
  { icon: Warehouse, title: "Modern Trade" },
  { icon: Landmark, title: "Government Institutions" },
];

export default function Industries() {
  return (
    <section className="relative isolate overflow-hidden bg-black py-20 md:py-24">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(45rem_25rem_at_50%_0%,rgba(23,176,123,0.28),transparent)]"
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          tone="dark"
          eyebrow="INDUSTRIES WE SERVE"
          title="Trusted Across Every Industry"
          description="We proudly supply premium plastic products to businesses, institutions and organizations across India."
        />

        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {industries.map((industry) => {
            const Icon = industry.icon;

            return (
              <div
                key={industry.title}
                className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur transition hover:-translate-y-1 hover:border-brand-400/40 hover:bg-white/10 sm:flex-row sm:text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-500/15 ring-1 ring-brand-400/30">
                  <Icon aria-hidden="true" className="h-6 w-6 text-brand-300" />
                </div>

                <h3 className="text-sm font-semibold text-white sm:text-base">
                  {industry.title}
                </h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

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
    <section className="mesh-dark relative isolate overflow-hidden py-20 md:py-28">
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
                className="glow-border flex flex-col items-center gap-4 rounded-3xl bg-white/[0.04] p-6 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.08] sm:flex-row sm:text-left"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-400/25 to-violet-500/25 ring-1 ring-white/10">
                  <Icon aria-hidden="true" className="h-6 w-6 text-lime-200" />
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

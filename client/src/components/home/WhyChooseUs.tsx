import { ShieldCheck, Truck, PackageCheck, Users } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description: "We supply high-quality plastic products from trusted brands.",
    tone: "bg-brand-400 text-black",
  },
  {
    icon: PackageCheck,
    title: "Wide Product Range",
    description:
      "Houseware, commercial products, industrial plastic solutions and more.",
    tone: "bg-white text-black",
  },
  {
    icon: Truck,
    title: "Bulk Supply",
    description:
      "Reliable wholesale supply for retailers, institutions and businesses.",
    tone: "bg-[#1f1f1f] text-white",
  },
  {
    icon: Users,
    title: "Trusted Partner",
    description:
      "Serving dealers, schools, hospitals, hotels, malls and industries.",
    tone: "bg-brand-300 text-black",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="surface-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="WHY CHOOSE US"
          title={
            <>
              Why <span className="text-accent-dark">GB Goyal Brothers?</span>
            </>
          }
          description="We are committed to providing premium products, competitive pricing and dependable service for every customer."
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-3xl bg-[#141414] p-7 shadow-[0_1px_0_rgba(10,10,10,0.04)] ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-4 text-8xl font-normal tracking-tighter text-white/[0.04] transition group-hover:text-brand-400/10"
                >
                  0{index + 1}
                </span>

                <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${item.tone}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>

                <h3 className="relative mt-8 text-xl font-semibold tracking-[-0.02em] text-white">
                  {item.title}
                </h3>

                <p className="relative mt-2 text-sm leading-6 text-neutral-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

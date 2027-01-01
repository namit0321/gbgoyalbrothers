import { ShieldCheck, Truck, PackageCheck, Users } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description: "We supply high-quality plastic products from trusted brands.",
    tone: "bg-brand-500 text-white",
  },
  {
    icon: PackageCheck,
    title: "Wide Product Range",
    description:
      "Houseware, commercial products, industrial plastic solutions and more.",
    tone: "bg-violet-500 text-white",
  },
  {
    icon: Truck,
    title: "Bulk Supply",
    description:
      "Reliable wholesale supply for retailers, institutions and businesses.",
    tone: "bg-lime-300 text-neutral-950",
  },
  {
    icon: Users,
    title: "Trusted Partner",
    description:
      "Serving dealers, schools, hospitals, hotels, malls and industries.",
    tone: "bg-orange-400 text-white",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="mesh-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="WHY CHOOSE US"
          title={
            <>
              Why <span className="text-gradient-dark">GB Goyal Brothers?</span>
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
                className="group relative overflow-hidden rounded-3xl bg-white p-7 shadow-[0_1px_0_rgba(10,10,10,0.04)] ring-1 ring-black/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <span
                  aria-hidden="true"
                  className="absolute -right-2 -top-4 text-8xl font-semibold tracking-tighter text-neutral-100 transition group-hover:text-neutral-200/70"
                >
                  0{index + 1}
                </span>

                <div className={`relative flex h-12 w-12 items-center justify-center rounded-2xl ${item.tone}`}>
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>

                <h3 className="relative mt-8 text-xl font-semibold tracking-[-0.02em] text-neutral-950">
                  {item.title}
                </h3>

                <p className="relative mt-2 text-sm leading-6 text-neutral-600">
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

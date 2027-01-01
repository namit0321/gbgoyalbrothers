import { ShieldCheck, Truck, PackageCheck, Users } from "lucide-react";
import SectionHeading from "../common/SectionHeading";

const features = [
  {
    icon: ShieldCheck,
    title: "Quality Assured",
    description: "We supply high-quality plastic products from trusted brands.",
  },
  {
    icon: PackageCheck,
    title: "Wide Product Range",
    description:
      "Houseware, commercial products, industrial plastic solutions and more.",
  },
  {
    icon: Truck,
    title: "Bulk Supply",
    description:
      "Reliable wholesale supply for retailers, institutions and businesses.",
  },
  {
    icon: Users,
    title: "Trusted Partner",
    description:
      "Serving dealers, schools, hospitals, hotels, malls and industries.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="WHY CHOOSE US"
          title="Why GB Goyal Brothers?"
          description="We are committed to providing premium products, competitive pricing and dependable service for every customer."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-5 top-4 text-5xl font-extrabold text-slate-100"
                >
                  0{index + 1}
                </span>

                <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-blue-700 text-white shadow-md shadow-blue-700/25">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </div>

                <h3 className="relative mt-6 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="relative mt-2 text-sm leading-6 text-slate-600">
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

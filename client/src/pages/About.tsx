import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarDays, FileText, MapPin, Users } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { brandNames as brands, tileTints } from "@/lib/site";


const highlights = [
  { value: "2011", label: "Established" },
  { value: "GST", label: "Registered Business" },
  { value: "12+", label: "Trusted Brands" },
  { value: "Delhi NCR", label: "Supply Network" },
];

const companyInfo = [
  { icon: Building2, label: "Firm Name", value: ["Goyal Brothers"] },
  { icon: FileText, label: "Nature of Business", value: ["Distributor & Wholesale Supplier"] },
  { icon: CalendarDays, label: "Established", value: ["2011"] },
  { icon: Users, label: "Partners", value: ["Manish Goyal", "Pramod Goyal"] },
  { icon: FileText, label: "GSTIN", value: ["07AAJFG9258K1ZS"] },
  {
    icon: MapPin,
    label: "Address",
    value: ["Plot No. 45A,", "Khasra No. 22/7,", "Matiala Extension,", "Delhi – 110059"],
  },
];

export default function About() {
  return (
    <MainLayout>
      {/* Hero */}
      <PageHero
        eyebrow="ABOUT US"
        breadcrumb="About"
        title="About GB Goyal Brothers"
        description="Trusted Distributor of Household & Commercial Products Since 2011."
      />

      {/* About */}
      <section className="bg-[#141414] py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
            <div>
              <SectionHeading
                align="left"
                eyebrow="WHO WE ARE"
                title="About GB Goyal Brothers"
              />

              <p className="mt-6 text-lg leading-8 text-neutral-400">
                GB Goyal Brothers is a Delhi-based distributor and wholesale
                supplier of premium household, kitchenware, storage and
                commercial plastic products. Since 2011, we have been supplying
                quality products to retailers, wholesalers, institutions,
                schools, hotels, hospitals, offices and businesses across Delhi NCR.
              </p>

              <dl className="mt-10 grid grid-cols-2 gap-4">
                {highlights.map((item, index) => (
                  <div
                    key={item.label}
                    className={`rounded-3xl ${tileTints[index % tileTints.length]} p-6`}
                  >
                    <dd className="text-3xl font-semibold tracking-[-0.02em] text-white sm:text-4xl">
                      {item.value}
                    </dd>
                    <dt className="mt-1 text-sm font-medium text-neutral-400">{item.label}</dt>
                  </div>
                ))}
              </dl>

              <Button
                asChild
                className="mt-10 h-12 rounded-full bg-brand-400 px-7 text-base font-semibold text-black hover:bg-brand-300"
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="surface-cream rounded-3xl p-6 ring-1 ring-white/10 sm:p-8 lg:self-start">
              <h2 className="text-xl font-semibold text-neutral-100">Company Information</h2>

              <dl className="mt-6 divide-y divide-white/10">
                {companyInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141414] text-brand-300 shadow-sm">
                        <Icon aria-hidden="true" className="h-5 w-5" />
                      </span>
                      <div>
                        <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
                          {item.label}
                        </dt>
                        <dd className="mt-1 font-medium leading-7 text-neutral-100">
                          {item.value.map((line) => (
                            <span key={line} className="block">
                              {line}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="surface-dark py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading tone="dark" eyebrow="OUR BRANDS" title="Brands We Deal In" />

          <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((brand) => (
              <div
                key={brand}
                className="line-border flex h-20 items-center justify-center rounded-2xl bg-white/[0.04] px-4 text-center backdrop-blur transition hover:-translate-y-1 hover:bg-white/[0.08]"
              >
                <h3 className="text-base font-semibold text-white">{brand}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

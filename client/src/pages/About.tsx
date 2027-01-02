import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarDays, FileText, MapPin, Users } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import SectionHeading from "../components/common/SectionHeading";
import { Button } from "@/components/ui/button";
import { brandNames as brands } from "@/lib/site";
import { btnInk } from "@/lib/styles";
import { cn } from "@/lib/utils";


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
        title="About Goyal Brothers"
        description="Trusted Distributor of Household & Commercial Products Since 2011."
      />

      {/* About */}
      <section className="bg-paper py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
            <div>
              <SectionHeading
                align="left"
                eyebrow="WHO WE ARE"
                title="About Goyal Brothers"
              />

              <p className="mt-6 text-lg leading-8 text-neutral-600">
                Goyal Brothers is a Delhi-based distributor and wholesale
                supplier of premium household, kitchenware, storage and
                commercial plastic products. Since 2011, we have been supplying
                quality products to retailers, wholesalers, institutions,
                schools, hotels, hospitals, offices and businesses across Delhi NCR.
              </p>

              <dl className="mt-10 grid grid-cols-2 border-l border-t border-ink/10">
                {highlights.map((item, index) => (
                  <div
                    key={item.label}
                    data-reveal
                    style={{ ["--reveal-delay" as string]: `${index * 90}ms` }}
                    className="flex flex-col border-b border-r border-ink/10 p-6 sm:p-8"
                  >
                    <dd className="font-display order-1 text-[44px] leading-none text-ink sm:text-[60px]">
                      {item.value}
                    </dd>
                    <dt className="order-2 mt-3 text-[10px] font-medium uppercase tracking-[0.24em] text-clay">{item.label}</dt>
                  </div>
                ))}
              </dl>

              <Button
                asChild
                className={cn(btnInk, "group mt-10")}
              >
                <Link to="/products">
                  Explore Products
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>

            <div className="bg-tile p-6 ring-1 ring-ink/10 sm:p-10 lg:self-start">
              <h2 className="font-display text-[36px] leading-none text-ink">Company Information</h2>

              <dl className="mt-8 divide-y divide-ink/10">
                {companyInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-clay">
                        <Icon aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />
                      </span>
                      <div>
                        <dt className="text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-500">
                          {item.label}
                        </dt>
                        <dd className="mt-1 leading-7 text-ink">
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
      <section className="surface-cream py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading tone="dark" eyebrow="OUR BRANDS" title="Brands We Deal In" />

          <div className="mt-10 grid grid-cols-2 border-l border-t border-ink/10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {brands.map((brand) => (
              <div
                key={brand}
                className="flex h-28 items-center justify-center border-b border-r border-ink/10 px-4 text-center transition-colors duration-500 hover:bg-ink hover:text-paper"
              >
                <h3 className="font-display text-[26px]">{brand}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}

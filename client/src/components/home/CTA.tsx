import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Phone, Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

const highlights = ["Bulk Orders", "Wholesale Supply", "Delhi NCR Delivery"];

export default function CTA() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-none surface-dark p-8 text-black sm:p-12 lg:p-14">

          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            {/* Left */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-black">
                REQUEST A QUOTE
              </p>

              <h2 className="mt-4 text-4xl font-normal leading-[1.02] tracking-[-0.02em] text-balance sm:text-5xl lg:text-6xl">
                Need Plastic Products <span className="text-accent">in Bulk?</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-neutral-700 sm:text-lg">
                We supply premium household, commercial and industrial plastic
                products to retailers, schools, hospitals, hotels, offices,
                malls and factories across Delhi NCR.
              </p>

              <ul className="mt-7 flex flex-wrap gap-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-sm font-medium ring-1 ring-neutral-200"
                  >
                    <Check aria-hidden="true" className="h-4 w-4 text-black" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right */}
            <div className="line-border flex flex-col gap-3 rounded-none bg-neutral-50 p-4 backdrop-blur sm:p-5">
              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-white text-base font-semibold text-black hover:bg-brand-300 hover:text-black"
              >
                <Link to="/quote">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  Request Quote
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-neutral-100 text-base font-semibold text-black ring-1 ring-neutral-200 hover:bg-neutral-200"
              >
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-5 w-5" />
                  Call Now
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-transparent text-base font-semibold text-black ring-1 ring-neutral-200 hover:bg-neutral-100"
              >
                <a href={`mailto:${site.email}`}>
                  <Mail aria-hidden="true" className="h-5 w-5" />
                  Email Us
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

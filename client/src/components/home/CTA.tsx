import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Check, Phone, Mail, MessageCircle } from "lucide-react";
import { site } from "@/lib/site";

const highlights = ["Bulk Orders", "Wholesale Supply", "PAN India Delivery"];

export default function CTA() {
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="relative isolate overflow-hidden rounded-[2rem] mesh-dark p-8 text-white sm:p-12 lg:p-14">
          <div
            aria-hidden="true"
            className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-brand-500/35 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -left-16 -z-10 h-80 w-80 rounded-full bg-lime-400/15 blur-3xl"
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_1fr]">
            {/* Left */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-300">
                REQUEST A QUOTE
              </p>

              <h2 className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-balance sm:text-5xl lg:text-6xl">
                Need Plastic Products <span className="text-gradient">in Bulk?</span>
              </h2>

              <p className="mt-5 max-w-xl text-base leading-7 text-neutral-300 sm:text-lg">
                We supply premium household, commercial and industrial plastic
                products to retailers, schools, hospitals, hotels, offices,
                malls and factories across India.
              </p>

              <ul className="mt-7 flex flex-wrap gap-2.5">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15"
                  >
                    <Check aria-hidden="true" className="h-4 w-4 text-lime-300" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right */}
            <div className="glow-border flex flex-col gap-3 rounded-3xl bg-white/[0.04] p-4 backdrop-blur sm:p-5">
              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-white text-base font-semibold text-neutral-950 hover:bg-lime-200 hover:text-neutral-950"
              >
                <Link to="/quote">
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  Request Quote
                </Link>
              </Button>

              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-white/10 text-base font-semibold text-white ring-1 ring-white/20 hover:bg-white/20"
              >
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-5 w-5" />
                  Call Now
                </a>
              </Button>

              <Button
                asChild
                size="lg"
                className="h-13 w-full rounded-full bg-transparent text-base font-semibold text-white ring-1 ring-white/20 hover:bg-white/10"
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

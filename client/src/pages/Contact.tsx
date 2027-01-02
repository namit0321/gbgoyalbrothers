import type { ReactNode } from "react";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import { Phone, Mail, MapPin, MessageCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";
import { btnInk, btnLine, btnWhatsapp } from "@/lib/styles";
import { cn } from "@/lib/utils";

const inputClass = "field";

function InfoRow({
  icon,
  title,
  children,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border-t border-ink/10 pt-5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/15 text-clay">
        {icon}
      </span>
      <div>
        <h3 className="text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-500">{title}</h3>
        <div className="mt-1.5 text-ink">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  return (
    <MainLayout>
      {/* Hero */}
      <PageHero
        eyebrow="CONTACT"
        breadcrumb="Contact"
        title="Contact Us"
        description="Have a question or need a quotation? Get in touch with our team. We're here to help you with all your plastic product requirements."
      />

      {/* Contact Section */}
      <section className="surface-cream py-8 md:py-12">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Contact Information */}
          <div className="bg-paper p-6 ring-1 ring-ink/10 sm:p-10">
            <h2 className="font-display text-4xl text-ink">Get in Touch</h2>

            <p className="mt-3 leading-7 text-neutral-500">
              Contact us for wholesale orders, product enquiries, dealership
              opportunities and bulk quotations.
            </p>

            <div className="mt-8 space-y-5">
              <InfoRow icon={<Phone aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />} title="Phone">
                <a href={site.phoneHref} className="block font-medium hover:text-black">
                  {site.phoneDisplay}
                </a>
                <a href={site.phone2Href} className="mt-1 block font-medium hover:text-black">
                  {site.phone2Display}
                </a>
              </InfoRow>

              <InfoRow icon={<Mail aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />} title="Email">
                <a href={`mailto:${site.email}`} className="break-all font-medium hover:text-black">
                  {site.email}
                </a>
              </InfoRow>

              <InfoRow icon={<MapPin aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />} title="Office Address">
                <p className="leading-7">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </InfoRow>

              <InfoRow icon={<FileText aria-hidden="true" className="h-4 w-4" strokeWidth={1.6} />} title="GSTIN">
                <p className="font-medium">{site.gstin}</p>
              </InfoRow>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <Button
                asChild
                className={cn(btnWhatsapp, "px-4")}
              >
                <a
                  href={`https://wa.me/${site.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>

              <Button asChild variant="outline" className={cn(btnLine, "px-4")}>
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now
                </a>
              </Button>

              <Button asChild variant="outline" className={cn(btnLine, "px-4")}>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  Get Directions
                </a>
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-paper p-6 ring-1 ring-ink/10 sm:p-10">
            <h2 className="font-display text-4xl text-ink">Send us a Message</h2>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="field-label">Your Name</span>
                  <input type="text" placeholder="Your Name" className={inputClass} />
                </label>

                <label className="block">
                  <span className="field-label">Mobile Number</span>
                  <input type="tel" placeholder="Mobile Number" className={inputClass} />
                </label>
              </div>

              <label className="block">
                <span className="field-label">Email Address</span>
                <input type="email" placeholder="Email Address" className={inputClass} />
              </label>

              <label className="block">
                <span className="field-label">Message</span>
                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className={`${inputClass} h-auto py-3`}
                />
              </label>

              <Button className={cn(btnInk, "w-full")}>
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Map link */}
      <section className="surface-cream pb-10 md:pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="grain group relative flex min-h-[220px] items-center justify-center overflow-hidden bg-ink p-8 text-center text-paper"
          >
            <div className="relative">
              <MapPin aria-hidden="true" className="mx-auto h-7 w-7 text-[#c9b69f] transition group-hover:-translate-y-1" strokeWidth={1.4} />
              <p className="font-display mt-4 text-[40px] leading-none sm:text-[56px]">Open in Google Maps</p>
              <p className="mt-3 text-[11px] font-medium uppercase tracking-[0.26em] text-neutral-400">Matiala Extension, New Delhi – 110059</p>
            </div>
          </a>
        </div>
      </section>
    </MainLayout>
  );
}

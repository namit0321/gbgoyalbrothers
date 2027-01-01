import type { ReactNode } from "react";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import { Phone, Mail, MapPin, MessageCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site";

const inputClass =
  "h-12 w-full rounded-xl border border-neutral-200 bg-neutral-50 px-4 text-base text-neutral-900 transition placeholder:text-neutral-400 focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-100";

function InfoRow({
  icon,
  title,
  tone = "bg-brand-500 text-white",
  children,
}: {
  icon: ReactNode;
  title: string;
  tone?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${tone}`}>
        {icon}
      </span>
      <div>
        <h3 className="text-sm font-semibold text-neutral-500">{title}</h3>
        <div className="mt-1 text-neutral-900">{children}</div>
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
      <section className="mesh-cream py-14 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr]">
          {/* Contact Information */}
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Get in Touch</h2>

            <p className="mt-3 leading-7 text-neutral-600">
              Contact us for wholesale orders, product enquiries, dealership
              opportunities and bulk quotations.
            </p>

            <div className="mt-8 space-y-6">
              <InfoRow icon={<Phone aria-hidden="true" className="h-5 w-5" />} title="Phone">
                <a href={site.phoneHref} className="font-medium hover:text-brand-700">
                  {site.phoneDisplay}
                </a>
              </InfoRow>

              <InfoRow icon={<Mail aria-hidden="true" className="h-5 w-5" />} title="Email" tone="bg-violet-500 text-white">
                <a href={`mailto:${site.email}`} className="break-all font-medium hover:text-brand-700">
                  {site.email}
                </a>
              </InfoRow>

              <InfoRow icon={<MapPin aria-hidden="true" className="h-5 w-5" />} title="Office Address" tone="bg-orange-400 text-white">
                <p className="leading-7">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </InfoRow>

              <InfoRow icon={<FileText aria-hidden="true" className="h-5 w-5" />} title="GSTIN" tone="bg-lime-300 text-neutral-950">
                <p className="font-medium">{site.gstin}</p>
              </InfoRow>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <Button
                asChild
                className="h-11 rounded-full bg-[#25D366] font-semibold text-white hover:bg-[#1ebe5b]"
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

              <Button asChild variant="outline" className="h-11 rounded-full border-neutral-300 font-semibold">
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now
                </a>
              </Button>

              <Button asChild variant="outline" className="h-11 rounded-full border-neutral-300 font-semibold">
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer">
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                  Get Directions
                </a>
              </Button>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Send us a Message</h2>

            <form className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-neutral-700">Your Name</span>
                  <input type="text" placeholder="Your Name" className={inputClass} />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-semibold text-neutral-700">Mobile Number</span>
                  <input type="tel" placeholder="Mobile Number" className={inputClass} />
                </label>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-neutral-700">Email Address</span>
                <input type="email" placeholder="Email Address" className={inputClass} />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-semibold text-neutral-700">Message</span>
                <textarea
                  rows={6}
                  placeholder="Write your message..."
                  className={`${inputClass} h-auto py-3`}
                />
              </label>

              <Button className="h-12 w-full rounded-full bg-neutral-950 text-base font-semibold text-white hover:bg-neutral-800">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </section>

      {/* Map link */}
      <section className="mesh-cream pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <a
            href={site.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex min-h-[180px] items-center justify-center overflow-hidden mesh-dark rounded-3xl p-8 text-center text-white"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] [background-size:32px_32px]"
            />
            <div className="relative">
              <MapPin aria-hidden="true" className="mx-auto h-8 w-8 text-red-400 transition group-hover:-translate-y-1" />
              <p className="mt-3 text-lg font-semibold">Open in Google Maps</p>
              <p className="mt-1 text-sm text-neutral-300">Matiala Extension, New Delhi – 110059</p>
            </div>
          </a>
        </div>
      </section>
    </MainLayout>
  );
}

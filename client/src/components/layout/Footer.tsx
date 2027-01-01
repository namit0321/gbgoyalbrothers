import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";

const footerCategories = [
  "Storage Containers",
  "Lunch Boxes",
  "Dustbins",
  "Kitchenware",
  "Borosilicate Glassware",
  "Ice Boxes",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-dark text-neutral-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white p-1.5">
                <img
                  src="/images/logo.png"
                  alt=""
                  width={40}
                  height={40}
                  loading="lazy"
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div>
                <h2 className="text-lg font-extrabold leading-none text-white">
                  GB GOYAL BROTHERS
                </h2>
                <p className="mt-1 text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                  A Unit of Distributions
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xs text-sm leading-6 text-neutral-400">
              Distributor and wholesale supplier of household, kitchenware,
              storage and commercial plastic products since {site.established}.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/quote" className="transition hover:text-white">
                  Request Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white">Popular Categories</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerCategories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/products?category=${encodeURIComponent(category)}`}
                    className="transition hover:text-white"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-white">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={site.phoneHref} className="flex items-center gap-3 transition hover:text-white">
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-400" />
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.phone2Href} className="flex items-center gap-3 transition hover:text-white">
                  <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-400" />
                  {site.phone2Display}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${site.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4 shrink-0 text-green-400" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="flex items-center gap-3 break-all transition hover:text-white">
                  <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-400" />
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition hover:text-white"
                >
                  <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
                  <span>Plot No. 45A, Khasra No. 22/7, Matiala Extension, New Delhi – 110059</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm text-neutral-400 md:flex-row md:items-center md:justify-between">
          <p>© {year} GB Goyal Brothers. All Rights Reserved. GSTIN: {site.gstin}</p>

          <p>
            Website Designed &amp; Developed by{" "}
            <a
              href="https://www.linkedin.com/in/namit-goyal-4a05773b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-neutral-200 transition-colors duration-300 hover:text-brand-400"
            >
              Namit Goyal
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

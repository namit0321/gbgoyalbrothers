import { Link } from "react-router-dom";
import { navLinks, site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";
import { categoryPath } from "@/lib/seo";
import { policies } from "@/lib/policies";

const footerCategories = [
  "Dustbins",
  "Lunch Boxes",
  "Steel Bottles & Flasks",
  "Storage Containers",
  "Kitchenware",
  "Ice Boxes",
];

const headingClass = "text-[10px] font-medium uppercase tracking-[0.3em] text-[#c9b69f]";
const linkClass = "link-draw transition-colors duration-300 hover:text-paper";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain bg-ink text-neutral-400">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/images/logo.png"
                alt=""
                width={44}
                height={44}
                loading="lazy"
                className="h-11 w-11 rounded-full bg-white object-contain p-1"
              />
              <div>
                <h2 className="font-display text-[28px] leading-none text-paper">Goyal Brothers</h2>
                <p className="mt-1.5 text-[9px] uppercase tracking-[0.34em] text-neutral-400">A Unit of Distributions</p>
              </div>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-6">
              Distributor and wholesale supplier of household, kitchenware, storage and commercial
              plastic products across Delhi NCR since {site.established}.
            </p>
          </div>

          {/* Pages */}
          <div>
            <h3 className={headingClass}>Company</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/quote" className={linkClass}>
                  Request Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className={headingClass}>Shop</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {footerCategories.map((category) => (
                <li key={category}>
                  <Link to={categoryPath(category)} className={linkClass}>
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className={headingClass}>Get in touch</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href={site.phoneHref} className={linkClass}>
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={site.phone2Href} className={linkClass}>
                  {site.phone2Display}
                </a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${linkClass} break-all`}>
                  {site.email}
                </a>
              </li>
              <li>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Plot No. 45A, Khasra No. 22/7, Matiala Extension, New Delhi – 110059
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-neutral-400 md:flex-row md:items-center md:justify-between">
          <p>© {year} Goyal Brothers. All Rights Reserved. GSTIN: {site.gstin}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {policies.map((policy) => (
              <li key={policy.path}>
                <Link to={policy.path} className={linkClass}>
                  {policy.title.replace(" & Cancellation", "").replace(" & Delivery", "")}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Website Designed &amp; Developed by{" "}
            <a
              href="https://www.linkedin.com/in/namit-goyal-4a05773b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-neutral-300 transition hover:text-white"
            >
              Namit Goyal
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

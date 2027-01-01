import { Link } from "react-router-dom";
import { navLinks, site } from "@/lib/site";
import { whatsappHref } from "@/lib/contact";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06] bg-[#0a0a0a] text-neutral-400">
      <div className="mx-auto max-w-6xl px-5 py-12">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt=""
              width={40}
              height={40}
              loading="lazy"
              className="h-10 w-10 rounded-xl bg-white object-contain p-1"
            />
            <div>
              <h2 className="text-base font-semibold text-white">GB Goyal Brothers</h2>
              <p className="text-xs text-neutral-500">A Unit of Distributions · Delhi NCR</p>
            </div>
          </div>

          {/* Links */}
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {navLinks.map((link) => (
              <Link key={link.to} to={link.to} className="transition hover:text-white">
                {link.label}
              </Link>
            ))}
            <Link to="/quote" className="transition hover:text-white">
              Request Quote
            </Link>
          </nav>

          {/* Contact */}
          <div className="space-y-1.5 text-sm">
            <p>
              <a href={site.phoneHref} className="text-white transition hover:text-brand-300">
                {site.phoneDisplay}
              </a>
              <span className="mx-2 text-neutral-600">/</span>
              <a href={site.phone2Href} className="text-white transition hover:text-brand-300">
                {site.phone2Display}
              </a>
            </p>
            <p>
              <a href={`mailto:${site.email}`} className="break-all transition hover:text-white">
                {site.email}
              </a>
            </p>
            <p>
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                WhatsApp
              </a>
              <span className="mx-2 text-neutral-600">·</span>
              <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">
                Matiala Extension, New Delhi – 110059
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.06] pt-6 text-xs text-neutral-500 md:flex-row md:justify-between">
          <p>© {year} GB Goyal Brothers. All Rights Reserved. GSTIN: {site.gstin}</p>
          <p>
            Website Designed &amp; Developed by{" "}
            <a
              href="https://www.linkedin.com/in/namit-goyal-4a05773b9/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-neutral-300 transition hover:text-brand-300"
            >
              Namit Goyal
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

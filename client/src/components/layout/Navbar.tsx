import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/lib/site";
import QuoteListLink from "../quote/QuoteListLink";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // The mobile menu remembers the page it was opened on, so it closes by
  // itself whenever the page changes
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuOpen = openOn === location.pathname;
  const setMenuOpen = (open: boolean) => setOpenOn(open ? location.pathname : null);

  // Add a shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Stop the page behind the mobile menu from scrolling, and close on Escape
  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-500",
        scrolled
          ? "border-ink/10 bg-paper/85 shadow-[0_10px_40px_-20px_rgba(60,45,30,0.25)] backdrop-blur-xl"
          : "border-transparent bg-paper"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Goyal Brothers"
            width={56}
            height={56}
            className="h-11 w-11 shrink-0 rounded-full bg-white object-contain p-1 ring-1 ring-ink/10 md:h-12 md:w-12"
          />

          <div className="min-w-0">
            <p className="font-display truncate text-[22px] leading-none text-ink sm:text-[26px]">
              Goyal Brothers
            </p>

            <p className="mt-1.5 hidden text-[9px] font-medium uppercase tracking-[0.34em] text-clay sm:block">
              A UNIT OF DISTRIBUTIONS
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-8 lg:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "link-draw py-1 text-[11px] font-medium uppercase tracking-[0.24em] transition-colors duration-300",
                  isActive ? "text-ink" : "text-neutral-500 hover:text-ink"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          <QuoteListLink className="mr-1" />
          <Button
            asChild
            variant="ghost"
            className="h-10 rounded-none px-3 text-[11px] font-medium uppercase tracking-[0.16em] text-neutral-700 hover:bg-transparent hover:text-ink"
          >
            <a href={site.phoneHref}>
              <Phone aria-hidden="true" className="h-3.5 w-3.5 text-clay" />
              {site.phoneDisplay}
            </a>
          </Button>

          <Button
            asChild
            className="group h-10 rounded-none bg-ink px-6 text-[11px] font-medium uppercase tracking-[0.22em] text-paper hover:bg-black"
          >
            <Link to="/quote">
              Request Quote
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Quote list and menu buttons on phones */}
        <div className="flex items-center gap-2 lg:hidden">
        <QuoteListLink className="h-11 w-11" />
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="rounded-full border border-ink/15 p-2.5 text-ink transition hover:border-ink lg:hidden"
        >
          <Menu aria-hidden="true" className="h-6 w-6" />
        </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[999] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-neutral-950/50 backdrop-blur-sm [animation:fadeIn_200ms_ease-out]"
          />

          <div className="absolute inset-y-0 right-0 z-10 flex h-dvh w-[85%] max-w-[360px] flex-col bg-paper shadow-2xl [animation:slideIn_350ms_cubic-bezier(0.2,0.7,0.2,1)]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt=""
                  className="h-10 w-10 rounded-lg bg-white object-contain p-0.5"
                />
                <div>
                  <p className="font-display text-[22px] leading-none text-ink">
                    Goyal Brothers
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-neutral-500">
                    A UNIT OF DISTRIBUTIONS
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-100"
              >
                <X aria-hidden="true" className="h-6 w-6" />
              </button>
            </div>

            {/* Navigation */}
            <nav aria-label="Mobile" className="flex flex-col gap-1 px-3 py-4">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === "/"}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "font-display flex items-center justify-between border-b border-ink/10 px-3 py-4 text-[28px] leading-none transition-colors",
                      isActive ? "text-ink" : "text-neutral-500 hover:text-ink"
                    )
                  }
                >
                  {link.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 opacity-40" />
                </NavLink>
              ))}
            </nav>

            {/* Bottom Buttons */}
            <div className="mt-auto space-y-3 border-t border-neutral-200 p-5">
              <Button
                asChild
                variant="outline"
                className="h-12 w-full rounded-none border-ink/20 bg-transparent text-[11px] font-medium uppercase tracking-[0.22em] text-ink"
              >
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now
                </a>
              </Button>

              <p className="text-center text-sm text-neutral-500">
                Or call{" "}
                <a href={site.phone2Href} className="font-medium text-ink">
                  {site.phone2Display}
                </a>
              </p>

              <Button
                asChild
                className="h-12 w-full rounded-none bg-ink text-[11px] font-medium uppercase tracking-[0.22em] text-paper hover:bg-black"
              >
                <Link to="/quote" onClick={() => setMenuOpen(false)}>
                  Request Quote
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

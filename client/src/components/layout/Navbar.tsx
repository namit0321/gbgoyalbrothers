import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/lib/site";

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
        "fixed inset-x-0 top-0 z-50 border-b bg-black/80 backdrop-blur-xl transition-shadow duration-300",
        scrolled
          ? "border-white/10 shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
          : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/images/logo.png"
            alt="GB Goyal Brothers"
            width={56}
            height={56}
            className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1 md:h-14 md:w-14"
          />

          <div className="min-w-0">
            <p className="truncate text-base font-extrabold leading-none tracking-tight text-white sm:text-lg md:text-xl">
              GB GOYAL BROTHERS
            </p>

            <p className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-400 sm:block">
              A UNIT OF DISTRIBUTIONS
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main"
          className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                  isActive
                    ? "bg-brand-400 text-black shadow-sm"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                )
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-2 lg:flex">
          <Button
            asChild
            variant="ghost"
            className="h-10 rounded-full px-4 font-semibold text-neutral-300"
          >
            <a href={site.phoneHref}>
              <Phone aria-hidden="true" className="h-4 w-4 text-brand-300" />
              {site.phoneDisplay}
            </a>
          </Button>

          <Button
            asChild
            className="h-10 rounded-full bg-brand-400 px-5 font-semibold text-black shadow-md shadow-brand-400/20 hover:bg-brand-300"
          >
            <Link to="/quote">
              Request Quote
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
          className="rounded-xl border border-white/10 bg-[#141414] p-2.5 text-neutral-300 shadow-sm transition hover:bg-white/5 lg:hidden"
        >
          <Menu aria-hidden="true" className="h-6 w-6" />
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-[999] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            onClick={() => setMenuOpen(false)}
            className="absolute inset-0 bg-neutral-950/50 backdrop-blur-sm [animation:fadeIn_200ms_ease-out]"
          />

          <div className="absolute inset-y-0 right-0 z-10 flex h-dvh w-[85%] max-w-[360px] flex-col bg-[#141414] shadow-2xl [animation:slideIn_250ms_ease-out]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt=""
                  className="h-10 w-10 rounded-lg bg-white object-contain p-0.5"
                />
                <div>
                  <p className="text-base font-extrabold leading-none text-white">
                    GB GOYAL BROTHERS
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.25em] text-neutral-400">
                    A UNIT OF DISTRIBUTIONS
                  </p>
                </div>
              </div>

              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMenuOpen(false)}
                className="rounded-full p-2 text-neutral-400 transition hover:bg-white/5"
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
                      "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition",
                      isActive
                        ? "bg-brand-400/10 text-brand-300"
                        : "text-neutral-300 hover:bg-white/5"
                    )
                  }
                >
                  {link.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 opacity-40" />
                </NavLink>
              ))}
            </nav>

            {/* Bottom Buttons */}
            <div className="mt-auto space-y-3 border-t border-white/10 p-5">
              <Button
                asChild
                variant="outline"
                className="h-12 w-full rounded-full border-brand-200 text-base font-semibold text-brand-300"
              >
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now
                </a>
              </Button>

              <p className="text-center text-sm text-neutral-400">
                Or call{" "}
                <a href={site.phone2Href} className="font-semibold text-white">
                  {site.phone2Display}
                </a>
              </p>

              <Button
                asChild
                className="h-12 w-full rounded-full bg-brand-400 text-base font-semibold text-black hover:bg-brand-300"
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

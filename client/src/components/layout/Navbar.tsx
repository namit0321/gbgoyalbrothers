import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { navLinks, site } from "@/lib/site";
import CartLink from "@/components/cart/CartLink";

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
        "fixed inset-x-0 top-0 z-50 border-b border-neutral-200 bg-white transition-shadow duration-300",
        scrolled
          ? "border-neutral-200 shadow-[0_8px_30px_rgba(10,10,10,0.06)]"
          : "border-transparent"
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
            className="h-12 w-12 shrink-0 rounded-xl bg-white object-contain p-1 md:h-14 md:w-14"
          />

          <div className="min-w-0">
            <p className="truncate text-base font-black uppercase leading-none tracking-[0.02em] text-black sm:text-lg md:text-xl">
              GOYAL BROTHERS
            </p>

            <p className="mt-1 hidden text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-500 sm:block">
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
                  "border-b-2 py-2 text-xs font-bold uppercase tracking-[0.2em] transition-colors",
                  isActive
                    ? "border-black text-black"
                    : "border-transparent text-neutral-500 hover:border-black hover:text-black"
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
            className="h-10 rounded-none px-3 text-xs font-bold uppercase tracking-[0.12em] text-neutral-800"
          >
            <a href={site.phoneHref}>
              <Phone aria-hidden="true" className="h-4 w-4 text-black" />
              {site.phoneDisplay}
            </a>
          </Button>

          <Button
            asChild
            className="h-10 rounded-none bg-black px-5 text-xs font-bold uppercase tracking-[0.15em] text-white hover:bg-neutral-800"
          >
            <Link to="/quote">
              Request Quote
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Button>

          <CartLink />
        </div>

        {/* Mobile: cart and menu buttons */}
        <div className="flex items-center gap-1 lg:hidden">
          <CartLink />
          <button
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
            className="border border-neutral-300 bg-white p-2.5 text-black transition hover:bg-neutral-100"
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

          <div className="absolute inset-y-0 right-0 z-10 flex h-dvh w-[85%] max-w-[360px] flex-col bg-white shadow-2xl [animation:slideIn_250ms_ease-out]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/logo.png"
                  alt=""
                  className="h-10 w-10 rounded-lg bg-white object-contain p-0.5"
                />
                <div>
                  <p className="text-base font-extrabold leading-none text-black">
                    GOYAL BROTHERS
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
                      "flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition",
                      isActive
                        ? "bg-neutral-100 text-black"
                        : "text-neutral-700 hover:bg-neutral-100"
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
                className="h-12 w-full rounded-full border-neutral-300 text-base font-semibold text-black"
              >
                <a href={site.phoneHref}>
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Call Now
                </a>
              </Button>

              <p className="text-center text-sm text-neutral-500">
                Or call{" "}
                <a href={site.phone2Href} className="font-semibold text-black">
                  {site.phone2Display}
                </a>
              </p>

              <Button
                asChild
                className="h-12 w-full rounded-full bg-black text-base font-semibold text-white hover:bg-neutral-800"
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

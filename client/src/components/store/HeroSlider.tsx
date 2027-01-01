import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Slide {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  href: string;
  tone: "light" | "dark";
}

const SLIDE_TIME = "6s";

const pad = (n: number) => String(n).padStart(2, "0");

// Full-width banner. Each slide shows for a few seconds while a thin line
// fills under it; hovering pauses it, and on phones it can be swiped.
export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  // The filling line decides when to move on, so pausing it also pauses the
  // slideshow. People who ask for less motion get no autoplay at all.
  const onLineEnd = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    go(1);
  };

  const active = slides[index];
  const dark = active.tone === "dark";

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
      }}
    >
      <div
        className="flex transition-transform duration-[900ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => {
          const isDark = slide.tone === "dark";
          const isActive = i === index;
          const rise = (delay: number) =>
            isActive ? { className: "fade-up", style: { animationDelay: `${delay}ms` } } : { className: "opacity-0" };

          return (
            <div
              key={slide.title}
              aria-hidden={!isActive}
              className={cn("w-full shrink-0", isDark ? "grain bg-ink text-paper" : "bg-tile text-ink")}
            >
              <div className="mx-auto grid min-h-[600px] max-w-7xl items-center gap-8 px-5 pb-24 pt-10 sm:px-8 md:min-h-[680px] md:grid-cols-[1fr_1fr] md:gap-12 md:py-16">
                <div className="order-2 md:order-1">
                  <p
                    {...rise(0)}
                    className={cn(
                      "eyebrow flex items-center gap-3",
                      isDark ? "text-[#c9b69f]" : "text-clay",
                      rise(0).className
                    )}
                  >
                    <span aria-hidden="true" className="h-px w-8 bg-current" />
                    {slide.eyebrow}
                  </p>
                  <h2
                    {...rise(120)}
                    className={cn(
                      "font-display mt-5 text-[56px] leading-[0.92] min-[400px]:text-[64px] sm:text-[96px] lg:text-[124px]",
                      rise(120).className
                    )}
                  >
                    {slide.title}
                  </h2>
                  <p
                    {...rise(240)}
                    className={cn(
                      "mt-6 max-w-sm text-[15px] leading-7",
                      isDark ? "text-neutral-300" : "text-neutral-600",
                      rise(240).className
                    )}
                  >
                    {slide.text}
                  </p>
                  <div {...rise(360)} className={cn("mt-9 flex flex-wrap items-center gap-x-8 gap-y-4", rise(360).className)}>
                    <Link
                      to={slide.href}
                      tabIndex={isActive ? 0 : -1}
                      className={cn(
                        "group inline-flex h-12 items-center gap-3 px-9 text-[11px] font-medium uppercase tracking-[0.26em] transition-colors duration-300",
                        isDark ? "bg-paper text-ink hover:bg-white" : "bg-ink text-paper hover:bg-black"
                      )}
                    >
                      Shop now
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                    <Link
                      to="/quote"
                      tabIndex={isActive ? 0 : -1}
                      className="link-draw text-[11px] font-medium uppercase tracking-[0.26em]"
                    >
                      Get a quote
                    </Link>
                  </div>
                </div>

                {/* Photo in an arched frame */}
                <Link
                  to={slide.href}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="order-1 mx-auto block w-full max-w-[300px] sm:max-w-[400px] md:order-2 md:max-w-[480px]"
                >
                  <div
                    className={cn(
                      "overflow-hidden rounded-t-[999px]",
                      isDark ? "bg-sand" : "bg-paper shadow-[0_40px_80px_-40px_rgba(60,45,30,0.35)]"
                    )}
                  >
                    <img
                      key={isActive ? `on-${index}` : "off"}
                      src={slide.image}
                      alt={slide.imageAlt}
                      loading={i === 0 ? "eager" : "lazy"}
                      fetchPriority={i === 0 ? "high" : "auto"}
                      decoding="async"
                      width={700}
                      height={875}
                      className={cn(
                        "aspect-[4/5] w-full object-contain px-8 pb-8 pt-14 mix-blend-multiply",
                        isActive && "slow-zoom"
                      )}
                    />
                  </div>
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Counter, progress lines and arrows */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div
          className={cn(
            "mx-auto flex max-w-7xl items-center gap-5 px-5 pb-7 sm:px-8",
            dark ? "text-paper" : "text-ink"
          )}
        >
          <p className="font-display text-lg tabular-nums" aria-live="polite">
            {pad(index + 1)}
            <span className="mx-1.5 opacity-40">/</span>
            <span className="opacity-40">{pad(slides.length)}</span>
          </p>

          <div className="pointer-events-auto flex flex-1 gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Show ${slide.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className="group relative h-6 flex-1 sm:max-w-[120px]"
              >
                <span className="absolute inset-x-0 top-1/2 h-px bg-current opacity-25" />
                {i === index && (
                  <span
                    key={`line-${index}`}
                    onAnimationEnd={onLineEnd}
                    style={{ ["--slide-time" as string]: SLIDE_TIME }}
                    className={cn("fill-line absolute inset-x-0 top-1/2 h-px bg-current", paused && "is-paused")}
                  />
                )}
              </button>
            ))}
          </div>

          <div className="pointer-events-auto flex gap-2">
            <button
              type="button"
              aria-label="Previous slide"
              onClick={() => go(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25 transition hover:border-current"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={() => go(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/25 transition hover:border-current"
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

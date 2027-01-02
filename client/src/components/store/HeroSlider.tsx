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

const SLIDE_TIME = "6.5s";
const pad = (n: number) => String(n).padStart(2, "0");

// Editorial banner: a very large serif title that runs into a tall arched
// photo, small captions in the corners like a magazine page, and a thin line
// that fills while each slide shows. Hover pauses it; phones can swipe.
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

  const dark = slides[index].tone === "dark";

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
        className="flex transition-transform duration-[1100ms] ease-[cubic-bezier(0.7,0,0.2,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => {
          const isDark = slide.tone === "dark";
          const isActive = i === index;
          const rise = (delay: number) => (isActive ? { animationDelay: `${delay}ms` } : undefined);
          const riseClass = isActive ? "line-up" : "translate-y-full";

          return (
            <div
              key={slide.title}
              aria-hidden={!isActive}
              className={cn("w-full shrink-0", isDark ? "grain bg-ink text-paper" : "bg-tile text-ink")}
            >
              <div className="relative mx-auto grid min-h-[620px] max-w-7xl grid-rows-[auto_1fr_auto] px-5 pb-24 pt-6 sm:px-8 md:min-h-[min(760px,calc(100svh-7rem))] md:pb-28">
                {/* Corner captions */}
                <div
                  className={cn(
                    "flex items-start justify-between text-[10px] font-medium uppercase tracking-[0.3em]",
                    isDark ? "text-[#c9b69f]" : "text-clay"
                  )}
                >
                  <span>
                    No. {pad(i + 1)} · {slide.eyebrow}
                  </span>
                  <span className="hidden sm:inline">Wholesale · Delhi NCR</span>
                </div>

                <div className="relative grid items-center gap-8 md:grid-cols-12 md:gap-0">
                  {/* Photo in a tall arch */}
                  <Link
                    to={slide.href}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="order-1 mx-auto block w-full max-w-[280px] sm:max-w-[360px] md:order-2 md:col-span-6 md:col-start-7 md:row-start-1 md:max-w-[460px]"
                  >
                    <div
                      className={cn(
                        "relative overflow-hidden rounded-t-[999px]",
                        isDark ? "bg-sand" : "bg-paper shadow-[0_50px_100px_-50px_rgba(60,45,30,0.45)]"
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
                        height={930}
                        className={cn(
                          "aspect-[3/4] w-full object-contain px-8 pb-10 pt-16 mix-blend-multiply",
                          isActive && "slow-zoom"
                        )}
                      />
                    </div>
                  </Link>

                  {/* Title, runs into the photo on wide screens */}
                  <div className="relative z-10 order-2 md:order-1 md:col-span-7 md:col-start-1 md:row-start-1">
                    <h2 className="font-display text-[68px] leading-[0.86] min-[400px]:text-[80px] sm:text-[112px] lg:text-[168px]">
                      {slide.title.split(" ").map((word, w) => (
                        <span key={word + w} className="block overflow-hidden pb-[0.06em]">
                          <span className={cn("block", riseClass, w > 0 && "italic")} style={rise(80 + w * 120)}>
                            {word}
                          </span>
                        </span>
                      ))}
                    </h2>
                    <div className="overflow-hidden">
                      <p
                        className={cn(
                          "mt-6 max-w-sm text-[15px] leading-7",
                          isDark ? "text-neutral-300" : "text-neutral-600",
                          isActive ? "fade-up" : "opacity-0"
                        )}
                        style={isActive ? { animationDelay: "420ms" } : undefined}
                      >
                        {slide.text}
                      </p>
                    </div>
                    <div
                      className={cn("mt-8 flex flex-wrap items-center gap-x-8 gap-y-4", isActive ? "fade-up" : "opacity-0")}
                      style={isActive ? { animationDelay: "540ms" } : undefined}
                    >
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
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Counter, progress lines and arrows */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className={cn("mx-auto flex max-w-7xl items-center gap-5 px-5 pb-7 sm:px-8", dark ? "text-paper" : "text-ink")}>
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
                className="group relative h-6 flex-1 sm:max-w-[140px]"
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
                <span className="sr-only">{slide.title}</span>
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

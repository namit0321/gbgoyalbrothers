import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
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

// Full-width banner that moves to the next slide every few seconds
export default function HeroSlider({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => (i + 1) % slides.length), 5500);
    return () => window.clearInterval(timer);
  }, [paused, slides.length]);

  const go = (step: number) => setIndex((i) => (i + step + slides.length) % slides.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured collections"
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        className="flex transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((slide, i) => {
          const dark = slide.tone === "dark";
          return (
            <div
              key={slide.title}
              aria-hidden={i !== index}
              className={cn("w-full shrink-0", dark ? "bg-black text-white" : "bg-[#efefef] text-black")}
            >
              <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-6 px-5 py-10 sm:px-8 md:min-h-[600px] md:grid-cols-[1fr_1.1fr] md:py-0">
                <div className="order-2 md:order-1">
                  <p className={cn("text-xs font-semibold uppercase tracking-[0.3em]", dark ? "text-neutral-400" : "text-neutral-500")}>
                    {slide.eyebrow}
                  </p>
                  <h2 className="mt-3 text-5xl font-black uppercase leading-[0.9] tracking-[-0.03em] sm:text-7xl lg:text-8xl">
                    {slide.title}
                  </h2>
                  <p className={cn("mt-5 max-w-md text-base leading-7", dark ? "text-neutral-300" : "text-neutral-600")}>
                    {slide.text}
                  </p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Link
                      to={slide.href}
                      tabIndex={i === index ? 0 : -1}
                      className={cn(
                        "inline-flex h-12 items-center px-8 text-sm font-bold uppercase tracking-[0.18em] transition",
                        dark ? "bg-white text-black hover:bg-neutral-200" : "bg-black text-white hover:bg-neutral-800"
                      )}
                    >
                      Shop now
                    </Link>
                    <Link
                      to="/quote"
                      tabIndex={i === index ? 0 : -1}
                      className={cn(
                        "inline-flex h-12 items-center border px-8 text-sm font-bold uppercase tracking-[0.18em] transition",
                        dark ? "border-white/40 hover:border-white" : "border-black/30 hover:border-black"
                      )}
                    >
                      Get a quote
                    </Link>
                  </div>
                </div>

                <Link
                  to={slide.href}
                  tabIndex={-1}
                  aria-hidden="true"
                  className={cn("order-1 block md:order-2", dark && "bg-[#efefef]")}
                >
                  <img
                    src={slide.image}
                    alt={slide.imageAlt}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    width={700}
                    height={700}
                    className="mx-auto aspect-square w-full max-w-[560px] object-contain p-6 mix-blend-multiply"
                  />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={() => go(-1)}
        className="absolute left-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 text-black shadow transition hover:bg-white md:flex"
      >
        <ChevronLeft aria-hidden="true" className="h-5 w-5" />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={() => go(1)}
        className="absolute right-3 top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center bg-white/90 text-black shadow transition hover:bg-white md:flex"
      >
        <ChevronRight aria-hidden="true" className="h-5 w-5" />
      </button>

      <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.title}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={cn(
              "h-1.5 transition-all",
              i === index ? "w-8 bg-neutral-500" : "w-3 bg-neutral-400/60"
            )}
          />
        ))}
      </div>
    </section>
  );
}

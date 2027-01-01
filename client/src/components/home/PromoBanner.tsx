import { Link } from "react-router-dom";

export default function PromoBanner() {
  return (
    <section className="bg-white py-10 md:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link
          to="/products"
          aria-label="Explore GB Goyal Brothers products"
          className="group block overflow-hidden rounded-none shadow-[0_20px_60px_-20px_rgba(10,10,10,0.35)] ring-1 ring-neutral-200"
        >
          <picture>
            {/* Mobile */}
            <source
              media="(max-width: 767px)"
              srcSet="/images/homepage-banner-mobile.webp"
            />

            {/* Desktop / Tablet */}
            <img
              src="/images/homepage-banner.webp"
              alt="GB Goyal Brothers household, kitchen, storage and utility products"
              loading="lazy"
              decoding="async"
              className="h-auto w-full transition duration-700 group-hover:scale-[1.015]"
            />
          </picture>
        </Link>
      </div>
    </section>
  );
}

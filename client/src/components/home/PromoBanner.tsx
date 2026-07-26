import { Link } from "react-router-dom";

export default function PromoBanner() {
  return (
    <section className="bg-white py-8 md:py-12">
      <div className="mx-auto max-w-7xl px-4 md:px-6">

        <Link
          to="/products"
          aria-label="Explore GB Goyal Brothers products"
          className="group block overflow-hidden rounded-2xl shadow-xl"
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
              className="h-auto w-full transition duration-500 group-hover:scale-[1.01]"
            />
          </picture>
        </Link>

      </div>
    </section>
  );
}
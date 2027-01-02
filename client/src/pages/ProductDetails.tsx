import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Expand,
  Mail,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { products } from "../data/products";
import { Button } from "@/components/ui/button";
import ProductCard from "../components/products/ProductCard";
import AddToQuoteButton from "../components/quote/AddToQuoteButton";
import { site } from "@/lib/site";
import { btnInk, btnLine, btnWhatsapp } from "@/lib/styles";
import { cn } from "@/lib/utils";
import { categoryPath } from "@/lib/seo";

const features = [
  "Premium Quality",
  "Durable Construction",
  "Easy to Clean",
  "Long Lasting",
  "Reliable Performance",
  "Suitable for Daily Use",
];

const idealFor = ["Home", "Kitchen", "Office", "Commercial"];

export default function ProductDetails() {
  const { id } = useParams();
  const [showImage, setShowImage] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  const closeImage = () => {
    setShowImage(false);
    setIsZoomed(false);
  };

  // Close the enlarged image with Escape
  useEffect(() => {
    if (!showImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowImage(false);
        setIsZoomed(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showImage]);

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <MainLayout>
        <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
          <h1 className="font-display text-5xl text-ink">
            Product Not Found
          </h1>

          <p className="mt-4 text-neutral-500">
            The product you're looking for doesn't exist.
          </p>

          <Button
            asChild
            className={cn(btnInk, "mt-8")}
          >
            <Link to="/products">Back to Products</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const relatedProducts = products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, 4);

  const whatsappMessage = encodeURIComponent(
    `Hello Goyal Brothers,

I am interested in:

${product.name}

Please share the price, MOQ and availability.

Thank you.`
  );

  const emailSubject = encodeURIComponent(`Enquiry for ${product.name}`);

  const emailBody = encodeURIComponent(
    `Hello Goyal Brothers,

I am interested in:

${product.name}

Please share the price, MOQ and availability.

Thank you.`
  );

  const quoteLink = `/quote?product=${encodeURIComponent(
    product.name
  )}&brand=${encodeURIComponent(product.brand)}&category=${encodeURIComponent(
    product.category
  )}`;

  return (
    <MainLayout>
      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-10">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-500"
          >
            <Link to="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <Link to="/products" className="hover:text-black">
              Products
            </Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <Link
              to={categoryPath(product.category)}
              className="hover:text-black"
            >
              {product.category}
            </Link>
            <ChevronRight aria-hidden="true" className="h-3 w-3" />
            <span className="text-ink">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
            {/* Product Image */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <button
                type="button"
                onClick={() => setShowImage(true)}
                aria-label={`Enlarge image of ${product.name}`}
                className="group relative flex aspect-[4/5] w-full cursor-zoom-in items-center justify-center overflow-hidden rounded-t-[999px] bg-tile p-10 sm:aspect-square sm:p-16"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  fetchPriority="high"
                  className="max-h-full w-auto max-w-full object-contain mix-blend-multiply transition duration-[1200ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-105"
                />
                <span className="absolute bottom-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 bg-paper/90 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.24em] text-ink backdrop-blur">
                  <Expand aria-hidden="true" className="h-3.5 w-3.5" />
                  Tap to enlarge
                </span>
              </button>
            </div>

            {/* Product Details */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-clay">
                  {product.brand}
                </span>
                <Link
                  to={categoryPath(product.category)}
                  className="link-draw text-[10px] font-medium uppercase tracking-[0.28em] text-neutral-500 before:mr-2 before:text-neutral-300 before:content-['/'] hover:text-ink"
                >
                  {product.category}
                </Link>
              </div>

              <h1 className="font-display mt-5 text-[44px] leading-[0.95] text-balance text-ink sm:text-[60px] lg:text-[76px]">
                {product.name}
              </h1>

              <p className="mt-6 text-lg leading-8 text-neutral-600">
                {product.description}
              </p>

              {/* Actions */}
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                <Button
                  asChild
                  className={cn(btnInk, "group sm:col-span-2")}
                >
                  <Link to={quoteLink}>
                    Request Quote
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>

                <AddToQuoteButton
                  productId={product.id}
                  productName={product.name}
                  variant="page"
                  className="sm:col-span-2"
                />

                <Button
                  asChild
                  className={btnWhatsapp}
                >
                  <a
                    href={`https://wa.me/${site.whatsappNumber}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    WhatsApp
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className={btnLine}
                >
                  <a href={site.phoneHref}>
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    Call Now
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className={cn(btnLine, "sm:col-span-2")}
                >
                  <a href={`mailto:${site.email}?subject=${emailSubject}&body=${emailBody}`}>
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Contact Us
                  </a>
                </Button>
              </div>

              {/* Features */}
              <div className="mt-12 border-t border-ink/10 pt-8">
                <h2 className="font-display text-[32px] leading-none text-ink">Product Features</h2>

                <ul className="mt-6 grid gap-x-6 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 border-b border-ink/[0.07] py-3 text-neutral-700">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-clay/40 text-clay">
                        <Check aria-hidden="true" className="h-3 w-3" strokeWidth={2} />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h2 className="font-display text-[32px] leading-none text-ink">Ideal For</h2>

                <div className="mt-5 flex flex-wrap gap-2">
                  {idealFor.map((item) => (
                    <span
                      key={item}
                      className="border border-ink/15 px-4 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grain mt-10 bg-ink p-8 text-paper">
                <h2 className="font-display text-[36px] leading-none">Need Bulk Orders?</h2>

                <p className="mt-3 leading-7 text-neutral-400">
                  Contact Goyal Brothers for wholesale pricing, dealership
                  enquiries and bulk purchase requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-ink/10 bg-paper py-14 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-[44px] leading-[0.92] text-ink sm:text-[72px]">
                More in {product.category}
              </h2>
              <Link
                to={categoryPath(product.category)}
                className="link-draw group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-ink"
              >
                View all
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      {showImage && (
        <div
          className="fixed inset-0 z-[9999] overflow-auto bg-neutral-950/90 backdrop-blur-sm [animation:fadeIn_150ms_ease-out]"
          onClick={closeImage}
          role="dialog"
          aria-modal="true"
          aria-label={`${product.name} enlarged image`}
        >
          <button
            type="button"
            aria-label="Close enlarged product image"
            onClick={closeImage}
            className="fixed right-5 top-5 z-20 rounded-full bg-white p-3 text-black shadow-xl transition hover:scale-110 hover:bg-neutral-200"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>

          <div className="flex min-h-screen min-w-full items-center justify-center p-6">
            <img
              src={product.image}
              alt={product.name}
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed(!isZoomed);
              }}
              className={`rounded-none bg-white object-contain shadow-2xl transition-transform duration-300 ${
                isZoomed
                  ? "max-w-none cursor-zoom-out scale-[2]"
                  : "max-h-[90vh] max-w-[90vw] cursor-zoom-in"
              }`}
            />
          </div>
        </div>
      )}
    </MainLayout>
  );
}

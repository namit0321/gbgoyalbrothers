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
import { site } from "@/lib/site";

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
          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
            Product Not Found
          </h1>

          <p className="mt-4 text-neutral-600">
            The product you're looking for doesn't exist.
          </p>

          <Button
            asChild
            className="mt-8 h-11 rounded-full bg-neutral-950 px-6 text-white hover:bg-neutral-800"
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
    `Hello GB Goyal Brothers,

I am interested in:

${product.name}

Please share the price, MOQ and availability.

Thank you.`
  );

  const emailSubject = encodeURIComponent(`Enquiry for ${product.name}`);

  const emailBody = encodeURIComponent(
    `Hello GB Goyal Brothers,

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
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-neutral-500"
          >
            <Link to="/" className="hover:text-brand-700">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <Link to="/products" className="hover:text-brand-700">
              Products
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <Link
              to={`/products?category=${encodeURIComponent(product.category)}`}
              className="hover:text-brand-700"
            >
              {product.category}
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <span className="font-medium text-neutral-800">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Product Image */}
            <div className="lg:sticky lg:top-28 lg:self-start">
              <button
                type="button"
                onClick={() => setShowImage(true)}
                aria-label={`Enlarge image of ${product.name}`}
                className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-3xl border border-neutral-200 bg-gradient-to-b from-neutral-50 to-white p-8 cursor-zoom-in"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-full w-auto max-w-full object-contain transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-neutral-700 shadow ring-1 ring-neutral-200 backdrop-blur">
                  <Expand aria-hidden="true" className="h-3.5 w-3.5" />
                  Tap to enlarge
                </span>
              </button>
            </div>

            {/* Product Details */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-brand-50 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-brand-700 ring-1 ring-brand-100">
                  {product.brand}
                </span>
                <Link
                  to={`/products?category=${encodeURIComponent(product.category)}`}
                  className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-600 transition hover:bg-neutral-200"
                >
                  {product.category}
                </Link>
              </div>

              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-balance text-neutral-950 sm:text-5xl lg:text-6xl">
                {product.name}
              </h1>

              <p className="mt-5 text-lg leading-8 text-neutral-600">
                {product.description}
              </p>

              {/* Actions */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Button
                  asChild
                  className="h-12 rounded-full bg-neutral-950 text-base font-semibold text-white shadow-lg shadow-neutral-950/15 hover:bg-neutral-800 sm:col-span-2"
                >
                  <Link to={quoteLink}>
                    Request Quote
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </Button>

                <Button
                  asChild
                  className="h-12 rounded-full bg-[#25D366] text-base font-semibold text-white hover:bg-[#1ebe5b]"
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
                  className="h-12 rounded-full border-neutral-300 text-base font-semibold text-neutral-800"
                >
                  <a href={site.phoneHref}>
                    <Phone aria-hidden="true" className="h-4 w-4" />
                    Call Now
                  </a>
                </Button>

                <Button
                  asChild
                  variant="outline"
                  className="h-12 rounded-full border-neutral-300 text-base font-semibold text-neutral-800 sm:col-span-2"
                >
                  <a href={`mailto:${site.email}?subject=${emailSubject}&body=${emailBody}`}>
                    <Mail aria-hidden="true" className="h-4 w-4" />
                    Contact Us
                  </a>
                </Button>
              </div>

              {/* Features */}
              <div className="mt-10 rounded-2xl border border-neutral-200 p-6">
                <h2 className="text-lg font-semibold text-neutral-900">Product Features</h2>

                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-neutral-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 ring-1 ring-green-100">
                        <Check aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-2xl border border-neutral-200 p-6">
                <h2 className="text-lg font-semibold text-neutral-900">Ideal For</h2>

                <div className="mt-4 flex flex-wrap gap-2">
                  {idealFor.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-neutral-100 px-4 py-1.5 text-sm font-medium text-neutral-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-2xl bg-neutral-950 p-6 text-white">
                <h2 className="text-xl font-bold">Need Bulk Orders?</h2>

                <p className="mt-2 leading-7 text-neutral-400">
                  Contact GB Goyal Brothers for wholesale pricing, dealership
                  enquiries and bulk purchase requirements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-neutral-200 bg-neutral-50 py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
                More in {product.category}
              </h2>
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-neutral-950"
              >
                View all
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 lg:grid-cols-4">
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
            className="fixed right-5 top-5 z-20 rounded-full bg-white p-3 text-neutral-900 shadow-xl transition hover:scale-110 hover:bg-neutral-100"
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
              className={`rounded-2xl bg-white object-contain shadow-2xl transition-transform duration-300 ${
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

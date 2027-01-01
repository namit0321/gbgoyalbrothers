import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Expand,
  Mail,
  MessageCircle,
  Phone,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import { products } from "../data/products";
import { Button } from "@/components/ui/button";
import ProductCard from "../components/products/ProductCard";
import { site } from "@/lib/site";
import { categoryPath } from "@/lib/seo";
import { formatRupees, priceOf } from "@/lib/pricing";
import { SAMPLE_PRICES } from "@/lib/env";
import { cart } from "@/lib/cart";
import QtyStepper from "@/components/cart/QtyStepper";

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
  // Quantity picked on this product page (back to 1 on another product)
  const [picked, setPicked] = useState({ id: "", qty: 1 });
  const qty = picked.id === id ? picked.qty : 1;
  const setQty = (next: number) => setPicked({ id: id ?? "", qty: next });
  const navigate = useNavigate();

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
          <h1 className="text-4xl font-black uppercase tracking-[-0.01em] text-black">
            Product Not Found
          </h1>

          <p className="mt-4 text-neutral-500">
            The product you're looking for doesn't exist.
          </p>

          <Button
            asChild
            className="mt-8 h-11 rounded-none bg-black px-6 text-white hover:bg-neutral-800"
          >
            <Link to="/products">Back to Products</Link>
          </Button>
        </div>
      </MainLayout>
    );
  }

  const price = priceOf(product, SAMPLE_PRICES);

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
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-1.5 text-sm text-neutral-500"
          >
            <Link to="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <Link to="/products" className="hover:text-black">
              Products
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            <Link
              to={categoryPath(product.category)}
              className="hover:text-black"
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
                className="group relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-none bg-[#f1f0ec] p-8 cursor-zoom-in"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  fetchPriority="high"
                  className="max-h-full w-auto max-w-full object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-xs font-semibold text-black shadow ring-1 ring-neutral-200 backdrop-blur">
                  <Expand aria-hidden="true" className="h-3.5 w-3.5" />
                  Tap to enlarge
                </span>
              </button>
            </div>

            {/* Product Details */}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-bold uppercase tracking-wide text-black ring-1 ring-neutral-200">
                  {product.brand}
                </span>
                <Link
                  to={categoryPath(product.category)}
                  className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-500 transition hover:bg-neutral-100"
                >
                  {product.category}
                </Link>
              </div>

              <h1 className="mt-4 text-3xl font-black uppercase leading-[1] tracking-[-0.01em] text-balance text-black sm:text-4xl lg:text-5xl">
                {product.name}
              </h1>

              <p className="mt-5 text-lg leading-8 text-neutral-500">
                {product.description}
              </p>

              {/* Price and cart, for products that have a price */}
              {price !== null && (
                <div className="mt-8 border border-neutral-200 p-5">
                  <p className="text-3xl font-black text-black">{formatRupees(price)}</p>
                  <p className="mt-1 flex items-center gap-2 text-sm text-neutral-500">
                    <Truck aria-hidden="true" className="h-4 w-4" />
                    Pay online and get it delivered in Delhi NCR
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <QtyStepper value={qty} onChange={setQty} label={product.name} />
                    <Button
                      type="button"
                      onClick={() => cart.add(product.id, qty)}
                      className="h-11 flex-1 rounded-none bg-black px-6 text-sm font-bold uppercase tracking-[0.15em] text-white hover:bg-neutral-800"
                    >
                      <ShoppingBag aria-hidden="true" className="h-4 w-4" />
                      Add to cart
                    </Button>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      cart.add(product.id, qty);
                      navigate("/checkout");
                    }}
                    className="mt-3 h-11 w-full rounded-none border-black text-sm font-bold uppercase tracking-[0.15em] text-black"
                  >
                    Buy now
                  </Button>
                </div>
              )}

              {/* Actions */}
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <Button
                  asChild
                  className={
                    price !== null
                      ? "h-12 rounded-full border border-neutral-300 bg-white text-base font-semibold text-neutral-800 hover:bg-neutral-100 sm:col-span-2"
                      : "h-12 rounded-full bg-black text-base font-semibold text-white shadow-lg shadow-black/10 hover:bg-neutral-800 sm:col-span-2"
                  }
                >
                  <Link to={quoteLink}>
                    {price !== null ? "Bulk order? Request Quote" : "Request Quote"}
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
              <div className="mt-10 rounded-none border border-neutral-200 p-6">
                <h2 className="text-lg font-semibold text-neutral-900">Product Features</h2>

                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-neutral-700">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-black ring-1 ring-neutral-200">
                        <Check aria-hidden="true" className="h-3.5 w-3.5" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 rounded-none border border-neutral-200 p-6">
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

              <div className="surface-dark mt-5 rounded-none p-6 text-black">
                <h2 className="text-xl font-bold">Need Bulk Orders?</h2>

                <p className="mt-2 leading-7 text-neutral-500">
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
        <section className="surface-cream py-14 md:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-2xl font-black uppercase tracking-[-0.01em] text-black sm:text-3xl">
                More in {product.category}
              </h2>
              <Link
                to={categoryPath(product.category)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-black hover:text-black"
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

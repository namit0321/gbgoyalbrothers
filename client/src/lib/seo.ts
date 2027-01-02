// Page titles, descriptions and Google structured data for every page.
// Used in the browser (SeoSync) and at build time (scripts/prerender.mjs),
// so the HTML Google reads matches what visitors see.
import { products } from "@/data/products";
import type { Product } from "@/types/product";
import { site } from "@/lib/site";
import { categoryList } from "@/lib/catalog";
import { formatRupees, priceOf } from "@/lib/pricing";
import { SAMPLE_PRICES } from "@/lib/env";
import { policies } from "@/lib/policies";

export const SITE_URL = "https://www.gbgoyalbrothers.com";
export const DEFAULT_IMAGE = "/images/og-banner.jpg";

export interface PageSeo {
  title: string;
  description: string;
  path: string; // canonical path, like /products/27
  image: string; // site path or absolute URL
  type: "website" | "product";
  jsonLd: Record<string, unknown>[];
  noindex?: boolean;
}

export const absoluteUrl = (path: string) =>
  /^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`;

const imageUrl = (path: string) => (/^https?:\/\//.test(path) ? path : `${SITE_URL}${path}`);

// ---------- Category addresses ----------

export const categorySlug = (category: string) =>
  category
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

export const categoryPath = (category: string) => `/category/${categorySlug(category)}`;

export const categoryFromSlug = (slug: string) =>
  categoryList.find((category) => categorySlug(category) === slug);

// ---------- Helpers ----------

function clip(text: string, max = 160) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}

const ensureStop = (text: string) => {
  const t = text.trim();
  return /[.!?]$/.test(t) ? t : `${t}.`;
};

// ---------- Structured data ----------

const streetAddress = site.addressLines
  .slice(0, 3)
  .join(" ")
  .replace(/,\s*$/, "")
  .replace(/\s+/g, " ");

const [lat, lng] = (site.mapsUrl.match(/daddr=([-\d.]+),([-\d.]+)/) ?? []).slice(1).map(Number);

export const businessJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WholesaleStore",
  "@id": `${SITE_URL}/#business`,
  name: site.name,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/logo.png`,
  image: `${SITE_URL}${DEFAULT_IMAGE}`,
  description:
    "Wholesale distributor of household and commercial plastic products, kitchenware, storage containers, bottles, lunch boxes, dustbins and borosilicate glassware in Delhi NCR.",
  telephone: site.phoneHref.replace("tel:", ""),
  email: site.email,
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress,
    addressLocality: "New Delhi",
    postalCode: "110059",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  ...(lat && lng ? { geo: { "@type": "GeoCoordinates", latitude: lat, longitude: lng } } : {}),
  areaServed: { "@type": "AdministrativeArea", name: "Delhi NCR" },
  contactPoint: [site.phoneHref, site.phone2Href].map((href) => ({
    "@type": "ContactPoint",
    telephone: href.replace("tel:", ""),
    contactType: "sales",
    areaServed: "Delhi NCR",
    availableLanguage: ["en", "hi"],
  })),
  sameAs: [site.indiaMartUrl],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: site.name,
  url: `${SITE_URL}/`,
  publisher: { "@id": `${SITE_URL}/#business` },
};

function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

// ---------- Pages ----------

export function productSeo(product: Product): PageSeo {
  const path = `/products/${product.id}`;
  const price = priceOf(product, SAMPLE_PRICES);
  return {
    title: `${product.name} | ${product.brand} Wholesale Delhi NCR | Goyal Brothers`,
    description: clip(
      `${product.name} by ${product.brand}, wholesale and bulk supply across Delhi NCR from Goyal Brothers. ${ensureStop(product.description)} ${price !== null ? `${formatRupees(price)}, order online.` : "Price on request."}`
    ),
    path,
    image: product.image,
    type: "product",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${absoluteUrl(path)}#product`,
        name: product.name,
        image: [imageUrl(product.image)],
        description: product.description,
        brand: { "@type": "Brand", name: product.brand },
        category: product.category,
        url: absoluteUrl(path),
        ...(price !== null
          ? {
              offers: {
                "@type": "Offer",
                price: price.toFixed(2),
                priceCurrency: "INR",
                availability: "https://schema.org/InStock",
                url: absoluteUrl(path),
                seller: { "@id": `${SITE_URL}/#business` },
              },
            }
          : {}),
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: product.category, path: categoryPath(product.category) },
        { name: product.name, path },
      ]),
    ],
  };
}

export function categorySeo(category: string): PageSeo {
  const inCategory = products.filter((product) => product.category === category);
  const brands = [...new Set(inCategory.map((product) => product.brand))];
  const path = categoryPath(category);
  return {
    title: `${category} Wholesale in Delhi NCR | Goyal Brothers`,
    description: clip(
      `Buy ${category.toLowerCase()} wholesale in Delhi NCR. ${inCategory.length} products from ${brands
        .slice(0, 4)
        .join(", ")}${brands.length > 4 ? " and more" : ""}. Bulk supply from Goyal Brothers. Price on request.`
    ),
    path,
    image: inCategory[0]?.image ?? DEFAULT_IMAGE,
    type: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: `${category} | Goyal Brothers`,
        url: absoluteUrl(path),
        isPartOf: { "@id": `${SITE_URL}/#website` },
      },
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: category, path },
      ]),
    ],
  };
}

const staticPages: Record<string, Omit<PageSeo, "path">> = {
  "/": {
    title: "Goyal Brothers | Wholesale Household & Commercial Plastic Products in Delhi NCR",
    description:
      "Goyal Brothers supplies household plastic products, kitchenware, storage containers, bottles, lunch boxes, dustbins and borosilicate glassware wholesale across Delhi NCR.",
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [businessJsonLd, websiteJsonLd],
  },
  "/products": {
    title: "All Products | Wholesale Household Products Delhi NCR | Goyal Brothers",
    description: clip(
      `Browse ${products.length}+ household and commercial products: dustbins, lunch boxes, bottles, storage containers, kitchenware and more from ${categoryList.length} categories. Wholesale across Delhi NCR.`
    ),
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [
      breadcrumbs([
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
      ]),
    ],
  },
  "/about": {
    title: "About Goyal Brothers | Household Products Distributor in Delhi NCR",
    description: `Goyal Brothers has supplied household and commercial plastic products across Delhi NCR since ${site.established}. Brands like Aristo, Nakoda, Kolorr and more.`,
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [businessJsonLd],
  },
  "/contact": {
    title: "Contact Goyal Brothers | Matiala Extension, New Delhi",
    description: `Call ${site.phoneDisplay} or ${site.phone2Display}, or visit Goyal Brothers at Matiala Extension, New Delhi 110059 for wholesale household products in Delhi NCR.`,
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [businessJsonLd],
  },
  "/quote": {
    title: "Request a Quote | Goyal Brothers",
    description:
      "Send your product list to Goyal Brothers for wholesale prices, MOQ and availability on household and commercial products in Delhi NCR.",
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [],
  },
  ...Object.fromEntries(
    policies.map((policy) => [
      policy.path,
      {
        title: policy.seoTitle,
        description: policy.seoDescription,
        image: DEFAULT_IMAGE,
        type: "website" as const,
        jsonLd: [],
      },
    ])
  ),
};

// Pages for shoppers that Google should not list (no sitemap entry, noindex)
const privatePages: Record<string, Omit<PageSeo, "path">> = {
  "/cart": {
    title: "Your Cart | Goyal Brothers",
    description: staticPages["/"].description,
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [],
    noindex: true,
  },
  "/checkout": {
    title: "Checkout | Goyal Brothers",
    description: staticPages["/"].description,
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [],
    noindex: true,
  },
  "/order/success": {
    title: "Thank You for Your Order | Goyal Brothers",
    description: staticPages["/"].description,
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [],
    noindex: true,
  },
};

export function seoFor(pathname: string): PageSeo {
  const path = pathname.replace(/\/+$/, "") || "/";

  const productMatch = path.match(/^\/products\/(\d+)$/);
  if (productMatch) {
    const product = products.find((item) => item.id === Number(productMatch[1]));
    if (product) return productSeo(product);
  }

  const categoryMatch = path.match(/^\/category\/([a-z0-9-]+)$/);
  if (categoryMatch) {
    const category = categoryFromSlug(categoryMatch[1]);
    if (category) return categorySeo(category);
  }

  const page = staticPages[path] ?? privatePages[path];
  if (page) return { ...page, path };

  return {
    title: "Page not found | Goyal Brothers",
    description: staticPages["/"].description,
    path,
    image: DEFAULT_IMAGE,
    type: "website",
    jsonLd: [],
    noindex: true,
  };
}

// Every address that gets its own HTML file and a sitemap entry
export function allPaths() {
  return [
    ...Object.keys(staticPages),
    ...categoryList.map(categoryPath),
    ...products.map((product) => `/products/${product.id}`),
  ];
}

// Pages that get their own HTML file but no sitemap entry
export function privatePaths() {
  return Object.keys(privatePages);
}

// ---------- Head tags ----------

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// JSON inside <script> must not contain "</script>"
const safeJson = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

export function metaEntries(seo: PageSeo): [string, string, string][] {
  const url = absoluteUrl(seo.path);
  const image = imageUrl(seo.image);
  return [
    ["name", "description", seo.description],
    ["name", "robots", seo.noindex ? "noindex, follow" : "index, follow"],
    ["property", "og:type", seo.type],
    ["property", "og:site_name", site.name],
    ["property", "og:locale", "en_IN"],
    ["property", "og:title", seo.title],
    ["property", "og:description", seo.description],
    ["property", "og:url", url],
    ["property", "og:image", image],
    ["name", "twitter:card", "summary_large_image"],
    ["name", "twitter:title", seo.title],
    ["name", "twitter:description", seo.description],
    ["name", "twitter:image", image],
  ];
}

export function headHtml(seo: PageSeo) {
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    ...metaEntries(seo).map(
      ([attr, key, value]) => `<meta ${attr}="${key}" content="${escapeHtml(value)}" />`
    ),
    `<link rel="canonical" href="${escapeHtml(absoluteUrl(seo.path))}" />`,
    ...seo.jsonLd.map(
      (data) => `<script type="application/ld+json" data-seo>${safeJson(data)}</script>`
    ),
  ];
  return lines.join("\n    ");
}

export { safeJson };

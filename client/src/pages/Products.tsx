import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import PageHero from "../components/common/PageHero";
import ProductGrid from "../components/products/ProductGrid";
import ProductSearch from "../components/products/ProductSearch";
import CategoryFilter from "../components/products/CategoryFilter";
import BrandFilter from "../components/products/BrandFilter";
import { products } from "../data/products";

const PAGE_SIZE = 24;

const categoryCounts = products.reduce<Record<string, number>>((counts, product) => {
  counts[product.category] = (counts[product.category] ?? 0) + 1;
  counts.All = (counts.All ?? 0) + 1;
  return counts;
}, {});

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [showBrands, setShowBrands] = useState(false);

  // The category lives in the page address, so links and the back button work
  const category = searchParams.get("category") || "All";

  // "Load more" count, which starts again from the first page whenever the
  // filters change
  const filterKey = `${search}|${category}|${brand}`;
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE_SIZE });
  const visible = paging.key === filterKey ? paging.count : PAGE_SIZE;
  const showMore = () => setPaging({ key: filterKey, count: visible + PAGE_SIZE });

  const selectCategory = (value: string) => {
    setBrand("All");
    const next = new URLSearchParams(searchParams);
    if (value === "All") next.delete("category");
    else next.set("category", value);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSearch("");
    setBrand("All");
    selectCategory("All");
  };

  // Filter Products
  const filteredProducts = useMemo(() => {
    const query = search.toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.brand.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesBrand = brand === "All" || product.brand === brand;

      return matchesSearch && matchesCategory && matchesBrand;
    });
  }, [search, category, brand]);

  // Brands that have products in the chosen category
  const availableBrands = useMemo(
    () =>
      new Set(
        products
          .filter((product) => category === "All" || product.category === category)
          .map((product) => product.brand)
      ),
    [category]
  );

  // Stats
  const totalProducts = filteredProducts.length;

  const totalCategories = new Set(
    filteredProducts.map((product) => product.category)
  ).size;

  const totalBrands = new Set(
    filteredProducts.map((product) => product.brand)
  ).size;

  // Dynamic Hero
  const pageTitle =
    category === "All"
      ? `Explore ${totalProducts}+ Premium Products`
      : `Explore ${category}`;

  const pageDescription =
    category === "All"
      ? "Browse our complete collection of premium household products, kitchenware, borosilicate glassware, storage solutions, commercial dustbins and utility products from India's leading brands."
      : `Browse our premium collection of ${category.toLowerCase()} from India's leading brands.`;

  const hasFilters = search !== "" || category !== "All" || brand !== "All";
  const shownProducts = filteredProducts.slice(0, visible);

  const stats = [
    { value: totalProducts, label: category === "All" ? "Products" : "Products Found" },
    { value: totalCategories, label: "Categories" },
    { value: totalBrands, label: "Brands" },
  ];

  return (
    <MainLayout>
      {/* Hero */}
      <PageHero
        eyebrow="PRODUCT CATALOGUE"
        breadcrumb="Products"
        title={pageTitle}
        description={pageDescription}
      >
        <dl className="flex flex-wrap gap-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="min-w-[120px] rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur"
            >
              <dd className="text-2xl font-bold tabular-nums">{stat.value}</dd>
              <dt className="text-sm text-neutral-300">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* Search + Filters */}
      <section className="sticky top-20 z-30 border-b border-neutral-200 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-4 sm:px-6">
          <div className="flex gap-3">
            <div className="flex-1">
              <ProductSearch value={search} onChange={setSearch} />
            </div>

            <button
              type="button"
              onClick={() => setShowBrands((open) => !open)}
              aria-expanded={showBrands}
              className={`inline-flex h-12 shrink-0 items-center gap-2 rounded-xl border px-4 text-sm font-semibold transition ${
                showBrands || brand !== "All"
                  ? "border-neutral-900 bg-neutral-900 text-white"
                  : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50"
              }`}
            >
              <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
              <span className="hidden sm:inline">
                {brand === "All" ? "Brands" : brand}
              </span>
            </button>
          </div>

          {showBrands && (
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-3">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-500">
                Browse by manufacturer
              </p>
              <BrandFilter
                selected={brand}
                onSelect={setBrand}
                available={availableBrands}
              />
            </div>
          )}

          <CategoryFilter
            selected={category}
            onSelect={selectCategory}
            counts={categoryCounts}
          />
        </div>
      </section>

      {/* Products */}
      <section className="py-10 md:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-neutral-600">
              Showing{" "}
              <span className="font-semibold text-neutral-900">
                {Math.min(visible, totalProducts)}
              </span>{" "}
              of <span className="font-semibold text-neutral-900">{totalProducts}</span>{" "}
              products
            </p>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                <X aria-hidden="true" className="h-4 w-4" />
                Clear filters
              </button>
            )}
          </div>

          <ProductGrid products={shownProducts} onReset={resetFilters} />

          {visible < totalProducts && (
            <div className="mt-12 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={showMore}
                className="rounded-full border border-neutral-300 bg-white px-7 py-3 text-sm font-semibold text-neutral-800 shadow-sm transition hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
              >
                Load more products
              </button>
              <p className="text-xs text-neutral-500">
                {totalProducts - visible} more to see
              </p>
            </div>
          )}
        </div>
      </section>
    </MainLayout>
  );
}

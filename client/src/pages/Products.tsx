import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { ChevronDown, ChevronRight, SlidersHorizontal, X } from "lucide-react";
import MainLayout from "../layouts/MainLayout";
import ProductGrid from "../components/products/ProductGrid";
import ProductSearch from "../components/products/ProductSearch";
import FilterPanel from "../components/products/FilterPanel";
import { products } from "../data/products";
import { brandList, countBy } from "@/lib/catalog";
import { categoryFromSlug, categoryPath } from "@/lib/seo";
import type { Product } from "@/types/product";

const PAGE_SIZE = 24;

type Sort = "featured" | "name-asc" | "name-desc" | "brand";

const sortOptions: { value: Sort; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "name-asc", label: "Name, A to Z" },
  { value: "name-desc", label: "Name, Z to A" },
  { value: "brand", label: "Brand" },
];

const sorters: Record<Sort, (a: Product, b: Product) => number> = {
  featured: (a, b) => Number(b.featured) - Number(a.featured),
  "name-asc": (a, b) => a.name.localeCompare(b.name),
  "name-desc": (a, b) => b.name.localeCompare(a.name),
  brand: (a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name),
};

function matchesSearch(product: Product, query: string) {
  if (!query) return true;
  return (
    product.name.toLowerCase().includes(query) ||
    product.brand.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query) ||
    product.description.toLowerCase().includes(query)
  );
}

export default function Products() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { slug } = useParams();

  // The category lives in the page address (/category/dustbins), so links,
  // Google and the back button work. Older ?category= links still work too.
  const category =
    (slug ? categoryFromSlug(slug) : searchParams.get("category")) || "All";

  const [search, setSearch] = useState("");
  // A brand can come from the page address, like /products?brand=Kolorr
  const [brands, setBrands] = useState<string[]>(() => {
    const wanted = (searchParams.get("brand") || "").toLowerCase();
    const alias: Record<string, string> = { cielo: "ceilo" };
    const match = brandList.find((brand) => brand.toLowerCase() === (alias[wanted] ?? wanted));
    return match ? [match] : [];
  });
  const [sort, setSort] = useState<Sort>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  // "Load more" count, which starts again from the first page whenever the
  // filters or the sort order change
  const filterKey = `${search}|${category}|${brands.join(",")}|${sort}`;
  const [paging, setPaging] = useState({ key: filterKey, count: PAGE_SIZE });
  const visible = paging.key === filterKey ? paging.count : PAGE_SIZE;
  const showMore = () => setPaging({ key: filterKey, count: visible + PAGE_SIZE });

  // Lock the page behind the mobile filter drawer, and close it with Escape
  useEffect(() => {
    if (!filtersOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setFiltersOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [filtersOpen]);

  const selectCategory = (value: string) => {
    setBrands([]);
    navigate(value === "All" ? "/products" : categoryPath(value), { replace: true });
  };

  const toggleBrand = (value: string) =>
    setBrands((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );

  const resetFilters = () => {
    setSearch("");
    setBrands([]);
    selectCategory("All");
  };

  const query = search.trim().toLowerCase();

  // Products matching the search, before category and brand filters
  const searched = useMemo(
    () => products.filter((product) => matchesSearch(product, query)),
    [query]
  );

  const inCategory = useMemo(
    () =>
      category === "All"
        ? searched
        : searched.filter((product) => product.category === category),
    [searched, category]
  );

  const filteredProducts = useMemo(() => {
    const list =
      brands.length === 0
        ? inCategory
        : inCategory.filter((product) => brands.includes(product.brand));
    return [...list].sort(sorters[sort]);
  }, [inCategory, brands, sort]);

  const categoryCounts = useMemo(() => countBy(searched, "category"), [searched]);
  const brandCounts = useMemo(() => countBy(inCategory, "brand"), [inCategory]);

  const totalProducts = filteredProducts.length;
  const shownProducts = filteredProducts.slice(0, visible);
  const activeCount = (category !== "All" ? 1 : 0) + brands.length;
  const hasFilters = activeCount > 0 || search !== "";

  const pageTitle = category === "All" ? "All products" : category;

  const pageDescription =
    category === "All"
      ? "Browse our complete collection of premium household products, kitchenware, borosilicate glassware, storage solutions, commercial dustbins and utility products from India's leading brands."
      : `Browse our premium collection of ${category.toLowerCase()} from India's leading brands, with wholesale and bulk supply across Delhi NCR.`;

  const filterPanel = (
    <FilterPanel
      category={category}
      onCategory={selectCategory}
      categoryCounts={categoryCounts}
      totalCount={searched.length}
      brands={brands}
      onToggleBrand={toggleBrand}
      onClearBrands={() => setBrands([])}
      brandCounts={brandCounts}
    />
  );

  return (
    <MainLayout>
      {/* Header */}
      <section className="border-b border-ink/10 bg-tile">
        <div className="mx-auto max-w-7xl px-4 pb-7 pt-6 sm:px-6 md:pb-9 md:pt-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-[10px] font-medium uppercase tracking-[0.28em] text-neutral-500"
          >
            <Link to="/" className="hover:text-black">
              Home
            </Link>
            <ChevronRight aria-hidden="true" className="h-4 w-4" />
            {category === "All" ? (
              <span className="text-black">Products</span>
            ) : (
              <>
                <Link to="/products" className="hover:text-black">
                  Products
                </Link>
                <ChevronRight aria-hidden="true" className="h-4 w-4" />
                <span className="text-black">{category}</span>
              </>
            )}
          </nav>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <h1 className="font-display text-[52px] leading-[0.92] text-ink text-balance sm:text-[76px] lg:text-[112px]">
                {pageTitle}
              </h1>
              <p className="mt-5 text-base leading-7 text-neutral-600 sm:text-lg">
                {pageDescription}
              </p>
            </div>

            <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-neutral-500">
              <span className="font-display mr-1 align-[-0.35em] text-[40px] normal-case tracking-normal text-ink">{totalProducts}</span>{" "}
              {totalProducts === 1 ? "product" : "products"}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:grid lg:grid-cols-[240px_1fr] lg:gap-10">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block" aria-label="Filters">
            <div className="no-scrollbar sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto py-8 pr-1">
              {filterPanel}
            </div>
          </aside>

          <div className="min-w-0">
            {/* Toolbar */}
            <div className="sticky top-20 z-30 -mx-4 border-b border-ink/10 bg-paper/90 px-4 py-3 backdrop-blur-xl sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 lg:pt-8">
              <div className="flex flex-wrap items-center gap-3">
                <div className="min-w-0 flex-1 basis-full sm:basis-auto">
                  <ProductSearch value={search} onChange={setSearch} />
                </div>

                <button
                  type="button"
                  onClick={() => setFiltersOpen(true)}
                  className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-none border border-ink/25 px-5 text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition hover:border-ink sm:flex-none lg:hidden"
                >
                  <SlidersHorizontal aria-hidden="true" className="h-4 w-4" />
                  Filters
                  {activeCount > 0 && (
                    <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1.5 text-[10px] tracking-normal text-paper">
                      {activeCount}
                    </span>
                  )}
                </button>

                <label className="relative flex-1 sm:flex-none">
                  <span className="sr-only">Sort products</span>
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value as Sort)}
                    className="h-12 w-full appearance-none rounded-none border border-ink/25 bg-transparent pl-5 pr-10 text-[11px] font-medium uppercase tracking-[0.22em] text-ink transition hover:border-ink focus:border-ink focus:outline-none sm:w-auto"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        Sort: {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500"
                  />
                </label>
              </div>

              {/* Active filters */}
              {hasFilters && (
                <div className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto">
                  {category !== "All" && (
                    <FilterChip label={category} onRemove={() => selectCategory("All")} />
                  )}
                  {brands.map((brand) => (
                    <FilterChip key={brand} label={brand} onRemove={() => toggleBrand(brand)} />
                  ))}
                  {search && (
                    <FilterChip label={`“${search}”`} onRemove={() => setSearch("")} />
                  )}
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="link-draw shrink-0 px-2 text-[10px] font-medium uppercase tracking-[0.24em] text-neutral-600 hover:text-ink"
                  >
                    Clear all
                  </button>
                </div>
              )}
            </div>

            {/* Products */}
            <div className="pt-8">
              <ProductGrid products={shownProducts} onReset={resetFilters} />

              {visible < totalProducts && (
                <div className="mx-auto mt-10 flex max-w-xs flex-col items-center gap-4 text-center">
                  <p className="text-[10px] font-medium uppercase tracking-[0.26em] text-neutral-500">
                    Showing {Math.min(visible, totalProducts)} of {totalProducts} products
                  </p>
                  <div className="h-px w-full overflow-hidden bg-ink/10">
                    <div
                      className="h-full bg-ink transition-[width] duration-500"
                      style={{ width: `${(Math.min(visible, totalProducts) / totalProducts) * 100}%` }}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={showMore}
                    className="h-12 rounded-none border border-ink px-10 text-[11px] font-medium uppercase tracking-[0.26em] text-ink transition-colors duration-300 hover:bg-ink hover:text-paper"
                  >
                    Load more
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Filter drawer (mobile and tablet) */}
      {filtersOpen && (
        <div className="fixed inset-0 z-[999] lg:hidden" role="dialog" aria-modal="true" aria-label="Filters">
          <div
            onClick={() => setFiltersOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm [animation:fadeIn_200ms_ease-out]"
          />

          <div className="absolute inset-y-0 left-0 flex h-dvh w-[88%] max-w-sm flex-col bg-paper shadow-2xl [animation:slideInLeft_250ms_ease-out]">
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <h2 className="font-display text-3xl">Filters</h2>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setFiltersOpen(false)}
                className="rounded-full p-2 text-neutral-500 transition hover:bg-neutral-100"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-6">{filterPanel}</div>

            <div className="flex gap-3 border-t border-ink/10 p-4">
              <button
                type="button"
                onClick={resetFilters}
                className="h-12 flex-1 rounded-none border border-ink/25 text-[11px] font-medium uppercase tracking-[0.2em] text-ink"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="h-12 flex-[2] rounded-none bg-ink text-[11px] font-medium uppercase tracking-[0.2em] text-paper"
              >
                Show {totalProducts} products
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

function FilterChip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-none border border-ink/15 bg-paper py-1.5 pl-3 pr-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-ink">
      {label}
      <button
        type="button"
        aria-label={`Remove ${label}`}
        onClick={onRemove}
        className="rounded-full p-0.5 text-neutral-500 transition hover:text-ink"
      >
        <X aria-hidden="true" className="h-3.5 w-3.5" />
      </button>
    </span>
  );
}

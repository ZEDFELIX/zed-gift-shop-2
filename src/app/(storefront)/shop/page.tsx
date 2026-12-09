import "server-only";

import Link from "next/link";
import { jsonLdItemList } from "@/lib/seo";
import { listProducts, type ProductListFilters } from "@/lib/data/products";
import { listCategories } from "@/lib/data/catalog";
import { buildMetadata } from "@/lib/seo";
import { getSetting } from "@/lib/data/settings";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ProductCard } from "@/components/product/ProductCard";
import { FloatingCartBar } from "@/components/cart/FloatingCartBar";
import { formatKES } from "@/lib/utils";
import type { ProductCardData } from "@/lib/data/products";

const SORT_LABELS: Record<string, string> = {
  featured: "Featured",
  popular: "Most popular",
  new: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Top rated",
  name: "Name A-Z",
};

function boolParam(value: unknown) {
  return value === "1" || value === "true";
}

function safePrice(value: string | undefined): number | undefined {
  if (value == null || value.trim() === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : undefined;
}

function safePage(value: string | undefined): number {
  if (value == null || value.trim() === "") return 1;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1;
}

export const dynamic = "force-dynamic";
export const metadata = buildMetadata({
  title: "Shop All Gifts | ZED Gift Shop",
  description: "Browse the full ZED GIFT SHOP catalogue - personalized keepsakes, gift boxes, corporate gifts and more, delivered across Kenya.",
  path: "/shop",
});

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const get = (k: string) => {
    const v = sp[k];
    return Array.isArray(v) ? v[0] : v;
  };

  const filters: ProductListFilters = {
    q: get("q")?.trim() ?? "",
    category: get("category") ?? "",
    occasion: get("occasion") ?? "",
    recipient: get("recipient") ?? "",
    collection: get("collection") ?? "",
    min: safePrice(get("min")),
    max: safePrice(get("max")),
    personalized: boolParam(get("personalized")),
    flashSale: boolParam(get("flashSale")),
    deals: boolParam(get("deals")),
    bestSeller: boolParam(get("bestSeller")),
    inStock: boolParam(get("inStock")),
    sort: get("sort") ?? "featured",
    page: safePage(get("page")),
  };

  // Database calls wrapped in try/catch so the shop page loads even if
  // DATABASE_URL is not configured on the production environment.
  let result = {
    items: [] as ProductCardData[],
    total: 0,
    page: 1,
    pages: 1,
    pageSize: 24,
    minPrice: 0,
    maxPrice: 0,
  };
  let allCategories: Array<{
    id: string; slug: string; name: string; description: string | null;
    image: string | null; kind: string; parentId: string | null;
    sortOrder: number; active: boolean; seoTitle: string | null;
    seoDescription: string | null; createdAt: Date; updatedAt: Date;
    _count: { products: number };
  }> = [];

  try {
    const [productsResult, categoriesResult] = await Promise.all([
      listProducts(filters),
      listCategories(),
    ]);
    result = productsResult;
    allCategories = categoriesResult;
  } catch (dbError) {
    // Database unavailable - render empty shop state gracefully
    console.error("Shop page database error:", dbError);
  }

  const categories = allCategories
    .filter((c) => c.kind === "CATEGORY" && (c._count.products ?? 0) > 0 && c.parentId === null)
    .map((category) => ({
      ...category,
      count: category._count.products ?? 0,
      displayName: /^jewerly$/i.test(category.name.trim()) ? "Jewellery" : category.name,
    }));

  const paginationParams = new URLSearchParams();
  const queryValues: Record<string, string | number | boolean | undefined> = {
    q: filters.q,
    category: filters.category,
    occasion: filters.occasion,
    recipient: filters.recipient,
    collection: filters.collection,
    min: filters.min,
    max: filters.max,
    personalized: filters.personalized ? "1" : undefined,
    inStock: filters.inStock ? "1" : undefined,
    flashSale: filters.flashSale ? "1" : undefined,
    deals: filters.deals ? "1" : undefined,
    bestSeller: filters.bestSeller ? "1" : undefined,
    sort: filters.sort && filters.sort !== "featured" ? filters.sort : undefined,
  };
  for (const [key, value] of Object.entries(queryValues)) {
    if (value !== undefined && value !== "" && value !== false) {
      paginationParams.set(key, String(value));
    }
  }

  const activeFilters = [
    filters.q ? `"${filters.q}"` : undefined,
    filters.category ? categories.find((c) => c.slug === filters.category)?.displayName ?? filters.category : undefined,
    filters.occasion ? filters.occasion : undefined,
    filters.recipient ? filters.recipient : undefined,
    filters.personalized ? "Personalized" : undefined,
    filters.inStock ? "In stock" : undefined,
    filters.flashSale ? "Flash sale" : undefined,
    filters.deals ? "On sale" : undefined,
    filters.bestSeller ? "Best sellers" : undefined,
    filters.sort && filters.sort !== "featured" ? SORT_LABELS[filters.sort] ?? filters.sort : undefined,
    filters.min != null ? `KSh ${filters.min}+` : undefined,
    filters.max != null ? `up to KSh ${filters.max}` : undefined,
  ].filter(Boolean);

  return (
    <div className="zed-shop-page min-h-screen bg-[#F9F9F9]">
      {activeFilters.length > 0 && result.items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              jsonLdItemList(
                result.items.map((p) => ({
                  name: p.name,
                  path: `/product/${p.slug}`,
                  image: p.images[0]?.url ?? null,
                })),
              ),
            ),
          }}
        />
      )}

      {/* Jumia-style sticky header with search */}
      <header className="sticky top-0 z-40 w-full bg-white border-b border-[#E6E6E6] shadow-sm">
        <div className="container-zed px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-1">
              <span className="text-[16px] font-black text-[#C0266D]">Z</span>
              <span className="text-[12px] font-bold uppercase tracking-wider text-[#4A1F42]">ZED</span>
            </Link>
            <div className="flex-1 min-w-0">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                }}
                role="search"
                className="flex w-full items-center gap-2 rounded-[12px] border border-[#E6E6E6] bg-[#F9F9F9] px-3 py-2.5"
              >
                <span className="text-[#C0266D]">
                  🔍
                </span>
                <input
                  type="search"
                  placeholder="Search for gifts, prices & brands"
                  className="w-full min-w-0 bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#888888]"
                  defaultValue={filters.q || undefined}
                />
                <button
                  type="submit"
                  className="rounded-[8px] bg-[#C0266D] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#a01e5a] transition-colors"
                >
                  Search
                </button>
              </form>
            </div>
            <div className="flex items-center gap-2">
              <Link href="/cart" className="relative grid size-10 place-items-center rounded-[10px] border border-[#E6E6E6] bg-white text-[#4A1F42] shadow-sm hover:bg-[#F9F9F9] transition-colors" aria-label="Cart">
                🛒
                <span className="absolute -right-1 -top-1 flex size-3 items-center justify-center rounded-full bg-[#C0266D] px-1 text-[8px] font-bold text-white">
                  0
                </span>
              </Link>
              <Link href="/account" className="grid size-10 place-items-center rounded-[10px] border border-[#E6E6E6] bg-white text-[#4A1F42] shadow-sm hover:bg-[#F9F9F9] transition-colors" aria-label="Account">
                👤
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container-zed px-4 sm:px-6 lg:px-8 py-6">
        {/* Page header */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C0266D]">All Gifts</p>
            <h1 className="font-display text-[24px] font-bold text-[#171717] leading-tight">Shop All Gifts</h1>
          </div>
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("zed:toggle-shop-filters"))}
            className="flex items-center gap-2 rounded-[10px] border border-[#E6E6E6] bg-white px-3 py-2 text-xs font-bold text-[#4A1F42] shadow-sm hover:bg-[#F9F9F9] transition-colors"
            aria-label="Filters"
          >
            🔽 Filters
          </button>
        </div>

        {/* Horizontal category chips */}
        <section className="mb-6">
          <div className="flex items-end justify-between gap-2 mb-3">
            <h2 className="text-[14px] font-bold text-[#171717]">Categories</h2>
            <Link href="/shop" className="text-[11px] font-bold text-[#C0266D] hover:text-[#a01e5a] transition-colors underline-offset-2 hover:underline">View all &rarr;</Link>
          </div>
          <div className="flex snap-x snap-mandatory items-center gap-2 overflow-x-auto overscroll-x-contain pb-1 scrollbar-none touch-pan-x">
            {categories.map((category) => {
              const active = filters.category === category.slug;
              return (
                <Link
                  key={category.slug}
                  href={`/shop?category=${encodeURIComponent(category.slug)}`}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "flex h-11 min-w-max shrink-0 snap-start items-center gap-2 rounded-full border px-3.5 py-2 text-left transition-colors",
                    active
                      ? "bg-[#C0266D] border-[#C0266D] text-white shadow-sm"
                      : "border-[#E6E6E6] bg-white text-[#171717] hover:border-[#C0266D] hover:text-[#C0266D]",
                  ].join(" ")}
                >
                  <span className={`grid size-7 shrink-0 place-items-center rounded-full ${active ? "bg-white text-[#C0266D]" : "bg-[#F9F9F9] text-[#4A1F42]"}`}>
                    {category.displayName.slice(0, 1).toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block line-clamp-1 text-[11px] font-bold leading-tight">{category.displayName}</span>
                    <span className="mt-0.5 block text-[9px] leading-none text-[#888888]">{category.count} {category.count === 1 ? "item" : "items"}</span>
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Deals banner */}
        {filters.sort === "featured" && filters.deals !== true && (
          <section className="mb-6">
            <div className="relative rounded-[16px] overflow-hidden bg-[#F9F9F9] border border-[#E6E6E6]">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-40" aria-hidden="true" />
              <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center gap-4 p-6 sm:p-8">
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C0266D] mb-1">Flash Deal</p>
                  <h2 className="font-display text-[20px] font-bold text-[#171717] leading-tight mb-2">Up to 50% off</h2>
                  <p className="text-sm text-[#666666] mb-4">Selected gift hampers and personalised items.</p>
                  <Link href="/shop?deals=1" className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#C0266D] px-4 py-2 text-xs font-bold text-white hover:bg-[#a01e5a] transition-colors">Shop deals &rarr;</Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Sort & Results bar */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#888888]">{result.total} {result.total === 1 ? "item" : "items"}</span>
            <select
              defaultValue={filters.sort}
              className="rounded-[8px] border border-[#E6E6E6] bg-white px-2.5 py-1.5 text-xs font-medium text-[#171717] outline-none focus:border-[#C0266D]"
              onChange={(e) => {
                const sp = new URLSearchParams(window.location.search);
                sp.set("sort", e.target.value);
                sp.delete("page");
                window.location.href = `/shop?${sp.toString()}`;
              }}
            >
              {Object.entries(SORT_LABELS).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
          </div>
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              <span className="text-[10px] font-bold text-[#888888]">Filtering by:</span>
              {activeFilters.map((f, i) => (
                <span key={i} className="rounded-full border border-[#E6E6E6] bg-[#F9F9F9] px-2 py-1 text-[10px] text-[#4A1F42]">{f}</span>
              ))}
              <button
                onClick={() => {
                  const sp = new URLSearchParams(window.location.search);
                  for (const key of ["q", "category", "occasion", "recipient", "collection", "min", "max", "personalized", "inStock", "flashSale", "deals", "bestSeller"]) {
                    sp.delete(key);
                  }
                  sp.set("sort", "featured");
                  window.location.href = `/shop?${sp.toString()}`;
                }}
                className="rounded-full border border-[#E6E6E6] bg-white px-2 py-1 text-[10px] font-bold text-[#C0266D] hover:bg-[#F9F9F9] transition-colors"
              >
                Clear
              </button>
            </div>
          )}
        </div>

        {/* Product grid - exactly 2 per row on mobile */}
        {result.items.length > 0 ? (
          <>
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
              {result.items.map((product, index) => (
                <ProductCard key={product.id} product={product} priority={index < 4} />
              ))}
            </div>
            {result.pages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {result.page > 1 && (
                  <Link
                    href={`/shop?${paginationParams.toString()}&page=${result.page - 1}`}
                    className="rounded-[10px] border border-[#E6E6E6] bg-white px-4 py-2.5 text-sm font-bold text-[#4A1F42] shadow-sm hover:bg-[#F9F9F9] transition-colors"
                  >
                    Prev
                  </Link>
                )}
                <span className="text-xs font-bold text-[#171717]">Page {result.page} of {result.pages}</span>
                {result.page < result.pages && (
                  <Link
                    href={`/shop?${paginationParams.toString()}&page=${result.page + 1}`}
                    className="rounded-[10px] border border-[#E6E6E6] bg-white px-4 py-2.5 text-sm font-bold text-[#4A1F42] shadow-sm hover:bg-[#F9F9F9] transition-colors"
                  >
                    Next
                  </Link>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[20px] border border-dashed border-[#E6E6E6] bg-white p-16 sm:p-24 text-center shadow-sm">
            <span className="text-[48px]">🔍</span>
            <h2 className="mt-4 font-display text-[20px] font-bold text-[#171717]">No gifts found</h2>
            <p className="mt-2 text-sm text-[#888888]">Try adjusting your search or browse all gifts instead.</p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#C0266D] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#a01e5a] transition-colors"
            >
              Browse all gifts &rarr;
            </Link>
          </div>
        )}
      </main>

      <FloatingCartBar />
    </div>
  );
}

import "server-only";

import Link from "next/link";
import { listProducts, type ProductListFilters, type ProductCardData } from "@/lib/data/products";
import { listCategories } from "@/lib/data/catalog";
import { buildMetadata, jsonLdItemList } from "@/lib/seo";
import { ProductCard } from "@/components/product/ProductCard";
import { FloatingCartBar } from "@/components/cart/FloatingCartBar";
import { ShopSearchHeader } from "@/components/shop/ShopSearchHeader";
import { ShopToolbar } from "@/components/shop/ShopToolbar";
import { ShopFiltersMenu } from "@/components/shop/ShopFiltersMenu";
import { formatKES } from "@/lib/utils";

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
  const get = (key: string) => {
    const value = sp[key];
    return Array.isArray(value) ? value[0] : value;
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

  // Database calls are wrapped so the shop still renders a usable page if the
  // production database is temporarily unreachable.
  let result = {
    items: [] as ProductCardData[],
    total: 0,
    page: 1,
    pages: 1,
    pageSize: 24,
  };
  let allCategories: Awaited<ReturnType<typeof listCategories>> = [];

  try {
    const [productsResult, categoriesResult] = await Promise.all([
      listProducts(filters),
      listCategories(),
    ]);
    result = productsResult;
    allCategories = categoriesResult;
  } catch (dbError) {
    console.error("Shop page database error:", dbError);
  }

  const categories = allCategories
    .filter((category) => category.kind === "CATEGORY" && (category._count.products ?? 0) > 0 && category.parentId === null)
    .map((category) => ({
      ...category,
      count: category._count.products ?? 0,
      displayName: /^jewerly$/i.test(category.name.trim()) ? "Jewellery" : category.name,
    }));

  const occasions = allCategories
    .filter((category) => category.kind === "OCCASION" && (category._count.products ?? 0) > 0)
    .map((category) => ({ slug: category.slug, name: category.name, count: category._count.products ?? 0 }));

  const recipients = allCategories
    .filter((category) => category.kind === "RECIPIENT" && (category._count.products ?? 0) > 0)
    .map((category) => ({ slug: category.slug, name: category.name, count: category._count.products ?? 0 }));

  const prices = result.items.map((product) => product.price);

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
    filters.category ? categories.find((category) => category.slug === filters.category)?.displayName ?? filters.category : undefined,
    filters.occasion ? occasions.find((occasion) => occasion.slug === filters.occasion)?.name ?? filters.occasion : undefined,
    filters.recipient ? recipients.find((recipient) => recipient.slug === filters.recipient)?.name ?? filters.recipient : undefined,
    filters.personalized ? "Personalized" : undefined,
    filters.inStock ? "In stock" : undefined,
    filters.flashSale ? "Flash sale" : undefined,
    filters.deals ? "On sale" : undefined,
    filters.bestSeller ? "Best sellers" : undefined,
    filters.sort && filters.sort !== "featured" ? SORT_LABELS[filters.sort] ?? filters.sort : undefined,
    filters.min != null ? `KSh ${filters.min}+` : undefined,
    filters.max != null ? `up to KSh ${filters.max}` : undefined,
  ].filter((filter): filter is string => Boolean(filter));

  return (
    <div className="zed-shop-page min-h-screen bg-[#F9F9F9]">
      {result.items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(
              jsonLdItemList(
                result.items.map((product) => ({
                  name: product.name,
                  path: `/product/${product.slug}`,
                  image: product.images[0]?.url ?? null,
                })),
              ),
            ),
          }}
        />
      )}

      <ShopSearchHeader initialQuery={filters.q} />

      <main className="container-zed px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
        <div className="mb-5">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C0266D]">All Gifts</p>
          <h1 className="font-display text-[24px] font-bold leading-tight text-[#171717]">Shop All Gifts</h1>
        </div>

        {categories.length > 0 && (
          <section className="mb-6">
            <div className="mb-3 flex items-end justify-between gap-2">
              <h2 className="text-[14px] font-bold text-[#171717]">Categories</h2>
              <Link href="/shop" className="text-[11px] font-bold text-[#C0266D] underline-offset-2 transition-colors hover:text-[#a01e5a] hover:underline">View all &rarr;</Link>
            </div>
            <div className="scrollbar-none flex snap-x snap-mandatory touch-pan-x items-center gap-2 overflow-x-auto overscroll-x-contain pb-1">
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
                        ? "border-[#C0266D] bg-[#C0266D] text-white shadow-sm"
                        : "border-[#E6E6E6] bg-white text-[#171717] hover:border-[#C0266D] hover:text-[#C0266D]",
                    ].join(" ")}
                  >
                    <span className={`grid size-7 shrink-0 place-items-center rounded-full ${active ? "bg-white text-[#C0266D]" : "bg-[#F9F9F9] text-[#4A1F42]"}`}>
                      {category.displayName.slice(0, 1).toUpperCase()}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block line-clamp-1 text-[11px] font-bold leading-tight">{category.displayName}</span>
                      <span className={`mt-0.5 block text-[9px] leading-none ${active ? "text-white/80" : "text-[#888888]"}`}>{category.count} {category.count === 1 ? "item" : "items"}</span>
                    </span>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {filters.sort === "featured" && filters.deals !== true && (
          <section className="mb-6">
            <div className="relative overflow-hidden rounded-[16px] border border-[#E6E6E6] bg-[#4A1F42]">
              <div
                className="absolute inset-0 bg-cover bg-center opacity-30"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=800&q=80')" }}
                aria-hidden="true"
              />
              <div className="relative z-10 flex flex-col items-start gap-4 p-5 sm:p-8 lg:flex-row lg:items-center">
                <div className="flex-1">
                  <p className="mb-1 text-xs font-bold uppercase tracking-[0.16em] text-[#F59E0B]">Flash Deal</p>
                  <h2 className="mb-2 font-display text-[20px] font-bold leading-tight text-white">Up to 50% off</h2>
                  <p className="mb-4 text-sm text-white/80">Selected gift hampers and personalised items.</p>
                  <Link href="/shop?deals=1" className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#F59E0B] px-4 py-2 text-xs font-bold text-[#171717] transition-colors hover:bg-[#d97706]">
                    Shop deals &rarr;
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        <ShopToolbar total={result.total} sort={filters.sort ?? "featured"} sortLabels={SORT_LABELS} activeFilters={activeFilters} />
        <ShopFiltersMenu
          categories={categories.map((category) => ({ slug: category.slug, name: category.displayName, count: category.count }))}
          occasions={occasions}
          recipients={recipients}
          minPrice={prices.length > 0 ? Math.min(...prices) : 0}
          maxPrice={prices.length > 0 ? Math.max(...prices) : 0}
          sortLabels={SORT_LABELS}
        />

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
                    className="rounded-[10px] border border-[#E6E6E6] bg-white px-4 py-2.5 text-sm font-bold text-[#4A1F42] shadow-sm transition-colors hover:bg-[#F9F9F9]"
                  >
                    Prev
                  </Link>
                )}
                <span className="text-xs font-bold text-[#171717]">Page {result.page} of {result.pages}</span>
                {result.page < result.pages && (
                  <Link
                    href={`/shop?${paginationParams.toString()}&page=${result.page + 1}`}
                    className="rounded-[10px] border border-[#E6E6E6] bg-white px-4 py-2.5 text-sm font-bold text-[#4A1F42] shadow-sm transition-colors hover:bg-[#F9F9F9]"
                  >
                    Next
                  </Link>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="rounded-[20px] border border-dashed border-[#E6E6E6] bg-white p-16 text-center shadow-sm sm:p-24">
            <span className="text-[48px]">🔍</span>
            <h2 className="mt-4 font-display text-[20px] font-bold text-[#171717]">No gifts found</h2>
            <p className="mt-2 text-sm text-[#888888]">Try adjusting your search or browse all gifts instead.</p>
            <Link
              href="/shop"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#C0266D] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#a01e5a]"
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

import "server-only";

import { Suspense } from "react";
import Link from "next/link";
import { listProducts, type ProductListFilters } from "@/lib/data/products";
import { jsonLdItemList } from "@/lib/seo";
import { listCategories } from "@/lib/data/catalog";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { ShopMobileTools } from "@/components/shop/ShopMobileTools";
import { FloatingCartBar } from "@/components/cart/FloatingCartBar";
import { ShopFiltersMenu } from "@/components/shop/ShopFiltersMenu";
import { Pagination } from "@/components/shop/Pagination";
import { ShopSections, getShopSectionData, type ShopSection } from "@/components/shop/ShopSections";
import type { ReactNode } from "react";

const SORT_LABELS: Record<string, string> = {
  featured: "Featured",
  popular: "Most popular",
  new: "Newest",
  "price-asc": "Price: Low to High",
  "price-desc": "Price: High to Low",
  rating: "Top rated",
  name: "Name A-Z",
};

export async function ListingPage({
 title,
 filters,
  href,
  sidebar,
  hero,
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  filters: ProductListFilters;
  href: string;
  sidebar?: ReactNode;
  hero?: ReactNode;
}) {
  let result: Awaited<ReturnType<typeof listProducts>> = {
    items: [],
    total: 0,
    page: filters.page ?? 1,
    pageSize: 24,
    pages: 1,
    minPrice: 0,
    maxPrice: 0,
  };
  let allCategories: Awaited<ReturnType<typeof listCategories>> = [];

  try {
    [result, allCategories] = await Promise.all([
      listProducts(filters),
      listCategories(),
    ]);
  } catch (dbError) {
    // Keep catalogue pages usable during a transient database outage.
    console.error("Listing page database error:", dbError);
  }

  const occasions = allCategories
    .filter((c) => c.kind === "OCCASION")
    .map((c) => ({ slug: c.slug, name: c.name, count: c._count.products }));
  const recipients = allCategories
    .filter((c) => c.kind === "RECIPIENT")
    .map((c) => ({ slug: c.slug, name: c.name, count: c._count.products }));
  const categories = allCategories
    .filter((c) => c.kind === "CATEGORY")
    .map((c) => ({ slug: c.slug, name: c.name, count: c._count.products, parentId: c.parentId }));

  const nameBySlug = new Map(
    [...occasions, ...recipients, ...categories].map((c) => [c.slug, c.name])
  );

  const activeFilters = [
    filters.q ? `"${filters.q}"` : undefined,
    filters.category ? nameBySlug.get(filters.category) ?? filters.category : undefined,
    filters.occasion ? nameBySlug.get(filters.occasion) ?? filters.occasion : undefined,
    filters.recipient ? nameBySlug.get(filters.recipient) ?? filters.recipient : undefined,
    filters.collection ? filters.collection.replace(/-/g, " ") : undefined,
    filters.personalized ? "Personalized" : undefined,
    filters.inStock ? "In stock" : undefined,
    filters.flashSale ? "Flash sale" : undefined,
    filters.deals ? "On sale" : undefined,
    filters.bestSeller ? "Best sellers" : undefined,
    filters.sort && filters.sort !== "featured" ? SORT_LABELS[filters.sort] ?? filters.sort : undefined,
    filters.min != null ? `KES ${filters.min}+` : undefined,
    filters.max != null ? `up to KES ${filters.max}` : undefined,
  ].filter(Boolean);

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

  const showSections = activeFilters.length === 0 && result.page <= 1;
  let sectionData: { sections: ShopSection[]; shownIds: string[] } = { sections: [], shownIds: [] };
  if (showSections) {
    try {
      sectionData = await getShopSectionData();
    } catch (dbError) {
      console.error("Listing sections database error:", dbError);
    }
  }
  const shownIds = new Set(sectionData.shownIds);
  const gridItems = result.items.filter((p) => !shownIds.has(p.id));
  const visibleCategories = categories
    .filter((category) => category.count > 0 && category.parentId === null)
    .map((category) => ({
      ...category,
      displayName: /^jewerly$/i.test(category.name.trim()) ? "Jewellery" : category.name,
    }));

  return (
    <div className="zed-shop-listing zed-catalogue-page container-zed bg-transparent py-2 sm:py-5 lg:py-6">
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
      <div className={sidebar ? "lg:flex lg:items-start lg:gap-8" : undefined}>
        {sidebar ? <div className="hidden shrink-0 lg:block lg:w-60 xl:w-64">{sidebar}</div> : null}
        <div className="min-w-0 flex-1">
          <ShopMobileTools />
          <header className="zed-catalogue-heading mb-3 flex items-end justify-between gap-3 border-0 pb-1 sm:mb-5 sm:gap-4 sm:pb-2">
            <div className="min-w-0 flex-1"><p className="mb-1 text-[10px] font-bold uppercase tracking-[.16em] text-[var(--zed-brand-secondary)] sm:text-xs">Zed Gift Shop</p><h1 className="font-display text-xl font-extrabold tracking-tight text-[var(--zed-text-heading)] sm:text-2xl">{title === "Shop All Gifts" ? "Find the perfect gift" : title}</h1></div>
            <div className="hidden shrink-0 items-center justify-end gap-2 sm:flex">
              <Suspense fallback={null}>
                <ShopFiltersMenu
                  categories={categories}
                  occasions={occasions}
                  recipients={recipients}
                  minPrice={result.minPrice}
                  maxPrice={result.maxPrice}
                  sortLabels={SORT_LABELS}
                />
              </Suspense>
            </div>
          </header>

          <div className="mt-0">
            {visibleCategories.length > 0 && (
              <section aria-label="Browse product categories" className="zed-category-rail mb-3 sm:mb-4">
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <Link href="/shop" className="shrink-0 text-[9px] font-semibold leading-tight text-[#72952e] hover:underline sm:text-[10px]">View all</Link>
                </div>
                <div className="flex snap-x snap-mandatory items-center gap-1.5 overflow-x-auto overscroll-x-contain pb-0 scrollbar-none touch-pan-x sm:gap-2">
                  {visibleCategories.map((category, index) => {
                    const active = filters.category === category.slug;
                    const toneClass = "bg-[color-mix(in_srgb,var(--zed-brand-secondary,var(--color-plum-800))_12%,white)] text-[var(--zed-brand-secondary,var(--color-plum-800))]";
                    return (
                      <Link
                        key={category.slug}
                        href={`/shop?category=${encodeURIComponent(category.slug)}`}
                        aria-current={active ? "page" : undefined}
                        className={`zed-category-chip flex h-10 min-w-max shrink-0 snap-start items-center gap-2 rounded-full border bg-white/90 px-3 text-left transition-colors sm:h-11 sm:px-4 ${active ? "is-active border-[var(--zed-brand-primary,var(--color-plum-800))] ring-1 ring-[var(--zed-brand-primary,var(--color-plum-800))]" : "border-[var(--zed-store-border)] hover:border-[var(--zed-brand-secondary,var(--color-plum-800))]/40"}`}
                      >
                        <span className={`grid size-7 shrink-0 place-items-center rounded text-[11px] font-black sm:size-8 ${toneClass}`}>
                          {category.displayName.slice(0, 1).toUpperCase()}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block line-clamp-1 text-[9px] font-bold leading-tight text-[#303030] sm:text-[10px]">{category.displayName}</span>
                          <span className="mt-0.5 block text-[8px] leading-none text-[#888]">{category.count} {category.count === 1 ? "item" : "items"}</span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            )}
            {hero}
            {showSections && <ShopSections sections={sectionData.sections} />}
            {gridItems.length > 0 ? (
              <div className="rounded-2xl bg-transparent p-0 sm:glass-panel sm:p-3">
                <ProductGrid products={gridItems} />
              </div>
            ) : showSections ? null : (
              <ProductGrid products={[]} />
            )}
            {result.pages > 1 ? <Pagination
              page={result.page}
              pages={result.pages}
              total={result.total}
              pageSize={result.pageSize}
              href={href}
              query={paginationParams.toString()}
            /> : null}
          </div>
        </div>
      </div>
      <FloatingCartBar />
    </div>
  );
}

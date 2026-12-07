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
  const [result, allCategories] = await Promise.all([
    listProducts(filters),
    listCategories(),
  ]);

  const occasions = allCategories
    .filter((category) => category.kind === "OCCASION")
    .map((category) => ({ slug: category.slug, name: category.name, count: category._count.products }));
  const recipients = allCategories
    .filter((category) => category.kind === "RECIPIENT")
    .map((category) => ({ slug: category.slug, name: category.name, count: category._count.products }));
  const categories = allCategories
    .filter((category) => category.kind === "CATEGORY")
    .map((category) => ({ slug: category.slug, name: category.name, count: category._count.products, parentId: category.parentId }));

  const nameBySlug = new Map(
    [...occasions, ...recipients, ...categories].map((category) => [category.slug, category.name]),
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
    if (value !== undefined && value !== "" && value !== false) paginationParams.set(key, String(value));
  }

  const showSections = activeFilters.length === 0 && result.page <= 1;
  const sectionData: { sections: ShopSection[]; shownIds: string[] } = showSections
    ? await getShopSectionData()
    : { sections: [], shownIds: [] };
  const shownIds = new Set(sectionData.shownIds);
  const gridItems = result.items.filter((product) => !shownIds.has(product.id));
  const visibleCategories = categories
    .filter((category) => category.count > 0 && category.parentId === null)
    .map((category) => ({
      ...category,
      displayName: /^jewerly$/i.test(category.name.trim()) ? "Jewellery" : category.name,
    }));

  return (
    <div className="zed-shop-listing zed-catalogue-page zed-shop-page container-zed">
      {activeFilters.length > 0 && result.items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdItemList(result.items.map((product) => ({
              name: product.name,
              path: `/product/${product.slug}`,
              image: product.images[0]?.url ?? null,
            })))),
          }}
        />
      )}

      <ShopMobileTools />

      <header className="zed-shop-intro">
        <div className="zed-shop-intro-copy">
          <span className="zed-shop-kicker">ZED GIFT SHOP · GIFTS FOR EVERY MOMENT</span>
          <h1>{title === "Shop All Gifts" ? "Find your next favourite gift." : title}</h1>
          <p>Thoughtful finds for birthdays, celebrations, and the people who matter.</p>
        </div>
        <div className="zed-shop-intro-count">
          <strong>{result.total.toLocaleString("en-KE")}</strong>
          <span>{result.total === 1 ? "gift to discover" : "gifts to discover"}</span>
        </div>
      </header>

      {visibleCategories.length > 0 && (
        <nav aria-label="Shop by category" className="zed-shop-category-nav">
          <Link href="/shop" aria-current={!filters.category ? "page" : undefined} className={!filters.category ? "is-active" : ""}>All gifts</Link>
          {visibleCategories.map((category) => (
            <Link
              key={category.slug}
              href={`/shop?category=${encodeURIComponent(category.slug)}`}
              aria-current={filters.category === category.slug ? "page" : undefined}
              className={filters.category === category.slug ? "is-active" : ""}
            >
              {category.displayName}
              <span>{category.count}</span>
            </Link>
          ))}
        </nav>
      )}

      {hero}

      <section className="zed-shop-results" aria-label="Gift catalogue">
        <div className="zed-shop-results-bar">
          <div>
            <h2>{activeFilters.length ? "Your results" : "Explore the collection"}</h2>
            <p>{activeFilters.length ? activeFilters.join(" · ") : "Find something meaningful, made for the moment."}</p>
          </div>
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

        {showSections && <ShopSections sections={sectionData.sections} />}

        {gridItems.length > 0 ? (
          <ProductGrid products={gridItems} />
        ) : showSections ? null : (
          <ProductGrid products={[]} />
        )}

        {result.pages > 1 && (
          <Pagination
            page={result.page}
            pages={result.pages}
            total={result.total}
            pageSize={result.pageSize}
            href={href}
            query={paginationParams.toString()}
          />
        )}
      </section>

      <FloatingCartBar />
    </div>
  );
}

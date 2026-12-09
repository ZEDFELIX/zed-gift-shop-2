import "server-only";

import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Star, ShieldCheck, Truck, Quote, Gift, ShoppingBag } from "lucide-react";
import { getProductBySlug, getRelatedProducts, productSeoTitle } from "@/lib/data/products";
import { getSetting } from "@/lib/data/settings";
import { listApprovedReviews, ratingBreakdown, type ReviewCard } from "@/lib/data/reviews";
import { getSession } from "@/lib/auth";
import { buildMetadata, jsonLdBreadcrumb, jsonLdProduct } from "@/lib/seo";
import { discountPercent, formatKES } from "@/lib/utils";
import { SITE } from "@/lib/constants";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductPurchase } from "@/components/product/ProductPurchase";
import { ReviewForm } from "@/components/product/ReviewForm";
import { ReviewActions } from "@/components/reviews/ReviewActions";
import { NotifyWhenBack } from "@/components/product/NotifyWhenBack";
import { TrackPageView } from "@/components/analytics/Trackers";
import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { zed, zedClass } from "@/components/ui/design-system";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return {};
  return buildMetadata({
    title: productSeoTitle(product),
    description: product.shortDescription ?? product.description ?? undefined,
    path: `/product/${slug}`,
    image: product.images[0]?.url ?? undefined,
    type: "article",
  });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug).catch(() => null);
  if (!product) notFound();

  let reviews: ReviewCard[] = [];
  let wrapOptions: Awaited<ReturnType<typeof prisma.giftWrap.findMany>> = [];
  let related: Prisma.ProductGetPayload<{
    include: { images: true; variants: true };
  }>[] = [];
  let categories: Awaited<ReturnType<typeof prisma.category.findMany>> = [];
  let whatsappNumber: string | null = null;

  try {
    const [r, w, rel, cats, wa] = await Promise.all([
      listApprovedReviews(product.id).catch(() => []),
      prisma.giftWrap.findMany({ where: { active: true }, orderBy: { sortOrder: "asc" } }).catch(() => []),
      getRelatedProducts(product.id, product.categories.map((c) => c.categoryId)).catch(() => []),
      Promise.resolve(product.categories.map((c) => c.category)),
      getSetting("whatsappNumber").catch(() => null),
    ]);
    reviews = r;
    wrapOptions = w;
    related = rel;
    categories = cats;
    whatsappNumber = typeof wa === "string" ? wa : null;
  } catch (dbError) {
    console.error("Product page database error:", dbError);
  }

  const breakdown = ratingBreakdown(reviews);
  const session = await getSession();
  const signedIn = Boolean(session?.sub);
  const sale = discountPercent(product.price, product.compareAtPrice);
  const isFlashSaleProduct = product.tags.some((tag) => tag.trim().toLowerCase() === "flash-sale");
  const inStock = !product.trackInventory || product.quantity > product.reservedQuantity;
  const totalStock = product.quantity - product.reservedQuantity;
  const personalizationFields = product.personalizationFieldsJson
    ? (JSON.parse(product.personalizationFieldsJson) as { key: string; label: string; type: string; required?: boolean; maxLength?: number }[])
    : [];

  const primaryImage = product.images[0]?.url?.trim();
  const whatsappImage = primaryImage
    ? primaryImage.startsWith("http")
      ? primaryImage
      : `${SITE.url.replace(/\/$/, "")}${primaryImage.startsWith("/") ? "" : "/"}${primaryImage}`
    : undefined;
  const whatsappProductUrl = `${SITE.url.replace(/\/$/, "")}/product/${product.slug}`;

  const breadcrumb = jsonLdBreadcrumb([
    { name: "Shop", path: "/shop" },
    ...(categories[0] ? [{ name: categories[0].name, path: `/gifts/${categories[0].slug}` }] : []),
    { name: product.name, path: `/product/${product.slug}` },
  ]);

  const productJsonLd = jsonLdProduct({
    name: product.name,
    description: product.description,
    image: product.images[0]?.url,
    images: product.images.map((img) => img.url),
    price: product.price,
    sku: product.sku,
    url: `/product/${product.slug}`,
    brand: SITE.name,
    category: categories[0]?.name ?? null,
    availability: inStock ? "in" : "out",
    ratingValue: breakdown.average,
    reviewCount: breakdown.count,
    reviews: reviews.map((r) => ({
      author: r.authorName ?? null,
      rating: r.rating,
      body: r.comment ?? r.title ?? null,
      date: r.createdAt,
    })),
  });

  return (
    <div className="container-zed px-0 pb-8 pt-0 sm:px-4 sm:py-8 lg:py-12">
      <TrackPageView
        event="view_item"
        params={{ currency: "KES", value: product.price, items: [{ item_id: product.id, item_name: product.name }] }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-4 hidden items-center gap-1.5 overflow-x-auto text-xs text-[rgba(48,37,34,0.62)] sm:flex">
        <Link href="/" className="hover:text-[var(--zed-brand-primary)]">Home</Link>
        <ChevronRight className="size-3.5 shrink-0" />
        <Link href="/shop" className="hover:text-[var(--zed-brand-primary)]">Shop</Link>
        {categories[0] && (
          <>
            <ChevronRight className="size-3.5 shrink-0" />
            <Link href={`/gifts/${categories[0].slug}`} className="whitespace-nowrap hover:text-[var(--zed-brand-primary)]">
              {categories[0].name}
            </Link>
          </>
        )}
        <ChevronRight className="size-3.5 shrink-0" />
        <span className="whitespace-nowrap text-[var(--zed-text-heading)] font-medium">{product.name}</span>
      </nav>

      <div className="grid min-w-0 gap-6 sm:gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Gallery */}
        <div className="space-y-3 sm:space-y-4">
          <ProductGallery images={product.images.map((img) => ({ url: img.url, alt: img.alt }))} name={product.name} sale={sale} />
          {product.videoUrl && (
            <div className="mt-4 overflow-hidden rounded-[16px] bg-black/5 border border-[var(--color-edge)]/30">
              <video src={product.videoUrl} controls playsInline preload="metadata" className="aspect-video w-full object-cover" aria-label={`${product.name} product video`} />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <div className="flex flex-wrap items-center gap-2">
            {isFlashSaleProduct && (
              <span className="inline-flex items-center rounded-full bg-[var(--zed-brand-secondary)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[var(--zed-button-text)] shadow-sm" aria-label="This product is in the Flash Sale">
                Flash Sale
              </span>
            )}
            {categories.slice(0, 3).map((c) => (
              <Link key={c.id} href={`/gifts/${c.slug}`} className="rounded-full bg-[var(--zed-milk-white)] px-3 py-1 text-[11px] font-semibold text-[var(--zed-brand-primary)] hover:bg-[var(--zed-brand-secondary)] hover:text-[var(--zed-button-text)] transition-colors">
                {c.name}
              </Link>
            ))}
            {product.tags.slice(0, 2).map((t) => (
              <span key={t} className="rounded-full border border-[var(--color-edge)] bg-white px-3 py-1 text-[11px] font-semibold text-[var(--zed-text-muted)]">
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-1">
            <span className="flex items-center gap-1 text-[var(--zed-brand-primary)]">
              <Gift className="size-4" /> <span className="font-semibold text-xs sm:text-sm uppercase tracking-wider text-[var(--zed-brand-primary)]">Premium gift</span>
            </span>
          </div>

          <h1 className="mt-3 font-display text-[24px] font-extrabold leading-tight text-[var(--zed-text-heading)] sm:mt-4 sm:text-4xl lg:text-[42px]">{product.name}</h1>
          {product.headline && <p className="mt-2 text-lg text-[var(--zed-text-muted)]">{product.headline}</p>}

          <div className="mt-4 flex items-center gap-2">
            {breakdown.count > 0 ? (
              <>
                <span className="flex items-center gap-1 text-[var(--zed-brand-primary)]">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`size-4 ${s <= Math.round(breakdown.average) ? "fill-[var(--zed-brand-primary)] text-[var(--zed-brand-primary)]" : "text-[var(--zed-text-muted)]"}`} />
                  ))}
                </span>
                <a href="#reviews" className="text-sm text-[var(--zed-text-muted)] underline-offset-2 hover:text-[var(--zed-brand-primary)] hover:underline">
                  {breakdown.average.toFixed(1)} | {breakdown.count} review{breakdown.count === 1 ? "" : "s"}
                </a>
              </>
            ) : (
              <p className="text-sm text-[var(--zed-text-muted)]">Be the first to review this gift</p>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-baseline gap-3">
            <p className="font-display text-3xl font-black text-[var(--zed-brand-primary)] sm:text-4xl">{formatKES(product.price)}</p>
            {product.compareAtPrice != null && product.compareAtPrice > product.price && (
              <>
                <p className="text-xl text-[var(--zed-text-muted)] line-through">{formatKES(product.compareAtPrice)}</p>
                <span className="rounded-full bg-[var(--zed-brand-secondary)] px-2.5 py-1 text-xs font-bold text-[var(--zed-button-text)]">
                  Save {formatKES(product.compareAtPrice - product.price)}
                </span>
                {sale != null && (
                  <span className="rounded-full bg-[var(--zed-brand-primary)] px-2.5 py-1 text-[10px] font-bold text-[var(--zed-button-text)]">
                    -{sale}%
                  </span>
                )}
              </>
            )}
          </div>

          <p className="mt-1.5 text-sm">
            {inStock ? (
              <span className="font-semibold text-[var(--zed-brand-primary)]">
                In stock{totalStock <= product.lowStockThreshold ? ` - only ${totalStock} left` : ""}
              </span>
            ) : (
              <span className="font-semibold text-red-600">Out of stock</span>
            )}
          </p>

          {product.shortDescription && <p className="mt-6 leading-relaxed text-[var(--zed-text-body)]">{product.shortDescription}</p>}

          {!inStock && (
            <div className="mt-6">
              <NotifyWhenBack productId={product.id} />
            </div>
          )}

          <div className="mt-8">
            <ProductPurchase
              productId={product.id}
              slug={product.slug}
              basePrice={product.price}
              compareAtPrice={product.compareAtPrice}
              variants={product.variants.map((v) => ({
                id: v.id,
                name: v.name,
                value: v.value,
                priceOffset: v.priceOffset,
                inStock: !product.trackInventory || v.quantity - v.reservedQuantity > 0,
              }))}
              personalizationFields={personalizationFields}
              giftWrapOptions={wrapOptions.map((w) => ({ id: w.id, name: w.name, price: w.price, active: w.active }))}
              giftWrapAvailable={product.giftWrapAvailable}
              giftMessageAvailable={product.giftMessageAvailable}
              inStock={inStock}
              productName={product.name}
              whatsappNumber={typeof whatsappNumber === "string" && whatsappNumber.trim() ? whatsappNumber.trim() : "254711436169"}
              productImage={whatsappImage}
              productUrl={whatsappProductUrl}
            />
          </div>

          {/* USPs */}
          <div className="mt-8 grid gap-4 rounded-[16px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-5 sm:grid-cols-3 shadow-sm">
            <div className="flex items-center gap-2.5 text-sm text-[var(--zed-text-body)]">
              <Truck className="size-5 shrink-0 text-[var(--zed-brand-primary)]" />
              <span>Nairobi same-day delivery · countrywide 1–7 days</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--zed-text-body)]">
              <ShieldCheck className="size-5 shrink-0 text-[var(--zed-brand-primary)]" />
              <span>Secure M-PESA payment</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--zed-text-body)]">
              <Quote className="size-5 shrink-0 text-[var(--zed-brand-primary)]" />
              <span>Free gift note included</span>
            </div>
            <div className="flex items-center gap-2.5 text-sm text-[var(--zed-text-body)]">
              <span className="grid size-5 shrink-0 place-items-center rounded-[8px] bg-[var(--zed-brand-secondary)] text-[10px] font-bold text-[var(--zed-button-text)]">KES</span>
              <span>Prices in KES</span>
            </div>
          </div>
        </div>
      </div>

      {/* Description */}
      {product.description && (
        <section className="mx-auto mt-10 max-w-3xl px-4 sm:mt-16 sm:px-0">
          <h2 className="font-display text-2xl font-bold text-[var(--zed-text-heading)]">About this gift</h2>
          <p className="mt-4 whitespace-pre-line leading-relaxed text-[var(--zed-text-body)]">{product.description}</p>
        </section>
      )}

      {/* Reviews */}
      <section id="reviews" className="mx-auto mt-10 max-w-4xl px-4 sm:mt-16 sm:px-0">
        <h2 className="font-display text-2xl font-bold text-[var(--zed-text-heading)]">Customer reviews</h2>
        {reviews.length > 0 && (
          <div className="mt-1">
            <Link href={`/reviews?product=${product.slug}`} className="text-sm font-semibold text-[var(--zed-brand-primary)] underline decoration-[var(--zed-brand-primary)] underline-offset-4 hover:text-[var(--zed-brand-secondary)]">
              See all {breakdown.count} review{breakdown.count === 1 ? "" : "s"}
            </Link>
          </div>
        )}
        {breakdown.count > 0 && (
          <div className="mt-4 grid gap-6 sm:grid-cols-[180px_1fr]">
            <div>
              <p className="font-display text-5xl font-black text-[var(--zed-text-heading)]">{breakdown.average.toFixed(1)}</p>
              <div className="mt-1 flex gap-0.5 text-[var(--zed-brand-primary)]">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`size-4 ${s <= Math.round(breakdown.average) ? "fill-[var(--zed-brand-primary)] text-[var(--zed-brand-primary)]" : "text-[var(--zed-text-muted)]"}`} />
                ))}
              </div>
              <p className="mt-1 text-sm text-[var(--zed-text-muted)]">{breakdown.count} review{breakdown.count === 1 ? "" : "s"}</p>
            </div>
            <div className="space-y-1.5">
              {breakdown.buckets.map((b) => (
                <div key={b.star} className="flex items-center gap-3 text-xs">
                  <span className="w-8 text-[var(--zed-text-muted)]">{b.star}</span>
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--zed-milk-white)]">
                    <div className="h-full rounded-full bg-[var(--zed-brand-primary)]" style={{ width: `${b.percent}%` }} />
                  </div>
                  <span className="w-8 text-right text-[var(--zed-text-muted)]">{b.count}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 grid min-w-0 gap-8 sm:mt-12 sm:gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            {reviews.length === 0 && (
              <p className="rounded-[16px] border border-dashed border-[var(--color-edge)]/40 bg-[var(--zed-milk-white)]/50 px-6 py-10 text-center text-sm text-[var(--zed-text-muted)]">
                No reviews yet. Be the first to share your experience.
              </p>
            )}
            {reviews.slice(0, 6).map((r) => (
              <article key={r.id} className="rounded-[16px] border border-[var(--color-edge)] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="grid size-9 place-items-center rounded-full bg-[var(--zed-milk-white)] font-bold text-[var(--zed-brand-primary)]">
                      {(r.authorName ?? "ZED").charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--zed-text-heading)]">{r.authorName ?? "Verified customer"}</p>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className={`size-3.5 ${s <= r.rating ? "fill-[var(--zed-brand-primary)] text-[var(--zed-brand-primary)]" : "text-[var(--zed-text-muted)]"}`} />
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs text-[var(--zed-text-muted)]">{r.createdAt.toLocaleDateString("en-KE", { month: "short", year: "numeric" })}</span>
                </div>
                {r.title && <p className="mt-3 font-semibold text-[var(--zed-text-heading)]">{r.title}</p>}
                {r.comment && <p className="mt-1 text-sm leading-relaxed text-[var(--zed-text-body)]">{r.comment}</p>}
                {r.images.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(r.images as string[]).map((src: string, i: number) => (
                      <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="block">
                        <Image
                          src={src}
                          alt={`${product.name} review photo ${i + 1}`}
                          width={80}
                          height={80}
                          className="size-20 rounded-lg object-cover ring-1 ring-[var(--color-edge)]/30 transition-transform hover:scale-105"
                          sizes="80px"
                        />
                      </a>
                    ))}
                  </div>
                )}
                {r.verifiedPurchase && (
                  <p className="mt-2 inline-flex items-center gap-1 rounded-full bg-[var(--zed-milk-white)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--zed-brand-primary)]">
                    <Star className="size-3 fill-current" /> Verified purchase
                  </p>
                )}
                <ReviewActions reviewId={r.id} initialHelpful={r.helpfulCount} signedIn={signedIn} />
              </article>
            ))}
          </div>

          <div>
            <h3 className="font-display text-lg font-bold text-[var(--zed-text-heading)]">Write a review</h3>
            <p className="mb-4 mt-1 text-sm text-[var(--zed-text-muted)]">Reviews appear after approval.</p>
            <ReviewForm productId={product.id} />
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-10 px-4 sm:mt-16 sm:px-0">
          <h2 className="font-display text-2xl font-bold text-[var(--zed-text-heading)]">You may also love</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-5 sm:mt-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

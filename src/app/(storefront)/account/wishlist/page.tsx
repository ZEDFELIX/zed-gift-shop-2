import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatKES, discountPercent } from "@/lib/utils";
import { Heart, ChevronRight } from "lucide-react";
import { WishlistRemoveButton } from "@/components/account/WishlistRemoveButton";
import { ClearWishlistButton, WishlistCartButton } from "@/components/account/WishlistActions";
import { zed, zedClass } from "@/components/ui/design-system";

export const metadata = { title: "Wishlist | ZED Gift Shop" };
export const dynamic = "force-dynamic";

export default async function WishlistPage() {
  const user = (await getCurrentUser())!;
  const wishlist = await prisma.wishlist.findUnique({
    where: { userId: user.id },
    include: {
      items: {
        orderBy: { createdAt: "desc" },
        include: {
          product: {
            select: {
              id: true, slug: true, name: true, price: true, compareAtPrice: true,
              status: true, quantity: true, reservedQuantity: true, trackInventory: true,
              images: { orderBy: { sortOrder: "asc" }, take: 1, select: { url: true, alt: true } },
            },
          },
        },
      },
    },
  });
  const items = (wishlist?.items ?? []).filter((item) => item.product.status === "ACTIVE");

  if (!items.length) {
    return (
      <section className="rounded-[24px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-10 sm:p-16 text-center shadow-sm">
        <div className="mx-auto flex size-24 flex-col items-center justify-center rounded-full bg-white p-4 text-[var(--zed-brand-primary)] shadow-sm mb-6">
          <Heart className="size-10" />
        </div>
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)] mb-2">Your wishlist is empty</h2>
        <p className="text-[var(--zed-text-muted)] leading-relaxed max-w-sm mx-auto mb-6">
          Tap the heart on any gift to save it here for later.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[var(--zed-brand-secondary)] px-6 py-3 text-sm font-bold text-[var(--zed-button-text)] shadow-sm hover:opacity-90 transition-colors"
        >
          Explore gifts <ChevronRight className="size-4" />
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--zed-brand-primary)]">Your personal collection</p>
          <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)]">Wishlist</h2>
          <p className="mt-1 text-sm text-[var(--zed-text-muted)]">
            {items.length} saved {items.length === 1 ? "gift" : "gifts"} — ready whenever you are.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ClearWishlistButton count={items.length} />
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-[var(--color-edge)] bg-white px-4 py-2 text-sm font-semibold text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] transition-colors"
          >
            Discover more gifts
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {items.map(({ product }) => {
          const image = product.images[0];
          const inStock = !product.trackInventory || product.quantity > product.reservedQuantity;
          const sale = discountPercent(product.price, product.compareAtPrice);
          return (
            <article
              key={product.id}
              className="zed-product-card group flex min-w-0 flex-col overflow-hidden rounded-[16px]"
            >
              <div className="relative z-0">
                <Link href={`/product/${product.slug}`} className="block w-full min-w-0 overflow-hidden" aria-label={`View ${product.name} details`}>
                  <div className="zed-product-media relative aspect-[6/5] w-full min-w-0 overflow-hidden bg-white sm:aspect-[1/1]">
                    {image?.url ? (
                      <Image
                        src={image.url}
                        alt={image.alt ?? product.name}
                        fill
                        sizes="(min-width:1024px) 25vw, 45vw"
                        quality={60}
                        loading="lazy"
                        className="object-contain object-center transition-transform duration-200 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center bg-[var(--zed-milk-white)] text-[var(--zed-brand-primary)] font-display text-lg">
                        ZED
                      </div>
                    )}
                    {sale != null && sale > 0 && product.compareAtPrice != null && product.compareAtPrice > product.price && (
                      <span className="absolute right-0 top-3 z-20 rounded-l-md bg-[var(--zed-brand-secondary)] px-2 py-2 text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] !text-white shadow-md [writing-mode:vertical-rl]" aria-label="On sale">
                        -{sale}%
                      </span>
                    )}
                    {!inStock && (
                      <span className="absolute left-3 top-3 z-20 rounded-full bg-[var(--zed-text-heading)] border border-white/40 px-2 py-1 text-[9px] font-bold text-white backdrop-blur-sm">
                        Out of stock
                      </span>
                    )}
                  </div>
                </Link>
              </div>

              <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
                <Link href={`/product/${product.slug}`} className="line-clamp-2 min-h-[2.8rem] text-[12px] sm:text-sm font-semibold leading-snug [overflow-wrap:anywhere] text-[var(--zed-text-heading)] hover:text-[var(--zed-brand-primary)] transition-colors">
                  {product.name}
                </Link>

                <div className="mt-2 flex min-h-[1.4rem] flex-wrap items-baseline justify-between gap-x-2">
                  <div>
                    <p className="text-[14px] font-bold text-[var(--zed-brand-primary)]">{formatKES(product.price)}</p>
                    {product.compareAtPrice != null && product.compareAtPrice > product.price && (
                      <p className="text-[11px] line-through text-[var(--zed-text-muted)] ml-1">{formatKES(product.compareAtPrice)}</p>
                    )}
                  </div>
                </div>

                <p className="mt-auto pt-3 text-[10px] sm:text-[11px] font-medium text-[var(--zed-brand-primary)] leading-4">
                  {inStock ? "In stock" : "Out of stock"}
                </p>

                <div className="mt-auto flex flex-col gap-2 pt-3">
                  <WishlistCartButton productId={product.id} inStock={inStock} />
                  <WishlistRemoveButton productId={product.id} />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { discountPercent, formatKES } from "@/lib/utils";
import { useState } from "react";
import { zed, zedClass } from "@/components/ui/design-system";

interface ProductCardProps {
  product: {
    id: string;
    slug: string;
    name: string;
    price: number;
    compareAtPrice: number | null;
    tags: string[];
    trackInventory: boolean;
    quantity: number;
    reservedQuantity: number;
    images: Array<{ url: string; alt: string | null; sortOrder: number }>;
  };
}

export function HomepageProductCard({ product }: ProductCardProps) {
  const image = product.images[0]?.url;
  const sale = discountPercent(product.price, product.compareAtPrice);
  const inStock = !product.trackInventory || product.quantity > product.reservedQuantity;
  const lowStock = product.trackInventory && inStock && product.quantity - product.reservedQuantity <= 5;
  const [wishlisted, setWishlisted] = useState(false);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setWishlisted(!wishlisted);
    window.dispatchEvent(new CustomEvent("zed:wishlist-toggle", { detail: { productId: product.id } }));
  };

  return (
    <article className="zed-product-card group flex h-full flex-col overflow-hidden rounded-[16px]">
      <div className="relative z-0">
        <Link
          href={`/product/${product.slug}`}
          className="block w-full min-w-0 overflow-hidden"
          aria-label={`View ${product.name} details`}
        >
          <div className="zed-product-media relative aspect-[6/5] w-full min-w-0 overflow-hidden bg-white sm:aspect-[1/1]">
            {showFlashSaleTag(product) && (
              <span className="absolute right-0 top-3 z-20 zed-sale-tag rounded-l-md bg-[var(--zed-brand-secondary)] px-2 py-2 text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] !text-white shadow-md [writing-mode:vertical-rl]" aria-label="Flash sale">
                Flash Sale
              </span>
            )}
            {sale != null && sale > 0 && product.compareAtPrice != null && product.compareAtPrice > product.price && !showFlashSaleTag(product) && (
              <span className="absolute right-0 top-3 z-20 rounded-l-md bg-[var(--zed-brand-primary)] px-2 py-2 text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] !text-white shadow-md [writing-mode:vertical-rl]" aria-label="On sale">
                -{sale}%
              </span>
            )}
            {image ? (
              <Image
                src={image}
                alt={product.images[0]?.alt ?? product.name}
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
            <button
              onClick={handleWishlist}
              className="absolute top-3 left-3 z-30 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[var(--zed-text-body)] hover:text-[var(--zed-brand-primary)] hover:bg-white shadow-sm transition-all"
              aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
              aria-pressed={wishlisted}
            >
              <Heart className={`size-5 transition-all duration-200 ${wishlisted ? "text-[var(--zed-brand-primary)] fill-[var(--zed-brand-primary)] scale-110" : ""}`} />
            </button>
          </div>
        </Link>
      </div>

      <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
        <h3 className="line-clamp-2 min-h-[2.6rem] text-[12px] sm:text-sm font-semibold leading-snug [overflow-wrap:anywhere]">
          <Link href={`/product/${product.slug}`} className="text-[var(--zed-text-heading)] hover:text-[var(--zed-brand-primary)] transition-colors">
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex min-h-[1.4rem] flex-wrap items-baseline justify-between gap-x-2">
          <div>
            <p className="text-[14px] font-bold text-[var(--zed-text-heading)]">{formatKES(product.price)}</p>
            {product.compareAtPrice != null && product.compareAtPrice > product.price && (
              <p className="text-[11px] line-through text-[var(--zed-text-muted)] ml-1">{formatKES(product.compareAtPrice)}</p>
            )}
            {sale != null && sale > 0 && product.compareAtPrice != null && product.compareAtPrice > product.price && (
              <span className="ml-2 inline-flex items-center rounded-full bg-[color-mix(in_srgb,var(--zed-brand-primary)_12%,white)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--zed-brand-primary)]">
                -{sale}%
              </span>
            )}
          </div>
        </div>

        <p className="mt-auto pt-3 text-[10px] sm:text-[11px] font-medium text-[var(--zed-brand-primary)] leading-4">
          {lowStock ? `Only ${product.quantity - product.reservedQuantity} left` : "In stock"}
        </p>
      </div>
    </article>
  );
}

function showFlashSaleTag(product: ProductCardProps["product"]) {
  return product.tags.some((tag) => tag.trim().toLowerCase() === "flash-sale");
}

export async function HomepageProductGrid({ products, heading, subheading }: { products: ProductCardProps["product"][]; heading: string; subheading?: string }) {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)] tracking-tight">{heading}</h2>
          {subheading && <p className="text-[13px] text-[var(--zed-text-muted)]">{subheading}</p>}
        </div>
        <Link href="/shop" className="text-xs font-semibold text-[var(--zed-brand-primary)] hover:text-[var(--zed-brand-secondary)] transition-colors underline-offset-4 hover:underline">
          View all &rarr;
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {products.map((product) => (
          <HomepageProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type MouseEvent } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Plus, ShoppingBag } from "lucide-react";
import type { ProductCardData } from "@/lib/data/products";
import { discountPercent, formatKES } from "@/lib/utils";
import { showToast } from "@/lib/toast";
import { SaveGiftButton } from "@/components/product/SaveGiftButton";

export function ProductCard({ product, priority = false, flashSaleTag = false }: { product: ProductCardData; priority?: boolean; textColor?: string; flashSaleTag?: boolean }) {
  const image = product.images[0]?.url;
  const sale = discountPercent(product.price, product.compareAtPrice);
  const inStock = !product.trackInventory || product.quantity > product.reservedQuantity;
  const isNew = product.tags.some((tag) => ["new", "new arrival"].includes(tag.toLowerCase()));
  const showFlashSaleTag = flashSaleTag || product.tags.some((tag) => tag.trim().toLowerCase() === "flash-sale");
  const lowStock = product.trackInventory && inStock && product.quantity - product.reservedQuantity <= 5;

  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [added, setAdded] = useState(false);

  let badge: { label: string; cls: string } | null = null;
  if (!inStock) {
    badge = { label: "Out of stock", cls: "bg-[#171717] text-white" };
  } else if (isNew) {
    badge = { label: "New", cls: "bg-[#C0266D] text-white" };
  } else if (sale != null && sale > 0 && product.compareAtPrice != null && product.compareAtPrice > product.price) {
    badge = { label: `-${sale}%`, cls: "bg-[#C0266D] text-white" };
  }

  async function quickAdd(event: MouseEvent<HTMLButtonElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (busy || !inStock) return;
    setBusy(true);
    try {
      const response = await fetch("/api/cart/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, quantity: 1 }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Could not add this gift to your cart.");
      }
      setAdded(true);
      window.dispatchEvent(new CustomEvent("zed:open-cart"));
      router.refresh();
      setTimeout(() => setAdded(false), 1500);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Could not add this gift to your cart.", "error");
    } finally {
      setBusy(false);
    }
  }

  const media = (
    <div className="relative aspect-square w-full min-w-0 overflow-hidden bg-white transition-transform duration-300 group-hover:scale-[1.02]">
      {showFlashSaleTag && (
        <span className="zed-sale-tag absolute right-2 top-2 z-10 rounded-l-md bg-[#C0266D] px-2 py-1.5 text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] !text-white shadow-sm [writing-mode:vertical-rl]" aria-label="Flash sale">
          Flash Sale
        </span>
      )}
      {badge && !showFlashSaleTag && (
        <span className={`absolute left-2 top-2 z-10 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow ${badge.cls}`}>
          {badge.label}
        </span>
      )}
      {image ? (
        <Image
          src={image}
          alt={product.images[0]?.alt ?? product.name}
          fill
          sizes="(min-width:1024px) 25vw, 45vw"
          quality={70}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
          className="object-contain object-center"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-[#F5F5F5] font-display text-lg text-[#C0266D]">
          ZED
        </div>
      )}
      <SaveGiftButton
        productId={product.id}
        productName={product.name}
        className={`absolute z-20 grid size-8 place-items-center rounded-full border border-black/10 bg-white/95 text-[#542447] shadow-sm transition hover:scale-105 hover:bg-white disabled:opacity-60 ${showFlashSaleTag ? "bottom-2 left-2" : "right-2 top-2"}`}
      />
    </div>
  );

  return (
    <article className="zed-product-card group flex h-full min-w-0 flex-col overflow-hidden rounded-[12px] border border-[#E6E6E6] bg-white shadow-sm transition-all hover:border-[#C0266D]/30 hover:shadow-md">
      <div className="relative z-0">
        <Link
          href={`/product/${product.slug}`}
          className="block w-full min-w-0 overflow-hidden"
          aria-label={`View ${product.name} details`}
          onClick={() => {
            try {
              const key = "zed-recently-viewed-v1";
              const previous = JSON.parse(window.localStorage.getItem(key) || "[]") as ProductCardData[];
              const next = [product, ...previous.filter((item) => item.id !== product.id)].slice(0, 8);
              window.localStorage.setItem(key, JSON.stringify(next));
            } catch {
              /* Keep product navigation working when storage is unavailable. */
            }
          }}
        >
          {media}
        </Link>

        <div className="absolute inset-0 z-20 flex items-end bg-black/20 p-3 pb-4 opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={quickAdd}
            disabled={busy || !inStock}
            className="flex w-full items-center justify-center gap-2 rounded-[8px] bg-[#C0266D] px-4 py-3 text-center text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#a01e5a] disabled:cursor-not-allowed disabled:opacity-70"
            aria-label={inStock ? `Add ${product.name} to cart` : `${product.name} is out of stock`}
          >
            {busy ? (
              <Loader2 className="size-4 animate-spin" />
            ) : added ? (
              <>
                <ShoppingBag className="size-4" />
                <span className="text-[10px]">Added</span>
              </>
            ) : (
              <>
                <Plus className="size-4" />
                <span className="text-[10px]">{inStock ? "Add to cart" : "Out of stock"}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="zed-product-info flex min-w-0 flex-1 flex-col p-3 text-left">
        <h3 className="line-clamp-2 min-h-[3rem] text-[13px] font-bold leading-snug [overflow-wrap:anywhere] text-[#171717]">
          <Link href={`/product/${product.slug}`} className="text-[#171717] transition-colors hover:text-[#C0266D]">
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-2">
          <p className="break-words text-[15px] font-black text-[#C0266D]">{formatKES(product.price)}</p>
          {product.compareAtPrice != null && product.compareAtPrice > product.price && (
            <p className="text-xs line-through text-[#888888]">{formatKES(product.compareAtPrice)}</p>
          )}
        </div>

        <p className="mt-auto pt-2 text-[10px] font-medium leading-4 text-[#4A1F42]">
          {!inStock ? "Out of stock" : lowStock ? `Only ${product.quantity - product.reservedQuantity} left` : "In stock"}
        </p>
      </div>
    </article>
  );
}

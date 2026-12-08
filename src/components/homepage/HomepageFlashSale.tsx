"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Clock, Flame } from "lucide-react";
import { discountPercent, formatKES } from "@/lib/utils";

interface FlashSaleSettings {
  title: string;
  subtitle: string;
  startsAt: string;
  endsAt: string;
  active: boolean;
  boxColor: string;
}

interface FlashSaleProduct {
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
}

interface HomepageFlashSaleProps {
  settings: FlashSaleSettings;
  products: FlashSaleProduct[];
}

export function HomepageFlashSale({ settings, products }: HomepageFlashSaleProps) {
  if (!settings.active) return null;

  const endsAt = settings.endsAt ? new Date(settings.endsAt).getTime() : 0;

  return (
    <section className="relative isolation isolate rounded-[16px] border border-[var(--color-edge)] bg-[color-mix(in_srgb,#C0266D_8%,white)] shadow-sm mb-10 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=600&q=80')] bg-cover bg-center opacity-30" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-[color-mix(in_srgb,#4A1F42_85%,white)] to-[color-mix(in_srgb,#C0266D_90%,white)]" />

      <div className="container-zed relative z-10 px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-2">
            <div className="flex size-8 items-center justify-center rounded-full bg-[#C0266D] text-white shadow-lg">
              <Flame className="size-4" />
            </div>
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171717] tracking-tight">{settings.title}</h2>
              <p className="text-[13px] text-[var(--zed-text-muted)]">{settings.subtitle}</p>
            </div>
          </div>
          {endsAt > Date.now() && (
            <FlashCountdown endsAt={endsAt} />
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {products.map((product) => (
            <FlashSaleProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlashCountdown({ endsAt }: { endsAt: number }) {
  const [timeLeft, setTimeLeft] = useState(endsAt - Date.now());

  useEffect(() => {
    const t = setInterval(() => {
      setTimeLeft(endsAt - Date.now());
    }, 1000);
    return () => clearInterval(t);
  }, [endsAt]);

  if (timeLeft <= 0) return <span className="text-sm font-bold text-[#C0266D]">Sale ended</span>;

  const diff = Math.max(0, Math.floor(timeLeft / 1000));
  const h = Math.floor(diff / 3600);
  const m = Math.floor((diff % 3600) / 60);
  const s = diff % 60;

  return (
    <div className="flex items-center gap-2 rounded-[10px] border border-[var(--color-edge)]/50 bg-white/70 px-3 py-2 backdrop-blur-sm">
      <Clock className="size-4 text-[#C0266D]" />
      <span className="text-sm font-mono font-bold text-[#171717]">
        {String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}:{String(s).padStart(2, "0")}
      </span>
    </div>
  );
}

function FlashSaleProductCard({ product }: { product: FlashSaleProduct }) {
  const image = product.images[0]?.url;
  const sale = discountPercent(product.price, product.compareAtPrice);
  const inStock = !product.trackInventory || product.quantity > product.reservedQuantity;

  return (
    <article className="group relative rounded-[10px] border border-[var(--color-edge)] bg-white overflow-hidden shadow-sm">
      <div className="relative aspect-[1/1] w-full overflow-hidden bg-[#FAFAF7]">
        <Link href={`/product/${product.slug}`} className="block h-full">
          <Image
            src={image ?? "https://images.unsplash.com/photo-1607082348922-079925b9448d?auto=format&fit=crop&w=400&q=80"}
            alt={product.name}
            fill
            className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
            sizes="(min-width:1024px) 25vw, 45vw"
          />
          <span className="absolute right-0 top-3 z-20 rounded-l-md bg-[#4A1F42] px-2 py-2 text-[9px] font-extrabold uppercase leading-none tracking-[0.12em] !text-white shadow-md [writing-mode:vertical-rl]">
            Flash Sale
          </span>
          {sale != null && sale > 0 && product.compareAtPrice != null && product.compareAtPrice > product.price && (
            <span className="absolute left-3 top-3 z-20 rounded-full bg-[color-mix(in_srgb,#C0266D_15%,white)] border border-white/40 px-2 py-1 text-[9px] font-bold text-[#C0266D] backdrop-blur-sm">
              -{sale}%
            </span>
          )}
          {!inStock && (
            <span className="absolute left-3 top-3 z-20 rounded-full bg-[#171717] border border-white/40 px-2 py-1 text-[9px] font-bold text-white backdrop-blur-sm">
              Out of stock
            </span>
          )}
        </Link>
        <button
          type="button"
          className="absolute top-3 right-3 z-30 w-9 h-9 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center text-[var(--zed-text-body)] hover:text-[#C0266D] hover:bg-white shadow-sm transition-all"
          aria-label="Add to wishlist"
        >
          <Flame className="size-4 fill-current" />
        </button>
      </div>

      <div className="p-4">
        <h3 className="line-clamp-2 min-h-[2.8rem] text-[12px] sm:text-sm font-semibold leading-snug [overflow-wrap:anywhere] mb-2">
          <Link href={`/product/${product.slug}`} className="text-[#171717] hover:text-[#C0266D] transition-colors">
            {product.name}
          </Link>
        </h3>
        <div className="flex items-baseline gap-2">
          <p className="text-[15px] font-bold text-[#C0266D]">{formatKES(product.price)}</p>
          {product.compareAtPrice != null && product.compareAtPrice > product.price && (
            <p className="text-[11px] line-through text-[var(--zed-text-muted)]">{formatKES(product.compareAtPrice)}</p>
          )}
        </div>
        <p className="mt-2 text-[10px] sm:text-[11px] font-medium text-[#C0266D] leading-4">
          {inStock ? "In stock" : "Out of stock"}
        </p>
      </div>
    </article>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { zed, zedClass } from "@/components/ui/design-system";

interface HomepageWelcomeProps {
  cartCount: number;
  cartSubtotal: number;
  whatsappNumber: string;
  storeName: string;
}

export async function HomepageWelcome({
  cartCount,
  cartSubtotal,
  whatsappNumber,
  storeName,
}: HomepageWelcomeProps) {
  return (
    <header className="relative isolation isolate rounded-[16px] border border-[var(--color-edge)] bg-white shadow-sm mb-8 overflow-hidden">
      <div className="container-zed relative z-10 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
        <div className="max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--zed-brand-primary)_8%,white)] px-4 py-1.5 text-xs font-bold text-[var(--zed-brand-primary)] uppercase tracking-wider mb-6">
            {storeName}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#171717] tracking-tight leading-tight mb-6">
            Find Something Worth Celebrating.
          </h1>
          <p className="text-lg sm:text-xl text-[#29232B] leading-relaxed mb-10 max-w-2xl mx-auto">
            Discover thoughtful gifts for birthdays, anniversaries, celebrations,
            and every special moment.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#4A1F42] px-6 py-3 text-sm font-bold text-white shadow-sm hover:opacity-90 transition-colors"
            >
              Shop Gifts
            </Link>
            <Link
              href="/collections"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--color-edge)] bg-white px-6 py-3 text-sm font-bold text-[#171717] shadow-sm hover:bg-[#FAFAF7] transition-colors"
            >
              Explore Collections
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}

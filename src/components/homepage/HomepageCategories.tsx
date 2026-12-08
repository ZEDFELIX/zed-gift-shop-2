"use client";

import Link from "next/link";
import Image from "next/image";
import { zed, zedClass } from "@/components/ui/design-system";

interface Category {
  id: string;
  slug: string;
  name: string;
  image: string | null;
}

interface HomepageCategoriesProps {
  categories: Category[];
  activeSlug?: string;
}

export async function HomepageCategoriesServer({ activeSlug }: { activeSlug?: string }) {
  // This is a server component wrapper that fetches categories
  // and passes them to the client component.
  // We can't fetch here directly because of server-only import chain,
  // so we accept categories as a prop from the page.
  return null;
}

export function HomepageCategories({ categories, activeSlug }: HomepageCategoriesProps) {
  const visible = categories.slice(0, 10);

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171717] tracking-tight">Shop by Category</h2>
        <Link href="/shop" className="text-xs font-semibold text-[#C0266D] hover:text-[#4A1F42] transition-colors underline-offset-4 hover:underline">
          View all &rarr;
        </Link>
      </div>
      <div className="relative">
        <div className="flex gap-3 overflow-x-auto scrollbar-none pb-2 snap-x snap-mandatory no-scrollbar">
          {visible.map((cat) => (
            <Link
              key={cat.id}
              href={`/product-category/${cat.slug}`}
              className={[
                "flex shrink-0 items-center justify-center gap-2 rounded-[10px] border px-4 py-2.5 text-sm font-semibold snap-center transition-all duration-200",
                cat.slug === activeSlug
                  ? "border-[#C0266D] bg-[#C0266D] text-white shadow-sm"
                  : "border-[var(--color-edge)] bg-white text-[#171717] hover:border-[#C0266D] hover:bg-[color-mix(in_srgb,#C0266D_6%,white)] hover:text-[#C0266D]",
              ].join(" ")}
            >
              {cat.image ? (
                <Image src={cat.image} alt={cat.name} width={24} height={24} className="size-5 object-cover rounded-[6px]" />
              ) : (
                <div className="size-5 rounded-[6px] bg-[#FAFAF7] flex items-center justify-center text-[#C0266D]">
                  {cat.name.charAt(0)}
                </div>
              )}
              <span>{cat.name}</span>
            </Link>
          ))}
        </div>
        <div className="absolute inset-0 flex items-center pointer-events-none">
          <div className="ml-3 h-full w-4 bg-gradient-to-r from-white to-transparent" />
          <div className="mr-3 h-full w-4 bg-gradient-to-l from-white to-transparent" />
        </div>
      </div>
      <p className="sr-only">Browse {visible.length} product categories</p>
    </section>
  );
}

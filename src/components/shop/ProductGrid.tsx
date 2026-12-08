import "server-only";

import { ProductCard } from "@/components/product/ProductCard";
import type { ProductCardData } from "@/lib/data/products";

export function ProductGrid({ products }: { products: ProductCardData[] }) {
  if (products.length === 0) return (
    <div className="rounded-[20px] border border-dashed border-[#E6E6E6] bg-white p-16 sm:p-24 text-center shadow-sm">
      <span className="text-[48px]">🔍</span>
      <h2 className="mt-4 font-display text-[20px] font-bold text-[#171717]">No gifts match your filters</h2>
      <p className="mt-2 text-sm text-[#888888]">Try adjusting your search or browse all gifts instead.</p>
    </div>
  );
  return (
    <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-3.5 lg:grid-cols-4 lg:gap-4">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} priority={index < 4} />
      ))}
    </div>
  );
}

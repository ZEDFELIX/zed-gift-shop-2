"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, SlidersHorizontal, X } from "lucide-react";

const FILTER_KEYS = [
  "q",
  "category",
  "occasion",
  "recipient",
  "collection",
  "min",
  "max",
  "personalized",
  "inStock",
  "flashSale",
  "deals",
  "bestSeller",
];

export function ShopToolbar({
  total,
  sort,
  sortLabels,
  activeFilters,
}: {
  total: number;
  sort: string;
  sortLabels: Record<string, string>;
  activeFilters: string[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  function changeSort(value: string) {
    const next = new URLSearchParams(params.toString());
    if (value && value !== "featured") next.set("sort", value);
    else next.delete("sort");
    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  function clearAll() {
    const next = new URLSearchParams(params.toString());
    for (const key of FILTER_KEYS) next.delete(key);
    next.delete("sort");
    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <div className="mb-4 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 text-xs font-semibold text-[#888888]">
            {total} {total === 1 ? "item" : "items"}
          </span>
          <div className="relative min-w-0">
            <select
              value={sort}
              onChange={(event) => changeSort(event.target.value)}
              className="appearance-none rounded-[8px] border border-[#E6E6E6] bg-white py-1.5 pl-2.5 pr-7 text-xs font-semibold text-[#171717] outline-none focus:border-[#C0266D]"
              aria-label="Sort products"
            >
              {Object.entries(sortLabels).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 size-3.5 -translate-y-1/2 text-[#888888]" />
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("zed:toggle-shop-filters"))}
          className="flex shrink-0 items-center gap-1.5 rounded-[8px] border border-[#E6E6E6] bg-white px-3 py-2 text-xs font-bold text-[#4A1F42] shadow-sm transition-colors hover:bg-[#F9F9F9]"
          aria-label="Open filters"
        >
          <SlidersHorizontal className="size-3.5" />
          Filters
        </button>
      </div>

      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[10px] font-bold uppercase tracking-wide text-[#888888]">Filtering by</span>
          {activeFilters.map((filter, index) => (
            <span key={`${filter}-${index}`} className="rounded-full border border-[#E6E6E6] bg-white px-2 py-1 text-[10px] font-medium text-[#4A1F42]">
              {filter}
            </span>
          ))}
          <button
            type="button"
            onClick={clearAll}
            className="inline-flex items-center gap-0.5 rounded-full border border-[#C0266D]/25 bg-[#C0266D]/5 px-2 py-1 text-[10px] font-bold text-[#C0266D] transition-colors hover:bg-[#C0266D]/10"
          >
            <X className="size-3" />
            Clear
          </button>
        </div>
      )}
    </div>
  );
}

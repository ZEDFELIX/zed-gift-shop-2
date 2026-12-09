"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, ShoppingCart, User } from "lucide-react";

export function ShopSearchHeader({ initialQuery = "" }: { initialQuery?: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [query, setQuery] = useState(initialQuery);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    setQuery(params.get("q") ?? "");
  }, [params]);

  useEffect(() => {
    let active = true;
    function load() {
      fetch("/api/cart", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { cart?: { count?: number } } | null) => {
          if (active) setCartCount(data?.cart?.count ?? 0);
        })
        .catch(() => {});
    }
    load();
    window.addEventListener("zed:cart-updated", load);
    return () => {
      active = false;
      window.removeEventListener("zed:cart-updated", load);
    };
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = new URLSearchParams(params.toString());
    const value = query.trim();
    if (value) next.set("q", value);
    else next.delete("q");
    next.delete("page");
    const qs = next.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E6E6E6] bg-white shadow-sm">
      <div className="container-zed px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-1" aria-label="ZED Gift Shop home">
            <span className="grid size-8 place-items-center rounded-[9px] bg-[#C0266D] text-sm font-black text-white">Z</span>
            <span className="hidden text-[12px] font-bold uppercase tracking-wider text-[#4A1F42] sm:inline">ZED</span>
          </Link>

          <form
            onSubmit={submit}
            role="search"
            className="flex min-w-0 flex-1 items-center gap-2 rounded-[12px] border border-[#E6E6E6] bg-[#F9F9F9] px-2.5 py-2 sm:px-3"
          >
            <Search className="size-4 shrink-0 text-[#C0266D]" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search for gifts, prices & brands"
              aria-label="Search gifts"
              className="w-full min-w-0 bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#888888]"
            />
            <button
              type="submit"
              className="shrink-0 rounded-[8px] bg-[#C0266D] px-2.5 py-1.5 text-[11px] font-bold text-white transition-colors hover:bg-[#a01e5a] sm:px-3 sm:py-2"
            >
              Search
            </button>
          </form>

          <Link
            href="/cart"
            className="relative grid size-10 shrink-0 place-items-center rounded-[10px] border border-[#E6E6E6] bg-white text-[#4A1F42] shadow-sm transition-colors hover:bg-[#F9F9F9]"
            aria-label={`Cart${cartCount > 0 ? ` (${cartCount} items)` : ""}`}
          >
            <ShoppingCart className="size-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -right-1.5 -top-1.5 grid min-w-4 place-items-center rounded-full bg-[#C0266D] px-1 text-[9px] font-bold leading-4 text-white">
                {cartCount > 99 ? "99+" : cartCount}
              </span>
            )}
          </Link>
          <Link
            href="/account"
            className="hidden size-10 shrink-0 place-items-center rounded-[10px] border border-[#E6E6E6] bg-white text-[#4A1F42] shadow-sm transition-colors hover:bg-[#F9F9F9] sm:grid"
            aria-label="Account"
          >
            <User className="size-[18px]" />
          </Link>
        </div>
      </div>
    </header>
  );
}

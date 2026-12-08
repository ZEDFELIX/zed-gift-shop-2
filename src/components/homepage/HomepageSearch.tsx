"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useRouter, usePathname } from "next/navigation";
import { zed, zedClass } from "@/components/ui/design-system";

export function HomepageSearch() {
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  }

  async function onInput(e: React.ChangeEvent<HTMLInputElement>) {
    const q = e.target.value.trim();
    setQuery(q);
    if (q.length < 2) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(`/api/search/suggest?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setSuggestions(Array.isArray(data.suggestions) ? data.suggestions : []);
    } catch {
      setSuggestions([]);
    }
  }

  function pickSuggestion(s: string) {
    setQuery(s);
    setSuggestions([]);
    router.push(`/shop?q=${encodeURIComponent(s)}`);
  }

  return (
    <section className="relative isolation isolate rounded-[24px] border border-[var(--color-edge)] bg-white shadow-sm mb-8 overflow-hidden">
      <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-[color-mix(in_srgb,var(--zed-brand-primary)_12%,white)] flex items-center justify-center text-[var(--zed-brand-primary)] shadow-sm">
        <Search className="size-5" />
      </div>

      <form onSubmit={onSubmit} className="container-zed px-4 sm:px-6 lg:px-8 py-10 sm:py-12 relative z-10">
        <div className="max-w-2xl mx-auto">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[var(--zed-text-muted)] mb-3">Search gifts</p>
          <div className="rounded-[16px] border border-[var(--color-edge)] bg-white shadow-sm focus-within:border-[var(--zed-brand-primary)] focus-within:ring-1 focus-within:ring-[var(--zed-brand-primary)] transition-all overflow-hidden">
            <div className="flex items-center gap-3 px-4 py-3">
              <Search className="size-5 shrink-0 text-[var(--zed-text-muted)]" />
              <input
                value={query}
                onChange={onInput}
                onFocus={() => setSuggestions(query.length >= 2 ? suggestions : [])}
                onBlur={() => setTimeout(() => setSuggestions([]), 150)}
                type="search"
                placeholder="What are you looking for?"
                aria-label="Product search"
                className="w-full min-w-0 bg-transparent text-sm text-[var(--zed-text-heading)] outline-none placeholder:text-[var(--zed-text-muted)]"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="shrink-0 p-1 text-[var(--zed-text-muted)] hover:text-[var(--zed-brand-primary)] transition-colors"
                  aria-label="Clear search"
                >
                  <Search className="size-4 opacity-0" /> {/* placeholder for alignment */}
                </button>
              )}
            </div>
            <button
              type="submit"
              className="absolute inset-y-0 right-1.5 flex items-center pr-3 text-sm font-semibold text-[var(--zed-brand-primary)] hover:text-[var(--zed-brand-secondary)] transition-colors"
              disabled={!query.trim()}
              aria-label="Search"
            >
              Search
            </button>
          </div>
          {suggestions.length > 0 && query.length >= 2 && (
            <div className="mt-2 rounded-[12px] border border-[var(--color-edge)] bg-white shadow-[0_10px_25px_-5px_rgba(42,31,45,.12)] z-20 w-full max-w-xs">
              {suggestions.slice(0, 6).map((s) => (
                <button
                  key={s}
                  onClick={() => pickSuggestion(s)}
                  className="w-full text-left px-4 py-2.5 text-sm text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] hover:text-[var(--zed-brand-primary)] transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </form>
    </section>
  );
}

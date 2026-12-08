"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  UsersRound,
  LogIn,
  Menu,
  MessageCircle,
  Phone,
  Search,
  SlidersHorizontal,
  Heart,
  Home,
  ClipboardList,
  Gift,
  ShieldCheck,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import {
  NAV_GROUPS,
  PLAIN_NAV,
  UTILITY_NAV,
  SITE,
  type NavGroup,
} from "@/lib/constants";
import { SearchPanel } from "@/components/search/SearchPanel";
import { DownloadAppButton } from "@/components/layout/DownloadAppButton";
import { SlideOutMenu } from "@/components/layout/SlideOutMenu";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { zed, zedClass } from "@/components/ui/design-system";

function openCart() {
  window.dispatchEvent(new CustomEvent("zed:open-cart"));
}

function Brand({ storeName }: { storeName: string }) {
  return (
    <Link href="/" className="navbar-logo-container flex min-w-0 items-center" aria-label={`${storeName} home`}>
      <Image
        src="/logo.png"
        alt={storeName}
        width={522}
        height={186}
        priority
        className="navbar-logo block object-contain object-center h-10 sm:h-12 lg:h-14 w-auto"
      />
    </Link>
  );
}

export function HeaderContent({
  cartCount,
  cartSubtotal,
  announcement,
  contactPhone,
  whatsappNumber,
  storeName,
  isAuthed,
  userRole,
}: {
  cartCount: number;
  cartSubtotal: number;
  announcement: string;
  contactPhone: string;
  whatsappNumber: string;
  storeName: string;
  isAuthed: boolean;
  userRole: "CUSTOMER" | "STAFF" | "ADMIN" | null;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [mobileOpen]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMobileOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const accountHref = isAuthed ? "/account" : "/login";

  function onHeaderSearch(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchQuery("");
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  }

  const telHref = `tel:${contactPhone.replace(/\s+/g, "")}`;
  const waHref = `https://wa.me/${whatsappNumber}`;

  return (
    <>
      {/* Product page mini-header */}
      {pathname.startsWith("/product/") && (
        <div className="sticky top-0 z-50 flex h-12 items-center justify-between border-b border-[var(--color-edge)] bg-white/95 px-4 shadow-sm backdrop-blur-md md:hidden">
          <Link href="/shop" aria-label="Back to shop" className="grid size-9 place-items-center rounded-full bg-[var(--zed-milk-white)] text-[var(--zed-text-heading)] hover:bg-[var(--color-edge)] transition-colors">
            <ChevronDown className="size-5 rotate-90" />
          </Link>
          <span className="text-sm font-semibold text-[var(--zed-text-heading)]">Details</span>
          <button type="button" onClick={openCart} aria-label={`Open cart, ${cartCount} items`} className="relative grid size-9 place-items-center rounded-full bg-[var(--zed-milk-white)] text-[var(--zed-text-heading)] hover:bg-[var(--color-edge)] transition-colors">
            <ShoppingBag className="size-[18px]" />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 grid min-w-4 place-items-center rounded-full bg-[var(--zed-brand-primary)] px-1 text-[9px] font-bold text-white">{cartCount}</span>
            )}
          </button>
        </div>
      )}

      {/* Announcement bar — brand-coloured, readable text */}
      {pathname.startsWith("/shop") && announcement && (
        <div className="relative z-30 block border-b border-[var(--color-edge)]/30 bg-[var(--zed-brand-announcement)] text-[var(--zed-button-text)]">
          <div className="container-zed flex min-h-8 items-center justify-between gap-2 px-3 sm:min-h-9 sm:px-4">
            <p className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap text-center text-[10px] font-semibold tracking-wide scrollbar-none touch-pan-x sm:text-xs md:overflow-hidden md:text-left md:text-ellipsis">
              {announcement}
            </p>
            <div className="flex shrink-0 items-center gap-2 border-l border-white/25 pl-2 text-[10px] font-semibold sm:gap-4 sm:pl-4 sm:text-[11px]">
              <a href={telHref} className="inline-flex items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-75" aria-label={`Call us on ${contactPhone}`}>
                <Phone className="size-3" aria-hidden="true" />
                <span className="hidden sm:inline">{contactPhone}</span>
                <span className="sm:hidden">Call</span>
              </a>
              <a href={waHref} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 whitespace-nowrap transition-opacity hover:opacity-75" aria-label={`WhatsApp ${whatsappNumber}`}>
                <MessageCircle className="size-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">WhatsApp</span>
                <span className="sm:hidden">Chat</span>
              </a>
            </div>
          </div>
          <p className="sr-only">{announcement ? `${announcement} · ` : ""}Call us on: {contactPhone} · WhatsApp: {whatsappNumber}</p>
        </div>
      )}

      {/* Main glass header */}
      <div className={`sticky top-0 z-[60] px-2 pt-1 sm:px-3 sm:pt-1.5 lg:px-5 ${pathname.startsWith("/product/") ? "hidden md:block" : ""}`}>
        <div className="zed-glass-nav rounded-[20px]">
          <div className="container-zed flex h-[58px] items-center gap-2 px-2.5 sm:h-[60px] sm:gap-2.5 sm:px-4 lg:h-[68px] lg:gap-6 lg:px-10">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileOpen(true)}
              className="grid size-10 shrink-0 place-items-center rounded-[10px] text-[var(--zed-brand-secondary)] hover:bg-[color-mix(in_srgb,var(--zed-brand-secondary)_8%,white)] lg:hidden transition-colors"
            >
              <Menu className="size-5" />
            </button>

            <Brand storeName={storeName} />

            <form
              role="search"
              onSubmit={onHeaderSearch}
              className="hidden min-w-0 flex-1 items-center gap-2 rounded-[14px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] px-3 transition-colors focus-within:border-[var(--zed-brand-primary)] focus-within:bg-white md:flex lg:max-w-xl"
            >
              <Search className="size-3.5 shrink-0 text-[var(--zed-text-muted)]" />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                type="search"
                placeholder="What are you looking for?"
                aria-label="Products search"
                className="w-full min-w-0 bg-transparent py-2 text-sm text-[var(--zed-text-heading)] outline-none placeholder:text-[var(--zed-text-muted)]"
              />
            </form>

            <div className="ml-auto flex items-center gap-1 lg:gap-2">
              {pathname.startsWith("/shop") && (
                <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("zed:toggle-shop-filters"))} className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--color-edge)] bg-white/85 px-2.5 text-[11px] font-semibold text-[var(--zed-text-body)] shadow-sm transition hover:bg-white sm:px-3 sm:text-xs" aria-label="Open shop filter">
                  <SlidersHorizontal className="size-4" /> <span>Filter</span>
                </button>
              )}
              <a
                href={`tel:${contactPhone.replace(/\s+/g, "")}`}
                className="hidden items-center gap-1.5 rounded-[10px] px-2 py-1.5 text-[12px] font-semibold text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] xl:flex transition-colors"
              >
                <Phone className="size-3.5 text-[var(--zed-brand-primary)]" />
                {contactPhone}
              </a>
              <Link
                href={accountHref}
                className="flex items-center gap-1.5 rounded-[10px] px-2 py-1.5 text-[12px] font-semibold text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] transition-colors"
              >
                {isAuthed ? <User className="size-3.5 text-[var(--zed-brand-primary)]" /> : <LogIn className="size-3.5 text-[var(--zed-brand-primary)]" />}
                <span className="hidden sm:inline">{isAuthed ? "My Account" : "My Account"}</span>
              </Link>
              <Link
                href="/wrap-a-gift"
                aria-label="Wrap a Gift"
                title="Wrap a Gift"
                className="inline-flex h-9 items-center gap-1.5 rounded-[10px] border border-[var(--color-edge)] bg-white/70 px-2 text-[11px] font-semibold text-[var(--zed-text-heading)] transition hover:bg-[var(--zed-milk-white)] sm:px-2.5 sm:text-xs"
              >
                <Gift className="size-4 text-[var(--zed-text-muted)]" />
                <span className="hidden sm:inline">Wrap a Gift</span>
              </Link>
              {userRole === "ADMIN" && (
                <Link
                  href="/admin"
                  className="hidden items-center gap-1.5 rounded-[10px] bg-[var(--zed-brand-secondary)] px-3 py-2 text-[12px] font-bold text-[var(--zed-button-text)] transition-colors hover:opacity-90 sm:flex"
                >
                  <ShieldCheck className="size-3.5" />
                  <span>Admin</span>
                </Link>
              )}
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="grid size-10 place-items-center rounded-[10px] text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] md:hidden transition-colors"
              >
                <Search className="size-[20px] shrink-0 text-[var(--zed-text-muted)]" />
              </button>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Cart, ${cartCount} items`}
                className="flex items-center gap-1 rounded-[12px] bg-[var(--zed-brand-secondary)] px-2.5 py-2 text-[var(--zed-button-text)] transition-colors hover:opacity-90 sm:gap-2 sm:px-3 sm:py-2.5"
              >
                <ShoppingBag className="size-4" />
                <span className="hidden text-[12px] font-semibold sm:inline">
                  {cartSubtotal > 0 ? `KSh ${cartSubtotal.toLocaleString("en-KE")}` : `KSh 0`}
                </span>
                <span className="grid min-w-4 place-items-center rounded-full bg-white/20 px-1 text-[10px] font-bold text-[var(--zed-button-text)]">
                  {cartCount}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Utility navigation bar */}
      <div className={`relative z-30 border-b border-[var(--color-edge)]/30 bg-white ${pathname.startsWith("/product/") ? "hidden md:block" : ""}`}>
        <div className="container-zed flex items-center justify-end overflow-x-auto py-1 sm:py-1.5">
          <nav className="flex items-center gap-3.5 sm:gap-5" aria-label="Utility">
            {UTILITY_NAV.filter((item) => item.href !== "/wrap-a-gift").map((item) => (
              <Link key={item.href} href={item.href} className="whitespace-nowrap text-[12px] font-semibold text-[var(--zed-text-body)] transition-colors hover:text-[var(--zed-brand-primary)] sm:text-[13px]">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile slide-out menu */}
      {mobileOpen && (
        <SlideOutMenu
          isOpen={mobileOpen}
          onClose={() => setMobileOpen(false)}
          storeName={storeName}
          contactPhone={contactPhone}
          whatsappNumber={whatsappNumber}
          isAuthed={isAuthed}
          userRole={userRole}
        />
      )}

      <SearchPanel open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Mobile bottom navigation */}
      <MobileBottomNav />
    </>
  );
}

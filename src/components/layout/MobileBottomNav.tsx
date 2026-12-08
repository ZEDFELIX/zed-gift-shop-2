"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingBag, Heart, User, Store } from "lucide-react";

export function MobileBottomNav() {
  const pathname = usePathname();

  const items = [
    { href: "/shop", label: "Shop", icon: Store, current: pathname === "/" || pathname === "/shop" },
    { href: "/account/orders", label: "Orders", icon: ShoppingBag, current: pathname.startsWith("/account/orders") },
    { href: "/account/wishlist", label: "Wishlist", icon: Heart, current: pathname.startsWith("/account/wishlist") },
    { href: "/account", label: "Account", icon: User, current: pathname === "/account" || (pathname.startsWith("/account") && !pathname.startsWith("/account/orders") && !pathname.startsWith("/account/wishlist")) },
    { href: "/", label: "Home", icon: Home, current: pathname === "/" && !pathname.startsWith("/shop") },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="zed-mobile-bottom-nav fixed inset-x-3 bottom-3 z-[80] grid grid-cols-5 rounded-[20px] border border-white/80 bg-white/90 p-1 shadow-[0_-4px_20px_-8px_rgba(0,0,0,.06)] backdrop-blur-[16px] -webkit-backdrop-blur-[16px] lg:hidden"
    >
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          onClick={() => {
            window.dispatchEvent(new CustomEvent("zed:close-menu"));
          }}
          className={[
            "flex flex-col items-center justify-center gap-0.5 rounded-[14px] px-1 py-1.5 text-[10px] font-semibold transition-all duration-200",
            item.current ? "is-active" : "hover:bg-[color-mix(in_srgb,#C0266D_6%,white)]",
          ].join(" ")}
          aria-current={item.current ? "page" : undefined}
        >
          <item.icon className="size-5" aria-hidden="true" />
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}

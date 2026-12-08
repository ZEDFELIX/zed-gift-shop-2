import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";
import { formatKES } from "@/lib/utils";
import {
  Package, Heart, MapPin, Ticket, Bell, Settings2, BookOpen, LogOut, User, Mail, Phone, Headphones, Info
} from "lucide-react";
import { zed, zedClass } from "@/components/ui/design-system";

export const metadata = { title: "My Account | ZED Gift Shop" };

const quickLinks = [
  { label: "My Orders", detail: "View and track your orders", icon: Package, href: "/account/orders" },
  { label: "Wishlist", detail: "Your saved favourite gifts", icon: Heart, href: "/account/wishlist" },
  { label: "Saved Addresses", detail: "Manage delivery addresses", icon: MapPin, href: "/account/addresses" },
  { label: "Coupons", detail: "Your discount codes and vouchers", icon: Ticket, href: "/account" },
  { label: "Notifications", detail: "Order and payment updates", icon: Bell, href: "/account" },
  { label: "Account Settings", detail: "Update your profile and password", icon: Settings2, href: "/account/settings" },
  { label: "Gift Wrapping", detail: "Choose gift wrapping designs", icon: Info, href: "/wrap-a-gift" },
  { label: "Help & Support", detail: "Contact us for order inquiries", icon: Headphones, href: "/contact" },
  { label: "About Zed Gift Shop", detail: "Our story and services", icon: BookOpen, href: "/about" },
  { label: "Logout", detail: "Sign out of your account", icon: LogOut, href: "/api/auth/logout" },
];

export default async function AccountOverviewPage() {
  const user = await getCurrentUser().catch(() => null);

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Profile header */}
      <section className="relative isolation isolate rounded-[16px] border border-[var(--color-edge)] bg-white shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=800&q=80')] bg-cover bg-center opacity-20" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_srgb,var(--zed-brand-secondary)_70%,white)] to-[color-mix(in_srgb,var(--zed-brand-secondary)_95%,white)]" />
        <div className="container-zed relative z-10 px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-20">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                {user?.avatarUrl ? (
                  <Image src={user.avatarUrl} alt={user.name} width={64} height={64} className="size-16 rounded-full object-cover border-2 border-white shadow-lg" />
                ) : (
                  <div className="size-16 rounded-full bg-[var(--zed-brand-secondary)] flex items-center justify-center text-[var(--zed-button-text)] font-bold text-2xl shadow-lg">
                    {user?.name?.charAt(0) ?? "Z"}
                  </div>
                )}
                <div>
                  <p className="font-display text-xl font-bold text-[var(--zed-button-text)] tracking-tight">{user?.name ?? "Guest"}</p>
                  <p className="text-sm text-[color-mix(in_srgb,var(--zed-button-text)_90%,white)]">{user?.email ?? ""}</p>
                </div>
              </div>
              <p className="text-[color-mix(in_srgb,var(--zed-button-text)_85%,white)] leading-relaxed">
                Manage your orders, wishlist, addresses and account settings in one place.
              </p>
            </div>

            <div className="flex gap-3 sm:flex-col sm:items-end">
              <Link
                href="/account/settings"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--color-edge)] bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] shadow-sm hover:bg-[#FAFAF7] transition-colors"
              >
                <Settings2 className="size-4" /> Settings
              </Link>
              <a
                href="/api/auth/logout"
                className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--color-edge)] bg-white px-5 py-2.5 text-sm font-semibold text-[#171717] shadow-sm hover:bg-[#FAFAF7] transition-colors"
              >
                <LogOut className="size-4" /> Logout
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick access grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171717] tracking-tight">Quick access</h2>
          <p className="text-sm text-[var(--zed-text-muted)]">Everything you need, one tap away</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {quickLinks.map((link) => {
            const Icon = link.icon;
            const isDestructive = link.label === "Logout";
            const base = "flex flex-col items-center justify-center gap-2 rounded-[10px] border p-4 text-center transition-all duration-200";
            const variant = isDestructive
              ? "border-[var(--color-edge)] bg-white text-[#29232B] hover:border-[#C0266D] hover:text-[#C0266D]"
              : "border-[var(--color-edge)] bg-white text-[#29232B] hover:border-[#C0266D] hover:text-[#C0266D] hover:shadow-sm";
            return (
              <a
                key={link.href}
                href={link.href}
                className={`${base} ${variant}`}
              >
                <div className="grid size-10 place-items-center rounded-full bg-[#FAFAF7] border border-[var(--color-edge)] text-[#C0266D]">
                  <Icon className="size-5" />
                </div>
                <span className="text-[12px] font-semibold text-[#171717] leading-tight">{link.label}</span>
                <span className="text-[10px] text-[var(--zed-text-muted)] leading-none">{link.detail}</span>
              </a>
            );
          })}
        </div>
      </section>

      {/* Account summary cards */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <AccountStatCard icon={Package} label="Total orders" value="0" subtitle="Track all your purchases" />
        <AccountStatCard icon={Heart} label="Saved gifts" value="0" subtitle="Items in your wishlist" />
        <AccountStatCard icon={MapPin} label="Delivery addresses" value="0" subtitle="Manage your locations" />
      </section>
    </div>
  );
}

function AccountStatCard({ icon: Icon, label, value, subtitle }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string | number; subtitle: string }) {
  return (
    <div className="rounded-[10px] border border-[var(--color-edge)] bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="grid size-9 place-items-center rounded-full bg-[#FAFAF7] text-[#C0266D]">
          <Icon className="size-4" />
        </div>
        <div className="flex flex-col">
          <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--zed-text-muted)]">{label}</p>
          <p className="text-[18px] font-bold text-[#171717]">{value}</p>
        </div>
      </div>
      <p className="mt-3 text-[11px] text-[var(--zed-text-muted)] leading-none">{subtitle}</p>
    </div>
  );
}

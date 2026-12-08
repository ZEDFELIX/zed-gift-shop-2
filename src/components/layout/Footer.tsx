import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/constants";
import { getSettings, DEFAULTS } from "@/lib/data/settings";

const FOOTER_LINKS: { href: string; label: string }[] = [
  { href: "/about", label: "About us" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQs" },
  { href: "/track", label: "Track order" },
  { href: "/wrap-a-gift", label: "Wrap a Gift" },
  { href: "/contact", label: "Contact us" },
  { href: "/policies/delivery", label: "Delivery & Returns" },
  { href: "/policies/refunds", label: "Returns & Refunds" },
  { href: "/policies/cancellation", label: "Cancellations" },
  { href: "/policies/payment", label: "Payment" },
  { href: "/policies/privacy", label: "Privacy" },
  { href: "/policies/cookies", label: "Cookies" },
  { href: "/policies/terms", label: "Terms of Service" },
];

export async function Footer() {
  const settings = await getSettings();
  const storeName = String(settings.storeName ?? SITE.name);
  const phone = String(settings.contactPhone ?? SITE.phoneDisplay);
  const email = String(settings.contactEmail ?? SITE.email);
  const address = String(settings.address ?? SITE.address);
  const hours = String(settings.hours ?? SITE.hours);
  const mapsHref = String(settings.mapsHref ?? SITE.mapsHref);
  const description = String(settings.footerDescription ?? "");
  const copyrightText = String(settings.copyrightText ?? DEFAULTS.copyrightText)
    .replaceAll("{year}", String(new Date().getFullYear()))
    .replaceAll("{storeName}", storeName)
    .replace(/&copy;/g, "©");

  return (
    <footer className="mt-12 border-t border-[var(--color-edge)] bg-white">
      <div className="container-zed grid gap-10 py-10 sm:py-14 lg:py-16 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand + description */}
        <div className="lg:col-span-2">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2" aria-label={`${storeName} home`}>
                <span className="font-display font-bold text-[18px] text-[#171717] tracking-tight">
                  {storeName}
                </span>
              </Link>
            </div>
            {description && (
              <p className="text-sm text-[var(--zed-text-muted)] leading-relaxed max-w-md lg:max-w-lg">
                {description}
              </p>
            )}
          </div>
          <div className="mt-8 flex gap-6 sm:mt-6">
            <a
              href="https://www.instagram.com/zedgiftshop/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Zed Gift Shop on Instagram"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--color-edge)] bg-white px-4 py-2 text-sm text-[#171717] transition-colors hover:border-[#C0266D] hover:text-[#C0266D]"
            >
              <Instagram className="size-4" /> Instagram
            </a>
            <a
              href="https://www.tiktok.com/@zedgiftshopke"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Zed Gift Shop on TikTok"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[var(--color-edge)] bg-white px-4 py-2 text-sm text-[#171717] transition-colors hover:border-[#C0266D] hover:text-[#C0266D]"
            >
              <span className="font-bold text-base">T</span> TikTok
            </a>
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Zed Gift Shop"
              className="inline-flex items-center justify-center gap-2 rounded-[10px] border border-[#C0266D] bg-[#C0266D] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-colors"
            >
              <Phone className="size-4" /> WhatsApp Order
            </a>
          </div>
        </div>

        {/* Contact info */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C0266D] mb-4">Get In Touch</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-[#C0266D]" />
              <div>
                <a href={`tel:${phone.replace(/\s+/g, "")}`} className="text-sm text-[#171717] hover:text-[#C0266D] transition-colors">
                  {phone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-[#C0266D]" />
              <div>
                <a href={`mailto:${email}`} className="break-all text-sm text-[#171717] hover:text-[#C0266D] transition-colors">
                  {email}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#C0266D]" />
              <div>
                <a href={mapsHref} target="_blank" rel="noreferrer noopener" className="text-sm text-[#171717] hover:text-[#C0266D] transition-colors">
                  {address}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-0.5 size-4 shrink-0 text-[#C0266D]" />
              <div>
                <span className="text-sm text-[#171717]">{hours}</span>
              </div>
            </li>
          </ul>
        </div>

        {/* Quick links */}
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#C0266D] mb-4">Quick Links</p>
          <ul className="space-y-3">
            {FOOTER_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm text-[#171717] hover:text-[#C0266D] transition-colors"
              >
                {l.label}
              </Link>
            ))}
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[var(--color-edge)]/30">
        <div className="container-zed flex flex-col items-center justify-between gap-4 py-6 sm:flex-row sm:px-6 lg:px-8">
          <p className="text-[11px] text-[var(--zed-text-muted)]">
            {copyrightText}
          </p>
          <p className="text-[11px] text-[var(--zed-text-muted)]">Prices in {SITE.currencyPrefix}</p>
        </div>
      </div>
    </footer>
  );
}

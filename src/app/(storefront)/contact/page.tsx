import Link from "next/link";
import { Mail, MessageCircle, Phone, Clock, MapPin } from "lucide-react";
import { SITE } from "@/lib/constants";
import { getSettings } from "@/lib/data/settings";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact Us | ZED Gift Shop",
  description: "Questions about an order, a custom gift, or bulk corporate orders? Get in touch with ZED Gift Shop by phone, WhatsApp or email.",
};

export default async function ContactPage() {
  const settings = await getSettings();
  const hours = String(settings.hours ?? SITE.hours);
  const contactEmail = String(settings.contactEmail ?? SITE.email);
  const contactPhone = String(settings.contactPhone ?? SITE.phone);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative isolation isolate rounded-[24px] border border-[var(--color-edge)] bg-white shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_srgb,var(--zed-brand-secondary)_60%,white)] to-[color-mix(in_srgb,var(--zed-brand-secondary)_95%,white)]" />
        <div className="container-zed relative z-10 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">We&rsquo;re here to help</p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-[var(--zed-button-text)] tracking-tight leading-tight mb-6">
              Contact ZED Gift Shop
            </h1>
            <p className="text-lg text-[color-mix(in_srgb,var(--zed-button-text)_90%,white)] leading-relaxed">
              Need help with an order, a custom or personalized gift, or a bulk corporate order? Send us a message — we usually reply within one working day.
            </p>
          </div>
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
        <ContactForm />

        <aside className="space-y-5">
          <div className="rounded-[18px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
            <p className="flex items-center gap-2 font-display text-base font-bold text-[var(--zed-text-heading)] mb-4">
              <Phone className="size-5 text-[var(--zed-brand-primary)]" /> Fastest response
            </p>
            <div className="space-y-3">
              <p className="flex items-center gap-3 text-sm text-[var(--zed-text-body)]">
                <Phone className="size-4 shrink-0 text-[var(--zed-brand-primary)]" />
                <a href={SITE.phoneHref} className="hover:text-[var(--zed-brand-primary)] transition-colors">{contactPhone}</a>
              </p>
              <p className="flex items-center gap-3 text-sm text-[var(--zed-text-body)]">
                <MessageCircle className="size-4 shrink-0 text-[var(--zed-brand-primary)]" />
                <a href={SITE.whatsappHref} target="_blank" rel="noreferrer noopener" className="hover:text-[var(--zed-brand-primary)] transition-colors">WhatsApp {contactPhone}</a>
              </p>
              <p className="flex items-center gap-3 text-sm text-[var(--zed-text-body)]">
                <Mail className="size-4 shrink-0 text-[var(--zed-brand-primary)]" />
                <a href={`mailto:${contactEmail}`} className="hover:text-[var(--zed-brand-primary)] transition-colors">{contactEmail}</a>
              </p>
            </div>
          </div>

          <div className="rounded-[18px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-6 shadow-sm">
            <p className="flex items-center gap-2 font-display text-base font-bold text-[var(--zed-text-heading)] mb-3">
              <Clock className="size-5 text-[var(--zed-brand-primary)]" /> Opening hours
            </p>
            <p className="text-sm font-semibold text-[var(--zed-text-body)]">{hours}</p>
          </div>

          <div className="rounded-[18px] border border-[var(--color-edge)] bg-white p-6 shadow-sm">
            <p className="flex items-center gap-2 font-display text-base font-bold text-[var(--zed-text-heading)] mb-3">
              <MapPin className="size-5 text-[var(--zed-brand-primary)]" /> Visit us
            </p>
            <p className="text-sm text-[var(--zed-text-body)] leading-relaxed">
              {SITE.address}
            </p>
          </div>

          <div className="rounded-[18px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-6 shadow-sm">
            <p className="flex items-center gap-2 font-display text-base font-bold text-[var(--zed-text-heading)] mb-3">
              <MessageCircle className="size-5 text-[var(--zed-brand-primary)]" /> Business enquiries
            </p>
            <p className="text-sm text-[var(--zed-text-body)] leading-relaxed">
              Corporate gifting, bulk orders and partnership enquiries: email us and a team member will follow up.
            </p>
            <Link href="/gifts/corporate" className="mt-4 inline-flex items-center gap-2 rounded-[10px] border border-[var(--zed-brand-primary)] bg-[var(--zed-brand-primary)] px-4 py-2 text-xs font-bold text-[var(--zed-button-text)] hover:opacity-90 transition-colors">
              Corporate gifting
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}

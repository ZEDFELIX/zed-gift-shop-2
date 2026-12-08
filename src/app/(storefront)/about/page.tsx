import { Gift, Package, Heart, Users, Truck } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us | ZED Gift Shop",
  description: "ZED Gift Shop is a Nairobi-based gifting studio making personalized, thoughtfully chosen gifts delivered across Kenya.",
};

const values = [
  { icon: Heart, title: "Personal, always", body: "Names, engraved messages and custom packaging on request." },
  { icon: Package, title: "Quality you can feel", body: "Premium materials, checked by hand before anything ships." },
  { icon: Truck, title: "On time, every time", body: "Same-day across Nairobi, tracked delivery countrywide." },
  { icon: Users, title: "Rooted in Kenya", body: "Local makers, locally stocked, delivered locally." },
];

const OCCASIONS = ["Birthdays", "Weddings", "Ruracio", "Baby showers", "Graduations", "Eid", "Christmas", "Corporate events"];

export default function AboutPage() {
  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="relative isolation isolate rounded-[24px] border border-[var(--color-edge)] bg-white shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_srgb,var(--zed-brand-secondary)_60%,white)] to-[color-mix(in_srgb,var(--zed-brand-secondary)_95%,white)]" />
        <div className="container-zed relative z-10 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Our story</p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-[var(--zed-button-text)] tracking-tight leading-tight mb-6">
              Gifts that say more.
            </h1>
            <p className="text-lg text-[color-mix(in_srgb,var(--zed-button-text)_90%,white)] leading-relaxed">
              The best gifts in Kenya were hard to find, and the personal ones took weeks. So we built a faster,
              more heartfelt way to give.
            </p>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)] tracking-tight">Who we are</h2>
            <p className="mt-2 text-sm text-[var(--zed-text-muted)]">A Nairobi-based gifting studio built for every occasion.</p>
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Hand-picked quality",
              body: "Every order is picked by hand, wrapped with care and personalized to your message — engraved keepsakes, custom mugs, hampers and corporate gift boxes.",
            },
            {
              title: "Fast, reliable delivery",
              body: "Same-day delivery in Nairobi and fast, tracked delivery countrywide. One gift or a hundred, when the date matters, it lands on time.",
            },
            {
              title: "Made for Kenya",
              body: "Local makers, locally stocked, delivered locally. We understand Kenya&rsquo;s gifting occasions inside and out.",
            },
          ].map((v) => (
            <div key={v.title} className="rounded-[16px] border border-[var(--color-edge)] bg-white p-5 shadow-sm">
              <p className="font-display font-bold text-[var(--zed-text-heading)]">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--zed-text-body)]">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)] tracking-tight">Made for Kenya&rsquo;s occasions</h2>
        </div>
        <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {OCCASIONS.map((o) => (
            <li key={o} className="rounded-[12px] border border-[var(--color-edge)] bg-white px-3 py-2 text-xs font-medium text-[var(--zed-text-body)] text-center hover:bg-[var(--zed-milk-white)] hover:text-[var(--zed-brand-primary)] transition-colors">
              {o}
            </li>
          ))}
        </ul>
      </section>

      {/* Why ZED */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)] tracking-tight">Why shop with ZED</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="rounded-[16px] border border-[var(--color-edge)] bg-white p-5 shadow-sm">
              <span className="grid size-10 place-items-center rounded-full bg-[var(--zed-milk-white)] text-[var(--zed-brand-primary)] mb-3">
                <v.icon className="size-5" />
              </span>
              <p className="font-display font-bold text-[var(--zed-text-heading)]">{v.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--zed-text-body)]">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Next steps */}
      <section className="mt-8">
        <ul className="grid gap-3 sm:grid-cols-3">
          <li>
            <Link href="/shop" className="flex items-center gap-3 rounded-[14px] border border-[var(--color-edge)] bg-white p-5 hover:border-[var(--zed-brand-primary)] transition-colors">
              <Package className="size-5 text-[var(--zed-brand-primary)]" />
              <div>
                <p className="font-bold text-[var(--zed-text-heading)]">Shop the collection</p>
                <p className="text-[12px] text-[var(--zed-text-muted)]">Ready-to-gift treasures for every occasion.</p>
              </div>
            </Link>
          </li>
          <li>
            <Link href="/wholesale" className="flex items-center gap-3 rounded-[14px] border border-[var(--color-edge)] bg-white p-5 hover:border-[var(--zed-brand-primary)] transition-colors">
              <Users className="size-5 text-[var(--zed-brand-primary)]" />
              <div>
                <p className="font-bold text-[var(--zed-text-heading)]">Wholesale &amp; bulk</p>
                <p className="text-[12px] text-[var(--zed-text-muted)]">10+ pieces per product qualifies for a discount.</p>
              </div>
            </Link>
          </li>
          <li>
            <Link href="/cards" className="flex items-center gap-3 rounded-[14px] border border-[var(--color-edge)] bg-white p-5 hover:border-[var(--zed-brand-primary)] transition-colors">
              <Gift className="size-5 text-[var(--zed-brand-primary)]" />
              <div>
                <p className="font-bold text-[var(--zed-text-heading)]">Greeting cards</p>
                <p className="text-[12px] text-[var(--zed-text-muted)]">Keepsakes written with your own words.</p>
              </div>
            </Link>
          </li>
        </ul>
      </section>

      {/* Contact strip */}
      <section className="mt-8 rounded-[20px] border border-[var(--color-edge)] bg-[var(--zed-brand-secondary)] p-8 text-[var(--zed-button-text)] text-center sm:text-left sm:flex sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--zed-button-text)_80%,white)] mb-1">Need a custom gift?</p>
          <p className="text-lg font-bold">We love a challenge.</p>
        </div>
        <Link
          href="/contact"
          className="mt-4 sm:mt-0 inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white px-5 py-2.5 text-sm font-bold text-[var(--zed-brand-secondary)] shadow-sm hover:bg-[var(--zed-milk-white)] transition-colors"
        >
          Contact us
        </Link>
      </section>
    </div>
  );
}

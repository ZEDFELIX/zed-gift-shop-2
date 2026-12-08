import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { SITE } from "@/lib/constants";
import { jsonLdFaq } from "@/lib/seo";

export const metadata = {
  title: "FAQs | ZED Gift Shop",
  description: "Answers about ordering, payment, personalization, delivery and returns from ZED Gift Shop.",
};

const faqs = [
  {
    q: "How do I pay?",
    a: "We accept M-PESA via STK Push. When you place your order we send a payment request straight to your M-PESA number - approve it with your PIN and your order is confirmed instantly.",
  },
  {
    q: "When will my order arrive?",
    a: "Same-day delivery may be available in Nairobi for orders placed before 5:00pm. Please confirm availability for your item and location with our team. Countrywide delivery usually takes 1-7 working days depending on the destination.",
  },
  {
    q: "How is delivery charged?",
    a: "Delivery charges depend on your county and town and are confirmed by our team - call or WhatsApp us and we'll quote you before we dispatch. Same-day Nairobi delivery is available and the exact charge is confirmed with you before dispatch.",
  },
  {
    q: "Can I send a gift to someone else?",
    a: "Yes. Enter the recipient's name, phone and address at checkout. We'll deliver straight to them, wrap it beautifully, and never include the price on the delivery slip.",
  },
  {
    q: "What can I personalize?",
    a: "Many of our gifts can be engraved, printed or customized - mugs, t-shirts, frames, keyholders, hampers and more. Look for 'Personalize' on product pages and add names, dates or short messages.",
  },
  {
    q: "Can I include a gift message?",
    a: "Where gift notes are available, you can add your message during checkout. If you need a note or special wrapping for a particular gift, contact us before ordering and we will confirm what is available.",
  },
  {
    q: "What if my gift arrives damaged or wrong?",
    a: "Contact us within 48 hours with your order number and photos. We'll arrange a replacement or full refund at no cost to you.",
  },
  {
    q: "Can I return a personalized gift?",
    a: "Because personalized and engraved items are made exactly to your specifications, they aren't returnable unless they arrive faulty or wrong.",
  },
  {
    q: "Do you do corporate and bulk gifts?",
    a: "Yes. We handle corporate gifting, team gifts and bulk orders - visit the Corporate gifts page or email us and we'll follow up.",
  },
];

export default function FaqPage() {
  return (
    <div className="space-y-10">
      <section className="relative isolation isolate rounded-[24px] border border-[var(--color-edge)] bg-white shadow-sm overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center opacity-25" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-b from-[color-mix(in_srgb,var(--zed-brand-secondary)_60%,white)] to-[color-mix(in_srgb,var(--zed-brand-secondary)_95%,white)]" />
        <div className="container-zed relative z-10 px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-24">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Good to know</p>
            <h1 className="font-display text-3xl sm:text-5xl font-black text-[var(--zed-button-text)] tracking-tight leading-tight mb-6">Frequently asked questions</h1>
            <p className="text-lg text-[color-mix(in_srgb,var(--zed-button-text)_90%,white)] leading-relaxed">
              Everything about ordering, payment, personalization and delivery. Can&rsquo;t find your answer? Contact us or WhatsApp us directly.
            </p>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq(faqs)) }} />

      <section>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group open:border-[var(--zed-brand-primary)] open:bg-[color-mix(in_srgb,var(--zed-brand-primary)_4%,white)] rounded-[14px] border border-[var(--color-edge)] bg-white transition-all"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 font-display font-semibold text-[var(--zed-text-heading)] marker:hidden hover:bg-[var(--zed-milk-white)] transition-colors">
                {f.q}
                <ChevronDown className={`size-5 shrink-0 text-[var(--zed-brand-primary)] transition-transform duration-200 ${typeof document !== "undefined" && document.documentElement ? "" : ""}`} />
              </summary>
              <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--zed-text-body)]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-[20px] border border-[var(--color-edge)] bg-[var(--zed-brand-secondary)] p-8 text-[var(--zed-button-text)] text-center sm:text-left">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[color-mix(in_srgb,var(--zed-button-text)_80%,white)] mb-1">Still have questions?</p>
            <p className="text-lg font-bold">We&rsquo;re happy to help.</p>
          </div>
          <div className="flex gap-3">
            <a
              href={SITE.whatsappHref}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white px-5 py-2.5 text-sm font-bold text-[var(--zed-brand-secondary)] shadow-sm hover:bg-[var(--zed-milk-white)] transition-colors"
            >
              <MessageCircleIcon className="size-4" /> WhatsApp us
            </a>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-bold text-[var(--zed-button-text)] shadow-sm hover:bg-white/20 transition-colors">
              <MailIcon className="size-4" /> Email us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

function MessageCircleIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

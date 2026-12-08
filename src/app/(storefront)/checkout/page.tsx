import "server-only";

import Link from "next/link";
import { readCart, serializeCart } from "@/lib/cart";
import { getCurrentUser } from "@/lib/auth";
import { KENYA_COUNTIES } from "@/lib/constants";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { TrackPageView } from "@/components/analytics/Trackers";
import { SITE, bankTransferConfigured } from "@/lib/constants";
import { flutterwaveConfigured } from "@/lib/flutterwave";
import { ShieldCheck, Truck, Phone, MessageCircle } from "lucide-react";
import { formatKES } from "@/lib/utils";

interface CheckoutCartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
}

interface CheckoutCartData {
  id: string;
  count: number;
  itemCount: number;
  items: CheckoutCartItem[];
  subtotal: number;
  discount: number;
  total: number;
}
import { buildMetadata } from "@/lib/seo";
import { zed, zedClass } from "@/components/ui/design-system";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Checkout",
  description: "Checkout securely with M-PESA STK Push, or another payment method available for your order.",
};

export default async function CheckoutPage() {
  const [{ cart }, user] = await Promise.all([
    readCart().then(async ({ cart }) => ({ cart: cart ? await serializeCart(cart) : null })),
    getCurrentUser(),
  ]);

  if (!cart || cart.itemCount === 0) {
    return (
      <div className="container-zed max-w-md py-20 sm:py-28 text-center">
        <div className="mx-auto flex size-20 flex-col items-center justify-center rounded-full bg-[var(--zed-milk-white)] p-3 text-[var(--zed-brand-primary)] shadow-sm">
          <ShoppingBagIcon className="size-8" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-[var(--zed-text-heading)] sm:text-3xl">Your cart is empty</h1>
        <p className="mt-3 text-[var(--zed-text-muted)]">Add a gift first, then check out.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-[14px] bg-[var(--zed-brand-secondary)] px-6 py-3 text-sm font-bold text-[var(--zed-button-text)] shadow-sm hover:opacity-90 transition-colors"
        >
          Browse gifts
        </Link>
      </div>
    );
  }

  return (
    <div className="container-zed py-10 lg:py-14">
      <TrackPageView
        event="begin_checkout"
        params={{ currency: "KES", value: cart.subtotal, items: cart.items.map((i) => ({ item_id: i.productId, quantity: i.quantity })) }}
      />
      <header className="mb-8">
        <p className="eyebrow">Secure checkout</p>
        <h1 className="mt-2 font-display text-2xl font-bold text-[var(--zed-text-heading)] lg:text-4xl">Checkout</h1>
        <p className="mt-2 flex items-center gap-2 text-sm text-[var(--zed-text-muted)]">
          <ShieldCheck className="size-4 text-[var(--zed-brand-primary)]" />
          Checkout is protected. Choose from the payment methods available for your order.
        </p>
      </header>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          <CheckoutForm
            initialCart={cart}
            counties={KENYA_COUNTIES as unknown as string[]}
            user={user ? { name: user.name, email: user.email, phone: user.phone ?? "" } : null}
            sitePhone={SITE.phone}
            bankTransferAvailable={bankTransferConfigured()}
            cardAvailable={flutterwaveConfigured()}
          />
        </div>

        <div className="lg:col-span-4">
          <CheckoutSummary cart={cart} />
        </div>
      </div>

      <p className="mt-10 flex items-center justify-center gap-2 text-center text-xs text-[var(--zed-text-muted)]">
        <Truck className="size-4 text-[var(--zed-brand-primary)]" />
        <span>Nairobi same-day delivery subject to confirmation | Countrywide in 1–7 working days | Delivery fee confirmed before dispatch</span>
      </p>
    </div>
  );
}

function CheckoutSummary({ cart }: { cart: CheckoutCartData }) {
  const discount = cart.discount ?? 0;
  const total = cart.total ?? cart.subtotal;

  return (
    <div className="rounded-[20px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] shadow-sm overflow-hidden flex flex-col h-[fit-content]">
      <div className="border-b border-[var(--color-edge)]/40 bg-[var(--zed-brand-secondary)]/90 px-4 py-3">
        <h2 className="font-display text-sm font-bold text-[var(--zed-button-text)]">Order summary</h2>
      </div>
      <div className="p-4 sm:p-5 space-y-4 flex-1 min-h-[200px]">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--zed-text-muted)]">Items ({cart.itemCount})</p>
          <div className="space-y-1">
            {cart.items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-[var(--zed-text-body)]">{item.name}</span>
                <span className="font-medium text-[var(--zed-text-heading)]">
                  {item.quantity} × {formatKES(item.price)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-[var(--color-edge)]/30 pt-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-[var(--zed-text-muted)]">Subtotal</span>
            <span className="font-semibold text-[var(--zed-text-heading)]">{formatKES(cart.subtotal)}</span>
          </div>
          {discount > 0 && (
            <div className="flex justify-between text-sm">
              <span className="text-[var(--zed-text-muted)]">Discount</span>
              <span className="font-semibold text-[var(--zed-brand-primary)]">–{formatKES(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm pt-2 border-t border-[var(--color-edge)]/30">
            <span className="font-bold text-[var(--zed-text-heading)]">Total payable</span>
            <span className="font-black text-[20px] text-[var(--zed-brand-primary)]">{formatKES(total)}</span>
          </div>
        </div>

        <p className="mt-2 text-[12px] text-[var(--zed-text-muted)] leading-relaxed">
          Delivery fee is confirmed before dispatch and arranged by phone/WhatsApp.
        </p>
      </div>

      <div className="border-t border-[var(--zed-brand-secondary)]/20 bg-[var(--zed-brand-secondary)] p-4 sm:p-5">
        <p className="text-[12px] font-semibold text-[var(--zed-button-text)]">
          Pay securely with M-PESA STK Push
        </p>
        <p className="mt-1 text-[11px] text-[color-mix(in_srgb,var(--zed-button-text)_85%,white)]">
          You will receive an M-Pesa prompt on your phone. Enter your PIN to complete payment.
        </p>
      </div>
    </div>
  );
}

function ShoppingBagIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      className={className}
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
    </svg>
  );
}

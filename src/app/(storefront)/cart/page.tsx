import "server-only";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, ShieldCheck, Truck, Gift, ChevronRight } from "lucide-react";
import { readCart, serializeCart } from "@/lib/cart";
import { getCurrentUser } from "@/lib/auth";
import { formatKES } from "@/lib/utils";
import { getSetting } from "@/lib/data/settings";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Your Cart | ZED Gift Shop",
  description: "Review the gifts in your ZED Gift Shop cart before checkout.",
};

interface CartVariant {
  id: string;
  name: string;
  value: string;
}

interface CartGiftWrap {
  name: string;
  price: number;
}

interface CartGiftMessage {
  message: string;
  from?: string;
  to?: string;
}

interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  image: string | null;
  price: number;
  compareAt: number | null;
  quantity: number;
  lineTotal: number;
  giftWrapPrice: number;
  inStock: boolean;
  variant: CartVariant | null;
  giftWrap: CartGiftWrap | null;
  giftMessage: CartGiftMessage | null;
}

interface CartData {
  id: string;
  count: number;
  itemCount: number;
  items: CartItem[];
  subtotal: number;
  discount: number;
  total: number;
}

export default async function CartPage() {
  const [{ cart }, user] = await Promise.all([
    readCart().then(async ({ cart }) => ({ cart: cart ? await serializeCart(cart) : null })),
    getCurrentUser(),
  ]);

  if (!cart || cart.itemCount === 0) {
    return (
      <div className="container-zed max-w-md py-20 sm:py-28 text-center">
        <div className="mx-auto flex size-20 flex-col items-center justify-center rounded-full bg-[#FAFAF7] p-3 text-[#C0266D] shadow-sm">
          <ShoppingBag className="size-8" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-[#171717] sm:text-3xl">Your cart is empty</h1>
        <p className="mt-3 text-[var(--zed-text-muted)]">Add some beautiful gifts, then check out securely with M-Pesa.</p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] bg-[#4A1F42] px-6 py-3 text-sm font-bold text-white shadow-sm hover:opacity-90 transition-colors"
        >
          Browse gifts <ChevronRight className="size-4" />
        </Link>
        <p className="mt-8 flex items-center justify-center gap-2 text-xs text-[var(--zed-text-muted)]">
          <ShieldCheck className="size-4" /> Delivery arrangements are confirmed by phone/WhatsApp after ordering.
        </p>
      </div>
    );
  }

  return (
    <div className="container-zed py-10 sm:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 text-xs text-[var(--zed-text-muted)]">
        <Link href="/shop" className="hover:text-[#C02666] hover:underline">Shop</Link>
        <span className="mx-1">/</span>
        <span className="font-semibold text-[#171717]">Your Cart</span>
      </nav>

      <section className="rounded-[16px] border border-[var(--color-edge)] bg-white shadow-sm overflow-hidden">
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 p-4 sm:p-6 lg:p-8">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#171717]">Your shopping cart</h2>
            <p className="text-sm text-[var(--zed-text-muted)]">
              {cart.itemCount} item{cart.itemCount === 1 ? "" : "s"} · {formatKES(cart.subtotal)} subtotal
            </p>

            {cart.items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}

            {cart.savedItems && cart.savedItems.length > 0 && (
              <div className="mt-6 rounded-[12px] border border-[var(--color-edge)] bg-[#FAFAF7] p-4">
                <h3 className="text-sm font-semibold text-[#171717] mb-3">Saved for later</h3>
                <div className="space-y-3">
                  {cart.savedItems.map((item: CartItem) => (
                    <div key={item.id} className="flex items-center gap-3">
                      {item.image && (
                        <ImageWrapper src={item.image} alt={item.name} />
                      )}
                      <div className="flex-1 min-w-0">
                        <Link href={`/product/${item.slug}`} className="text-sm font-medium text-[#171717] line-clamp-1 hover:text-[#C0266D]">
                          {item.name}
                        </Link>
                        <p className="text-[12px] text-[var(--zed-text-muted)]">{formatKES(item.price)}</p>
                      </div>
                      <button
                        type="button"
                        className="text-[#C0266D] hover:text-[#4A1F42] text-sm font-semibold transition-colors"
                        onClick={() => {
                          window.dispatchEvent(new CustomEvent("zed:move-to-cart", { detail: { itemId: item.id } }));
                        }}
                      >
                        Move to cart
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <OrderSummary cart={cart} />
          </div>
        </div>
      </section>

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-[var(--zed-text-muted)]">
        <Truck className="size-4 text-[#C0266D]" /> Delivery arrangements are confirmed by phone/WhatsApp after your order is placed.
      </p>
    </div>
  );
}

function CartItemRow({ item }: { item: CartItem }) {
  const inStock = item.inStock;
  const image = item.image ?? "https://images.unsplash.com/photo-1607082348922-079925b9448d?auto=format&fit=crop&w=400&q=80";

  return (
    <div className="rounded-[12px] border border-[var(--color-edge)] bg-white p-4 shadow-sm transition-all hover:border-[#C0266D]/50">
      <div className="flex gap-3 sm:flex-col sm:items-start lg:flex lg:items-center gap-4">
        <div className="relative shrink-0 aspect-[1/1] w-20 sm:w-24 rounded-[10px] overflow-hidden bg-[#FAFAF7] border border-[var(--color-edge)]/30">
          <ImageWrapper src={image} alt={item.name} />
          {!inStock && (
            <span className="absolute inset-0 flex items-center justify-center rounded-[10px] bg-black/40 text-[10px] font-bold text-white">
              Unavailable
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <Link href={`/product/${item.slug}`} className="text-sm font-medium text-[#171717] line-clamp-2 hover:text-[#C0266D]">
            {item.name}
          </Link>
          {item.variant && (
            <p className="mt-1 text-[11px] text-[var(--zed-text-muted)]">{item.variant.name}: {item.variant.value}</p>
          )}
          {item.giftWrap && (
            <p className="mt-1 text-[11px] flex items-center gap-1 text-[#C0266D] font-medium">
              <Gift className="size-3.5" /> Gift wrap: {item.giftWrap.name}
            </p>
          )}
          {item.giftMessage && (
            <p className="mt-1 text-[11px] text-[var(--zed-text-muted)] italic">“{item.giftMessage.message}”</p>
          )}
        </div>

        <div className="flex items-end gap-4 sm:flex-col sm:items-start lg:flex lg:items-center gap-3">
          <div className="flex items-baseline gap-2">
            <span className="text-sm font-bold text-[#C0266D]">{formatKES(item.price)}</span>
            {item.compareAt != null && item.compareAt > item.price && (
              <span className="text-[12px] line-through text-[var(--zed-text-muted)]">{formatKES(item.compareAt)}</span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("zed:change-qty", { detail: { itemId: item.id, delta: -1 } }));
              }}
              disabled={!inStock}
              className="w-8 h-8 rounded-[10px] border border-[var(--color-edge)] bg-white text-[#171717] hover:bg-[#FAFAF7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="w-6 text-center text-sm font-bold text-[#171717]">{item.quantity}</span>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(new CustomEvent("zed:change-qty", { detail: { itemId: item.id, delta: 1 } }));
              }}
              disabled={!inStock}
              className="w-8 h-8 rounded-[10px] border border-[var(--color-edge)] bg-white text-[#171717] hover:bg-[#FAFAF7] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <button
            type="button"
            className="text-[12px] font-semibold text-red-600 hover:text-red-700 transition-colors"
            onClick={() => {
              window.dispatchEvent(new CustomEvent("zed:remove-item", { detail: { itemId: item.id } }));
            }}
            aria-label={`Remove ${item.name}`}
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

function OrderSummary({ cart }: { cart: CartData }) {
  const discount = cart.discount ?? 0;
  const total = cart.total ?? cart.subtotal;

  return (
    <div className="rounded-[16px] border border-[var(--color-edge)] bg-[#FAFAF7] shadow-sm overflow-hidden">
      <div className="border-b border-[var(--color-edge)]/40 bg-[#4A1F42]/90 px-4 py-3">
        <h2 className="font-display text-sm font-bold text-white">Order summary</h2>
      </div>
      <div className="p-4 sm:p-5 space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-[var(--zed-text-muted)]">Subtotal</span>
          <span className="font-semibold text-[#171717]">{formatKES(cart.subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm">
            <span className="text-[var(--zed-text-muted)]">Discount</span>
            <span className="font-semibold text-[#C0266D]">–{formatKES(discount)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm pt-3 border-t border-[var(--color-edge)]/30">
          <span className="font-bold text-[#171717]">Total</span>
          <span className="font-black text-[20px] text-[#C0266D]">{formatKES(total)}</span>
        </div>

        <p className="mt-2 text-[12px] text-[var(--zed-text-muted)]">
          Delivery fee confirmed before dispatch. Delivery arranged via phone/WhatsApp.
        </p>

        <Link
          href="/checkout"
          className="block text-center rounded-[10px] bg-[#4A1F42] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:opacity-90 transition-colors"
        >
          Proceed to checkout <ChevronRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

function ImageWrapper({ src, alt }: { src: string; alt: string }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={80}
      height={80}
      className="object-cover object-center"
      sizes="80px"
    />
  );
}

import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { getOrdersForUser } from "@/lib/data/orders";
import { formatKES } from "@/lib/utils";
import { ORDER_STATUS_LABELS, PAYMENT_STATUS_LABELS, SITE } from "@/lib/constants";
import { OrderDocButtons } from "@/components/orders/OrderDocButtons";
import { zed, zedClass } from "@/components/ui/design-system";

export const metadata = { title: "My Orders | ZED Gift Shop" };

export default async function AccountOrdersPage() {
  const user = (await getCurrentUser())!;
  const orders = await getOrdersForUser(user.id);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zed-text-heading)] tracking-tight">My orders</h2>
          <p className="text-sm text-[var(--zed-text-muted)]">Track your purchases and delivery status.</p>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-[12px] border border-[var(--color-edge)] bg-white px-4 py-2 text-sm font-semibold text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] transition-colors"
        >
          Browse gifts
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-[20px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-10 sm:p-14 text-center shadow-sm">
          <div className="mx-auto flex size-24 flex-col items-center justify-center rounded-full bg-white p-4 text-[var(--zed-brand-primary)] shadow-sm mb-4">
            <PackageIcon className="size-10" />
          </div>
          <h3 className="font-display text-lg font-bold text-[var(--zed-text-heading)] mb-2">No orders yet</h3>
          <p className="text-[var(--zed-text-muted)] leading-relaxed max-w-sm mx-auto">
            Your past orders and their status will show up here once you place your first order.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-[14px] bg-[var(--zed-brand-secondary)] px-6 py-3 text-sm font-bold text-[var(--zed-button-text)] shadow-sm hover:opacity-90 transition-colors"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => {
            const receipt = o.payments[0]?.mpesaReceipt;
            const isPaid = o.paymentStatus === "SUCCESSFUL";
            return (
              <div
                key={o.id}
                className="rounded-[16px] border border-[var(--color-edge)] bg-white p-5 shadow-sm transition-all hover:border-[var(--zed-brand-primary)]/50 hover:shadow-md"
              >
                <Link href={`/account/orders/${o.id}`} className="block">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                    <div>
                      <p className="font-bold text-[var(--zed-text-heading)]">{o.orderNumber}</p>
                      <p className="text-[12px] text-[var(--zed-text-muted)]">
                        {new Date(o.createdAt).toLocaleDateString("en-KE", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <p className="font-bold text-[var(--zed-brand-primary)]">{formatKES(o.total)}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                    <span className={`rounded-full px-2.5 py-1 font-semibold border ${isPaid ? "border-[color-mix(in_srgb,var(--zed-brand-primary)_20%,white)] bg-[color-mix(in_srgb,var(--zed-brand-primary)_8%,white)] text-[var(--zed-brand-primary)]" : "border-[var(--color-edge)] bg-[var(--zed-milk-white)] text-[var(--zed-text-body)]"}`}>
                      {PAYMENT_STATUS_LABELS[o.paymentStatus] ?? o.paymentStatus}
                    </span>
                    <span className="rounded-full px-2.5 py-1 font-semibold border border-[var(--color-edge)] bg-[var(--zed-milk-white)] text-[var(--zed-text-body)]">
                      {ORDER_STATUS_LABELS[o.orderStatus] ?? o.orderStatus}
                    </span>
                    {receipt && (
                      <span className="rounded-full px-2.5 py-1 font-semibold border border-[var(--color-edge)] bg-[var(--zed-milk-white)] text-[var(--zed-text-body)]">
                        Receipt {receipt}
                      </span>
                    )}
                    <span className="text-[var(--zed-text-muted)]">| {o.items.length} item{o.items.length === 1 ? "" : "s"}</span>
                  </div>
                </Link>
                <div className="mt-3 border-t border-[var(--color-edge)]/30 pt-3 flex items-center gap-2">
                  <OrderDocButtons orderId={o.id} isPaid={isPaid} compact />
                  <a
                    href={`https://wa.me/${SITE.whatsappNumber}?text=Hi%20ZED%20Gift%20Shop,%20I%20would%20like%20to%20inquire%20about%20my%20order%20${o.orderNumber}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="ml-auto inline-flex items-center gap-1.5 rounded-[10px] border border-[var(--zed-brand-primary)] bg-[var(--zed-brand-primary)] px-3 py-1.5 text-[11px] font-bold text-[var(--zed-button-text)] shadow-sm hover:opacity-90 transition-colors"
                  >
                    <PhoneIcon className="size-3.5" /> WhatsApp support
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function PackageIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L12 16l2.586-4.586a2 2 0 012.828 0L20 16m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 011 1.168l5.217 2.814a1 1 0 001.168 1l2.814 5.217a1 1 0 011 1.168l1.168 5.216a1 1 0 01-1 1.168l-5.216 1.168a1 1 0 01-1.168-1l-2.814-5.217a1 1 000-1.168l-2.814-5.217a1 1 000-1.168l-1.168-5.216A1 1 0 015.28 3H3a2 2 0 00-2 2v1c0 1.105 1.793 2.956 3 3.586L9 20l-5.714-5.714A3 3 0 013 5z" />
    </svg>
  );
}

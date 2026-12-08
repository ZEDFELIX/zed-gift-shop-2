import Link from "next/link";
import { getOrderByNumber, ORDER_STATUS_STEPS } from "@/lib/data/orders";
import { formatKES } from "@/lib/utils";
import { CheckCircle2, Package, QrCode, Clock, ShieldCheck } from "lucide-react";
import { OrderDocButtons } from "@/components/orders/OrderDocButtons";
import { TrackPageView } from "@/components/analytics/Trackers";
import { zed, zedClass } from "@/components/ui/design-system";

export const dynamic = "force-dynamic";

export const metadata = { title: "Order confirmed", robots: { index: false } };

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ order?: string }> }) {
  const { order } = await searchParams;
  const data = order ? await getOrderByNumber(order) : null;

  if (!data) {
    return (
      <div className="container-zed max-w-md py-24 sm:py-28 text-center">
        <div className="mx-auto flex size-24 flex-col items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--zed-brand-primary)_8%,white)] p-4 text-[var(--zed-brand-secondary)] shadow-sm">
          <QrCode className="size-10" />
        </div>
        <h1 className="mt-6 font-display text-2xl font-bold text-[var(--zed-text-heading)] sm:text-3xl">Order not found</h1>
        <p className="mt-3 text-[var(--zed-text-muted)]">We couldn&apos;t find that order. Check your email or track your order.</p>
        <Link
          href="/track"
          className="mt-6 inline-flex items-center justify-center gap-2 rounded-[14px] bg-[var(--zed-brand-secondary)] px-6 py-3 text-sm font-bold text-[var(--zed-button-text)] shadow-sm hover:opacity-90 transition-colors"
        >
          Track an order
        </Link>
      </div>
    );
  }

  const isPaid = data.paymentStatus === "SUCCESSFUL";
  const statusLabel = ORDER_STATUS_STEPS.find((s) => s.status === data.orderStatus)?.label ?? data.orderStatus;
  const paymentMethod = data.payments[0]?.provider === "FLUTTERWAVE" ? "Card" : "M-PESA";

  return (
    <div className="container-zed max-w-2xl py-12 sm:py-16">
      {isPaid && (
        <TrackPageView
          event="purchase"
          params={{ currency: "KES", value: data.total, transaction_id: data.orderNumber }}
        />
      )}

      <div className="text-center mb-10">
        {isPaid ? (
          <div className="mx-auto flex size-24 flex-col items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--zed-brand-primary)_10%,white)] p-4 text-[var(--zed-brand-primary)] shadow-lg">
            <CheckCircle2 className="size-10" />
          </div>
        ) : (
          <div className="mx-auto flex size-24 flex-col items-center justify-center rounded-full bg-[color-mix(in_srgb,var(--zed-brand-secondary)_8%,white)] p-4 text-[var(--zed-brand-secondary)] shadow-lg">
            <Package className="size-10" />
          </div>
        )}
        <h1 className="mt-6 font-display text-2xl font-bold text-[var(--zed-text-heading)] sm:text-3xl tracking-tight">
          {isPaid ? "Thank you — your gift is on its way!" : "Order placed"}
        </h1>
        <p className="mt-3 text-[var(--zed-text-muted)] leading-relaxed sm:text-lg">
          {isPaid ? (
            <>
              We received your payment. Order <strong className="text-[var(--zed-brand-primary)] font-bold">{data.orderNumber}</strong> is confirmed and being prepared.
            </>
          ) : (
            <>
              We&apos;ve saved your order <strong className="text-[var(--zed-brand-primary)] font-bold">{data.orderNumber}</strong>. Complete your M-PESA payment to confirm it.
            </>
          )}
        </p>
      </div>

      <div className="rounded-[20px] border border-[var(--color-edge)] bg-white shadow-sm overflow-hidden mb-8">
        <div className="border-b border-[var(--color-edge)]/30 p-4 sm:p-6">
          <h2 className="font-display text-sm font-bold text-[var(--zed-text-heading)] uppercase tracking-wider">Order details</h2>
        </div>
        <div className="p-4 sm:p-6 space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-[12px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--zed-text-muted)]">Order number</dt>
              <dd className="font-semibold text-[var(--zed-text-heading)]">{data.orderNumber}</dd>
            </div>
            <div className="rounded-[12px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--zed-text-muted)]">Total paid</dt>
              <dd className="font-bold text-[var(--zed-brand-primary)]">{formatKES(data.total)}</dd>
            </div>
            <div className="rounded-[12px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--zed-text-muted)]">Payment</dt>
              <dd className="font-semibold text-[var(--zed-text-heading)]">
                {isPaid ? `Paid via ${paymentMethod}` : "Awaiting payment"}
                {data.payments[0]?.mpesaReceipt ? ` (${data.payments[0].mpesaReceipt})` : ""}
              </dd>
            </div>
            <div className="rounded-[12px] border border-[var(--color-edge)] bg-[var(--zed-milk-white)] p-3">
              <dt className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--zed-text-muted)]">Status</dt>
              <dd className="font-semibold text-[var(--zed-brand-primary)]">{statusLabel}</dd>
            </div>
          </div>

          <div className="rounded-[14px] border border-[var(--color-edge)]/30 bg-[var(--zed-milk-white)] p-4">
            <div className="flex items-start gap-3">
              {isPaid ? (
                <ShieldCheck className="size-5 shrink-0 text-[var(--zed-brand-primary)] mt-0.5" />
              ) : (
                <Clock className="size-5 shrink-0 text-[var(--zed-text-muted)] mt-0.5" />
              )}
              <p className="text-sm text-[var(--zed-text-body)] leading-relaxed">
                {isPaid ? (
                  <>We&apos;re preparing your gift now. You&apos;ll receive updates as it ships — same-day in Nairobi if ordered before 2 PM.</>
                ) : (
                  <>Keep the M-PESA prompt on your phone to approve payment. You can track your order anytime — status updates live.</>
                )}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          href={`/track?order=${data.orderNumber}`}
          className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-[var(--zed-brand-secondary)] px-6 py-3 text-sm font-bold text-[var(--zed-button-text)] shadow-sm hover:opacity-90 transition-colors"
        >
          Track order
        </Link>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center gap-2 rounded-[14px] border border-[var(--color-edge)] bg-white px-6 py-3 text-sm font-bold text-[var(--zed-text-heading)] hover:bg-[var(--zed-milk-white)] transition-colors"
        >
          Continue shopping
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <OrderDocButtons orderId={data.id} isPaid={isPaid} />
      </div>

      <p className="mt-10 flex items-center justify-center gap-1.5 text-center text-xs text-[var(--zed-text-muted)]">
        <QrCode className="size-4" /> Keep your order number handy for quick order lookup.
      </p>
    </div>
  );
}

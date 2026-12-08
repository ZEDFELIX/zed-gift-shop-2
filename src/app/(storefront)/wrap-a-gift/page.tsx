import type { Metadata } from "next";
import { prisma } from "@/lib/prisma";
import { getSetting } from "@/lib/data/settings";
import { WrapAGiftClient } from "@/components/gift-wrap/WrapAGiftClient";
import { zed, zedClass } from "@/components/ui/design-system";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Personalize Your Gift | Zed Gift Shop",
  description: "Bring us your gift, or choose one from our shop. We'll wrap it beautifully.",
};

export default async function WrapAGiftPage() {
  const [wraps, whatsappNumber] = await Promise.all([
    prisma.giftWrap
      .findMany({
        where: { active: true },
        orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
        select: { id: true, name: true, price: true, image: true, description: true },
      })
      .catch(() => []),
    getSetting("whatsappNumber"),
  ]);

  return (
    <div className="container-zed py-10 sm:py-14">
      {/* Page header */}
      <div className="mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-[color-mix(in_srgb,var(--zed-brand-primary)_8%,white)] px-4 py-1.5 text-xs font-bold text-[var(--zed-brand-primary)] uppercase tracking-wider mb-4">
          Gift wrapping
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--zed-text-heading)] tracking-tight leading-tight mb-3">
          Personalize Your Gift
        </h1>
        <p className="text-lg text-[var(--zed-text-muted)] leading-relaxed sm:text-xl max-w-2xl">
          Bring us your gift, or choose one from our shop. We&apos;ll wrap it beautifully.
        </p>
      </div>

      <WrapAGiftClient wraps={wraps} whatsappNumber={typeof whatsappNumber === "string" ? whatsappNumber : ""} />
    </div>
  );
}

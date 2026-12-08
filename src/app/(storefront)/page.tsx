import { Metadata } from "next";
import { getCurrentUser } from "@/lib/auth";
import { cartSummaryForHeader } from "@/lib/cart";
import { getSetting } from "@/lib/data/settings";
import { getFeaturedProducts, getNewArrivalProducts, getPopularShopProducts, getGiftSetProducts } from "@/lib/data/products";
import { buildMetadata } from "@/lib/seo";
import { HomepageWelcome } from "@/components/homepage/HomepageWelcome";
import { HomepageSearch } from "@/components/homepage/HomepageSearch";
import { HomepageCategories } from "@/components/homepage/HomepageCategories";
import { HomepageCarouselServer } from "@/components/homepage/HomepageCarousel";
import { HomepageProductGrid } from "@/components/homepage/HomepageProductGrid";
import { HomepageFlashSale } from "@/components/homepage/HomepageFlashSale";
import { getCategoryFacets, getFlashSaleSettings, getFlashSaleProducts } from "@/lib/data/products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "ZED Gift Shop | Premium Personalised Gifts Delivered Across Kenya",
  description: "Discover beautiful, personalised gifts for every occasion. Same-day delivery in Nairobi, countrywide delivery across Kenya. Secure M-Pesa checkout.",
  path: "/",
});

export default async function HomePage() {
  const [{ count, subtotal }, user, announcement, contactPhone, whatsappNumber, storeName, bannersRaw, categories, fsSettings, fsProducts] = await Promise.all([
    cartSummaryForHeader().catch(() => ({ count: 0, subtotal: 0 })),
    getCurrentUser().catch(() => null),
    getSetting("announcementBar").catch(() => ""),
    getSetting("contactPhone").catch(() => ""),
    getSetting("whatsappNumber").catch(() => ""),
    getSetting("storeName").catch(() => "ZED GIFT SHOP"),
    getSetting("homepageBanners").catch(() => null),
    getCategoryFacets("CATEGORY").catch(() => []),
    getFlashSaleSettings().catch(() => ({ title: "Flash Sale", subtitle: "Limited-time offers on selected gifts.", startsAt: "", endsAt: "", active: false, boxColor: "#FBE9EE" })),
    getFlashSaleProducts(6).catch(() => []),
  ]);

  let banners: Array<{ id: string; image: string; title: string; subtitle: string; link: string; active: boolean }> = [];
  if (Array.isArray(bannersRaw)) {
    banners = bannersRaw
      .filter((b): b is Record<string, unknown> => Boolean(b) && typeof b === "object")
      .map((b) => ({
        id: String(b.id ?? ""),
        image: String(b.image ?? ""),
        title: String(b.title ?? "New collection"),
        subtitle: String(b.subtitle ?? ""),
        link: String(b.link ?? "/shop"),
        active: Boolean(b.active),
      }))
      .filter((b) => b.active && b.image);
  }

  const [featured, newArrivals, popular, giftSets] = await Promise.all([
    getFeaturedProducts(8),
    getNewArrivalProducts(8),
    getPopularShopProducts(8),
    getGiftSetProducts(8),
  ]);

  return (
    <>
      <HomepageWelcome
        cartCount={count}
        cartSubtotal={subtotal}
        whatsappNumber={typeof whatsappNumber === "string" ? whatsappNumber : ""}
        storeName={typeof storeName === "string" ? storeName : "ZED GIFT SHOP"}
      />

      <HomepageSearch />

      <HomepageCategories categories={categories} />

      <HomepageCarouselServer banners={banners} />

      <HomepageProductGrid
        heading="Featured Gifts"
        subheading="Handpicked favourites for every occasion."
        products={featured}
      />

      <HomepageFlashSale settings={fsSettings} products={fsProducts} />

      <HomepageProductGrid
        heading="New Arrivals"
        subheading="Just landed — fresh gifts added this week."
        products={newArrivals}
      />

      <HomepageProductGrid
        heading="Popular Gifts"
        subheading="Customer favourites and best-sellers."
        products={popular}
      />

      <HomepageProductGrid
        heading="Gift Sets & Collections"
        subheading="Beautifully curated gift sets ready to give."
        products={giftSets}
      />
    </>
  );
}

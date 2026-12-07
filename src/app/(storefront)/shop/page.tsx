import { ListingPage } from "@/components/shop/ListingPage";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = buildMetadata({
  title: "Shop All Gifts",
  description: "Browse the Zed Gift Shop catalogue of thoughtful gifts, personalized keepsakes, gift boxes and more across Kenya.",
  path: "/shop",
});

function boolParam(value: unknown) {
  return value === "1" || value === "true";
}

function safePrice(value: string | undefined): number | undefined {
  if (value == null || value.trim() === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? Math.floor(parsed) : undefined;
}

function safePage(value: string | undefined): number {
  if (value == null || value.trim() === "") return 1;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 1 ? Math.floor(parsed) : 1;
}

export default async function ShopPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams;
  const get = (key: string) => {
    const value = sp[key];
    return Array.isArray(value) ? value[0] : value;
  };

  const filters = {
    q: get("q")?.trim() ?? "",
    category: get("category") ?? "",
    occasion: get("occasion") ?? "",
    recipient: get("recipient") ?? "",
    collection: get("collection") ?? "",
    min: safePrice(get("min")),
    max: safePrice(get("max")),
    personalized: boolParam(get("personalized")),
    flashSale: boolParam(get("flashSale")),
    deals: boolParam(get("deals")),
    bestSeller: boolParam(get("bestSeller")),
    inStock: boolParam(get("inStock")),
    sort: get("sort") ?? "featured",
    page: safePage(get("page")),
  } as const;

  return <ListingPage title="Shop All Gifts" filters={{ ...filters }} href="/shop" />;
}

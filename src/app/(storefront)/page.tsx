import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, Heart, PackageCheck, ShieldCheck, Sparkles } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { getNewArrivalProducts, getFlashSaleProducts, getFlashSaleSettings, getPopularShopProducts } from "@/lib/data/products";
import { listTopLevelCategories } from "@/lib/data/categories";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata = buildMetadata({
  title: "Thoughtful Gifts for Every Moment",
  description: "Discover thoughtful gifts, personalized keepsakes and gift boxes at Zed Gift Shop. Shop birthdays, anniversaries, celebrations and more across Kenya.",
  path: "/",
});

function SectionHeading({ eyebrow, title, href, linkLabel = "View all" }: { eyebrow: string; title: string; href: string; linkLabel?: string }) {
  return (
    <div className="mb-5 flex items-end justify-between gap-3 sm:mb-6">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[var(--zed-primary)] sm:text-xs">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      </div>
      <Link href={href} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-[var(--zed-burgundy)] transition hover:gap-2 sm:text-sm">
        {linkLabel} <ArrowRight className="size-4" />
      </Link>
    </div>
  );
}

export default async function HomePage() {
  const [categories, arrivals, popular, flashSale, saleSettings] = await Promise.all([
    listTopLevelCategories(),
    getNewArrivalProducts(8),
    getPopularShopProducts(8),
    getFlashSaleProducts(4),
    getFlashSaleSettings(),
  ]);

  const activeFlashSale = saleSettings.active && flashSale.length > 0;

  return (
    <div className="zed-homepage overflow-hidden">
      <section className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(115deg,#4B102F_0%,#7A174B_50%,#B72D70_100%)]" />
        <div className="absolute inset-0 -z-10 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 78% 28%, #fff 0, transparent 28%), radial-gradient(circle at 12% 90%, #F07822 0, transparent 24%)" }} />
        <div className="container-zed grid min-h-[420px] items-center gap-8 py-12 sm:min-h-[480px] sm:py-16 lg:min-h-[540px] lg:grid-cols-[1.05fr_.95fr] lg:gap-12 lg:py-20">
          <div className="max-w-2xl text-white">
            <p className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-white/75 sm:text-xs">
              <span className="h-px w-7 bg-[var(--zed-orange)]" /> Zed Gift Shop · Gifts for every moment
            </p>
            <h1 className="mt-5 max-w-[680px] text-[clamp(2.55rem,6.4vw,5.2rem)] font-semibold leading-[.98] tracking-[-.055em] text-white">
              Find Something Worth Celebrating.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-white/80 sm:text-base">
              Discover thoughtful gifts for birthdays, anniversaries, celebrations, and every special moment.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/shop" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-[#67133F] shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl">
                Shop Gifts <ArrowRight className="size-4" />
              </Link>
              <Link href="/collections" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition hover:bg-white/10">
                Explore Collections
              </Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-medium text-white/70 sm:text-xs">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="size-4" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><PackageCheck className="size-4" /> Delivery arranged with you</span>
              <span className="inline-flex items-center gap-2"><Heart className="size-4" /> Thoughtfully selected</span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
            <div className="absolute -inset-5 rounded-[36px] border border-white/15" />
            <div className="relative grid aspect-[1.18/1] grid-cols-[1.1fr_.9fr] gap-3 sm:gap-4">
              <div className="relative overflow-hidden rounded-[24px] bg-white/10 shadow-2xl">
                <Image src="/placeholders/collection-personalized-picks.svg" alt="Personalized gift collection" fill priority sizes="(min-width:1024px) 28vw, 55vw" unoptimized className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#351024]/75 to-transparent p-4 pt-12 text-white">
                  <p className="text-[10px] font-bold uppercase tracking-[.16em] text-white/75">Made personal</p>
                  <p className="mt-1 text-base font-semibold sm:text-lg">Little details. Big meaning.</p>
                </div>
              </div>
              <div className="grid grid-rows-[1fr_.82fr] gap-3 sm:gap-4">
                <div className="relative overflow-hidden rounded-[24px] bg-white/10 shadow-xl">
                  <Image src="/placeholders/collection-bestsellers.svg" alt="Popular gift picks" fill sizes="(min-width:1024px) 18vw, 40vw" unoptimized className="object-cover" />
                </div>
                <div className="flex flex-col justify-between rounded-[24px] bg-[#F5DCE7] p-4 text-[#541632] sm:p-5">
                  <Gift className="size-7" strokeWidth={1.5} />
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.16em]">A thoughtful touch</p>
                    <p className="mt-1 text-lg font-semibold leading-tight sm:text-xl">Wrap it beautifully.</p>
                    <Link href="/wrap-a-gift" className="mt-3 inline-flex items-center gap-1 text-xs font-bold">Explore gift wrap <ArrowRight className="size-3.5" /></Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 left-4 hidden rounded-full border border-white/20 bg-white/95 px-4 py-3 text-xs font-semibold text-[#541632] shadow-xl sm:flex sm:items-center sm:gap-2">
              <Sparkles className="size-4 text-[var(--zed-primary)]" /> GIFTS FOR EVERY MOMENT
            </div>
          </div>
        </div>
      </section>

      <section className="container-zed py-10 sm:py-14">
        <div className="mb-6 flex items-end justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[var(--zed-primary)] sm:text-xs">Start with the occasion</p>
            <h2 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">Shop by category</h2>
          </div>
          <Link href="/shop" className="text-xs font-bold text-[var(--zed-burgundy)] sm:text-sm">All gifts <ArrowRight className="ml-1 inline size-4" /></Link>
        </div>
        {categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {categories.slice(0, 8).map((category) => (
              <Link key={category.id} href={`/product-category/${category.slug}`} className="group relative flex min-h-[142px] items-end overflow-hidden rounded-[18px] border border-[var(--zed-line)] bg-[var(--zed-soft)] p-4 transition hover:-translate-y-1 hover:shadow-lg sm:min-h-[180px] sm:p-5">
                {category.image && <Image src={category.image} alt="" fill sizes="(min-width:1024px) 23vw, 48vw" unoptimized className="object-cover transition duration-500 group-hover:scale-105" />}
                <div className="absolute inset-0 bg-gradient-to-t from-[#27101D]/80 via-[#27101D]/10 to-transparent" />
                <span className="relative z-10 text-sm font-bold text-white sm:text-base">{category.name}</span>
                <ArrowRight className="relative z-10 ml-auto size-4 text-white transition group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[var(--zed-line)] px-5 py-10 text-center">
            <p className="text-sm text-[var(--zed-muted)]">Explore the full gift catalogue while categories are being added.</p>
            <Link href="/shop" className="mt-3 inline-flex text-sm font-bold text-[var(--zed-burgundy)]">Browse all gifts <ArrowRight className="ml-1 size-4" /></Link>
          </div>
        )}
      </section>

      {activeFlashSale && (
        <section className="bg-[#F9EDF2] py-10 sm:py-14">
          <div className="container-zed">
            <SectionHeading eyebrow="Limited-time picks" title={saleSettings.title} href="/deals" linkLabel="Shop the sale" />
            <p className="-mt-3 mb-5 max-w-2xl text-xs leading-6 text-[var(--zed-muted)] sm:text-sm">{saleSettings.subtitle}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {flashSale.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 2} flashSaleTag />)}
            </div>
          </div>
        </section>
      )}

      <section className="container-zed py-10 sm:py-14">
        <SectionHeading eyebrow="Fresh from the shop" title="New arrivals" href="/shop?sort=new" />
        {arrivals.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {arrivals.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 2} />)}
          </div>
        ) : (
          <p className="rounded-xl bg-[var(--zed-soft)] p-6 text-center text-sm text-[var(--zed-muted)]">New products will appear here as they are added to the shop.</p>
        )}
      </section>

      <section className="bg-[#FCF8FA] py-10 sm:py-14">
        <div className="container-zed">
          <SectionHeading eyebrow="Customer favourites" title="Popular gift picks" href="/shop?sort=popular" />
          {popular.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {popular.map((product) => <ProductCard key={product.id} product={product} />)}
            </div>
          ) : (
            <p className="rounded-xl bg-white p-6 text-center text-sm text-[var(--zed-muted)]">Popular products will appear here as customers discover the catalogue.</p>
          )}
        </div>
      </section>

      <section className="container-zed py-10 sm:py-14">
        <div className="grid overflow-hidden rounded-[24px] bg-[#64143F] text-white md:grid-cols-[1fr_auto]">
          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/65">Make it personal</p>
            <h2 className="mt-2 max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">A beautiful gift deserves a beautiful finish.</h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">Choose a wrapping style and add a personal note to make the moment even more memorable.</p>
            <Link href="/wrap-a-gift" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-[#64143F] transition hover:-translate-y-0.5">
              Personalize your gift <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="hidden min-w-[220px] items-center justify-center px-10 md:flex">
            <div className="grid size-32 place-items-center rounded-full border border-white/25 bg-white/10"><Gift className="size-16" strokeWidth={1.1} /></div>
          </div>
        </div>
      </section>
    </div>
  );
}

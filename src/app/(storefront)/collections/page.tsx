import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers3 } from "lucide-react";
import { listCollections } from "@/lib/data/catalog";
import { buildMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata = buildMetadata({
  title: "Gift Collections",
  path: "/collections",
  description: "Explore curated Zed Gift Shop collections, selected for meaningful moments and thoughtful gifting.",
});

export default async function CollectionsPage() {
  const collections = await listCollections();

  return (
    <main className="zed-collections-page container-zed">
      <header className="zed-collections-heading">
        <div>
          <span className="zed-shop-kicker">A LITTLE INSPIRATION</span>
          <h1>Collections, thoughtfully gathered.</h1>
          <p>Browse a considered edit of gifts for every kind of moment.</p>
        </div>
        <Link href="/shop" className="zed-collections-all-link">Shop every gift <ArrowUpRight aria-hidden className="size-4" /></Link>
      </header>

      {collections.length ? (
        <div className="zed-collections-grid">
          {collections.map((collection, index) => (
            <Link key={collection.id} href={`/collections/${collection.slug}`} className="zed-collection-card">
              <div className="zed-collection-image">
                <Image
                  src={collection.image || "/placeholders/collection-bestsellers.svg"}
                  alt={collection.name}
                  fill
                  sizes="(min-width: 1100px) 30vw, (min-width: 640px) 45vw, 90vw"
                  unoptimized
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="zed-collection-index">{String(index + 1).padStart(2, "0")}</span>
              </div>
              <div className="zed-collection-card-copy">
                <div>
                  <h2>{collection.name}</h2>
                  <p>{collection._count.products} {collection._count.products === 1 ? "gift" : "gifts"}</p>
                </div>
                <span aria-hidden className="zed-collection-arrow"><ArrowUpRight className="size-5" /></span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="zed-collections-empty">
          <Layers3 className="size-8" strokeWidth={1.4} />
          <h2>New collections are on the way.</h2>
          <p>Explore the full catalogue while we gather more thoughtful picks.</p>
          <Link href="/shop">Browse all gifts</Link>
        </div>
      )}
    </main>
  );
}

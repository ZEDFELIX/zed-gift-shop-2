"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { zed, zedClass } from "@/components/ui/design-system";

interface Banner {
  id: string;
  image: string;
  title: string;
  subtitle: string;
  link: string;
  active: boolean;
}

interface HomepageCarouselProps {
  banners: Banner[];
}

export async function HomepageCarouselServer({ banners }: { banners: Banner[] }) {
  return <HomepageCarousel banners={banners} />;
}

export function HomepageCarousel({ banners }: HomepageCarouselProps) {
  const activeBanners = banners.filter((b) => b.active && b.image);

  // Fallback demo banners when none are configured yet.
  const displayBanners = activeBanners.length > 0 ? activeBanners : [
    {
      id: "demo-1",
      image: "https://images.unsplash.com/photo-1607082348922-079925b9448d?auto=format&fit=crop&w=800&q=80",
      title: "Same-Day Nairobi Delivery",
      subtitle: "Order by 2 PM, delivered by evening.",
      link: "/shop",
      active: true,
    },
    {
      id: "demo-2",
      image: "https://images.unsplash.com/photo-1543695012-a97d85f903f1?auto=format&fit=crop&w=800&q=80",
      title: "Personalised Gift Hampers",
      subtitle: "Beautifully wrapped with your message.",
      link: "/wrap-a-gift",
      active: true,
    },
    {
      id: "demo-3",
      image: "https://images.unsplash.com/photo-1559537043-e8040653e57a?auto=format&fit=crop&w=800&q=80",
      title: "Corporate Gifting",
      subtitle: "Bulk orders for teams and clients.",
      link: "/shop",
      active: true,
    },
  ];

  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || displayBanners.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % displayBanners.length), 5000);
    return () => clearInterval(t);
  }, [auto, displayBanners.length]);

  const goTo = useCallback((i: number) => {
    setIndex(i);
    setAuto(false);
    setTimeout(() => setAuto(true), 8000);
  }, []);

  return (
    <section className="relative isolation isolate rounded-[16px] border border-[var(--color-edge)] bg-white shadow-sm mb-10 overflow-hidden">
      <div className="relative h-[320px] sm:h-[400px] lg:h-[460px] overflow-hidden">
        {displayBanners.map((banner, i) => (
          <div
            key={banner.id}
            className={[
              "absolute inset-0 flex items-center justify-center transition-opacity duration-700 ease-in-out",
              i === index ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none",
            ].join(" ")}
          >
            <Image
              src={banner.image}
              alt={banner.title}
              fill
              sizes="100vw"
              className="object-cover object-center"
              priority={i === index}
            />
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="container-zed relative z-20 px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-10 sm:pb-16">
              <div className="inline-flex items-center gap-1.5 rounded-[10px] border border-white/30 bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm" aria-label="Promotion">
                Shop now
              </div>
              <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight drop-shadow-md">
                {banner.title}
              </h2>
              {banner.subtitle && (
                <p className="mt-2 text-sm sm:text-base text-white/90 drop-shadow-sm max-w-md">
                  {banner.subtitle}
                </p>
              )}
              <Link
                href={banner.link}
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-[10px] bg-white px-5 py-2.5 text-sm font-bold text-[#C0266D] shadow-sm hover:bg-[#FAFAF7] transition-all"
              >
                Shop collection <ChevronRight className="size-4" />
              </Link>
            </div>
          </div>
        ))}

        {displayBanners.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2">
            {displayBanners.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={[
                  "h-1.5 w-1.5 rounded-full transition-colors duration-300",
                  i === index ? "bg-[#C0266D] w-6" : "bg-white/40 hover:bg-white/60",
                ].join(" ")}
                aria-label={`Banner ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
              />
            ))}
          </div>
        )}

        {displayBanners.length > 1 && (
          <>
            <button
              onClick={() => goTo((index + displayBanners.length - 1) % displayBanners.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors backdrop-blur-sm"
              aria-label="Previous banner"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => goTo((index + 1) % displayBanners.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2 rounded-full bg-white/20 text-white hover:bg-white/30 transition-colors backdrop-blur-sm"
              aria-label="Next banner"
            >
              <ChevronRight className="size-5" />
            </button>
          </>
        )}
      </div>
    </section>
  );
}

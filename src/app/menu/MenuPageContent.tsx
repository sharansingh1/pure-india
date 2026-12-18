"use client";

import Image from "next/image";
import Link from "next/link";
import { menuItems, lunchBuffetCategory, type MenuCategoryData } from "@/data/menu";
import { DishBadges } from "@/components/ui/Badge";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { OrderButton } from "@/components/ui/CTAButtons";
import SectionDivider from "@/components/ornaments/SectionDivider";

const categories: MenuCategoryData[] = [lunchBuffetCategory, ...menuItems];

// Any dish photo we have — menu items match by slug if a photo exists,
// otherwise they fall back to a clean text row.
const dishPhotos: Record<string, { src: string; alt: string }> = {
  ...media.dishes,
  ...media.mediterranean,
  ...media.desserts,
};

export default function MenuPageContent() {
  return (
    <div className="relative bg-ink min-h-screen">
      {/* Sticky category chips */}
      <nav className="sticky top-16 md:top-20 z-30 bg-black/90 backdrop-blur-md border-b border-gold/20 overflow-x-auto">
        <div className="container mx-auto px-4 flex gap-2 py-3 whitespace-nowrap">
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="text-xs uppercase tracking-wide font-montserrat text-muted hover:text-gold-bright border border-gold/25 hover:border-gold/70 rounded-full px-4 py-1.5 transition-colors hover:shadow-[0_0_14px_-2px_rgba(201,162,77,0.5)]"
            >
              {cat.category}
            </a>
          ))}
        </div>
      </nav>

      <div className="container mx-auto px-4 py-6">
        <p className="text-sm text-muted font-montserrat">
          Dine-in prices. Online/delivery prices may differ.
        </p>
        <div className="flex flex-wrap gap-3 mt-3">
          <OrderButton page="menu" />
        </div>
      </div>

      {/* Badge legend */}
      <div className="container mx-auto px-4 pb-8 flex flex-wrap gap-2 text-xs">
        <DishBadges isVegetarian isHalal isSpicy isSignature isVegan />
      </div>

      <div className="container mx-auto px-4 pb-24 space-y-16">
        {categories.map((cat) => (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-32">
            <h2 className="font-cinzel text-2xl md:text-3xl gold-metal-text font-bold mb-2">
              {cat.category}
            </h2>
            <SectionDivider align="left" className="mb-4" />
            {cat.note && <p className="text-muted font-montserrat text-sm mb-4">{cat.note}</p>}
            {cat.slug === "buffet" && (
              <p className="text-ivory/90 font-montserrat mb-4">
                {site.lunchBuffet.days} {site.lunchBuffet.time} · Rotating curries, tandoori,
                biryani, fresh naan, desserts and Mediterranean favorites.{" "}
                <Link href="/buffet" className="text-gold-bright underline underline-offset-4">
                  See full buffet details
                </Link>
              </p>
            )}
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {cat.items.map((item) => {
                const photo = item.slug ? dishPhotos[item.slug] : undefined;
                return (
                  <div
                    key={item.slug}
                    id={item.slug}
                    className="scroll-mt-32 flex items-center gap-4 border-b border-line/60 pb-4"
                  >
                    {photo && (
                      <div className="relative w-14 h-14 shrink-0 plate-frame">
                        <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="56px" />
                        <div className="plate-frame-border" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between gap-4">
                        <span className="font-montserrat text-ivory font-medium">
                          {item.featured && <span className="text-gold mr-1">★</span>}
                          {item.name}
                        </span>
                        <span className="font-montserrat gold-metal-text font-semibold shrink-0">
                          {item.price}
                        </span>
                      </div>
                      {item.description && (
                        <p className="text-muted text-sm font-montserrat mt-1">{item.description}</p>
                      )}
                      <div className="mt-1.5">
                        <DishBadges {...item} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

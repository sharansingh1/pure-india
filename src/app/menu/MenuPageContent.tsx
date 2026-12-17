"use client";

import Link from "next/link";
import { menuItems, lunchBuffetCategory, type MenuCategoryData } from "@/data/menu";
import { DishBadges } from "@/components/ui/Badge";
import { site } from "@/config/site";
import { OrderButton } from "@/components/ui/CTAButtons";

const categories: MenuCategoryData[] = [lunchBuffetCategory, ...menuItems];

export default function MenuPageContent() {
  return (
    <div className="bg-ink min-h-screen">
      {/* Sticky category chips */}
      <nav className="sticky top-16 md:top-20 z-30 bg-ink/95 backdrop-blur-md border-b border-line overflow-x-auto">
        <div className="container mx-auto px-4 flex gap-2 py-3 whitespace-nowrap">
          {categories.map((cat) => (
            <a
              key={cat.slug}
              href={`#${cat.slug}`}
              className="text-xs uppercase tracking-wide font-montserrat text-muted hover:text-gold border border-line hover:border-gold/60 rounded-full px-4 py-1.5 transition-colors"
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
      <div className="container mx-auto px-4 pb-6 flex flex-wrap gap-2 text-xs">
        <DishBadges isVegetarian isHalal isSpicy isSignature isVegan />
      </div>

      <div className="container mx-auto px-4 pb-24 space-y-14">
        {categories.map((cat) => (
          <section key={cat.slug} id={cat.slug} className="scroll-mt-32">
            <h2 className="font-cinzel text-2xl md:text-3xl text-gold mb-2">{cat.category}</h2>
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
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-4">
              {cat.items.map((item) => (
                <div key={item.slug} id={item.slug} className="scroll-mt-32 border-b border-line/60 pb-3">
                  <div className="flex justify-between gap-4">
                    <span className="font-montserrat text-ivory font-medium">
                      {item.featured && <span className="text-gold mr-1">★</span>}
                      {item.name}
                    </span>
                    <span className="font-montserrat text-gold-bright shrink-0">{item.price}</span>
                  </div>
                  {item.description && (
                    <p className="text-muted text-sm font-montserrat mt-1">{item.description}</p>
                  )}
                  <div className="mt-1.5">
                    <DishBadges {...item} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { findSignatureDishes } from "@/data/menu";
import { DishBadges } from "@/components/ui/Badge";
import { OrderButton } from "@/components/ui/CTAButtons";

export default function SignatureDishes() {
  const dishes = findSignatureDishes(site.signatureDishSlugs);

  return (
    <section className="py-20 bg-ink-2">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-montserrat">
            Fan Favorites
          </p>
          <h2 className="font-cinzel text-3xl md:text-5xl text-ivory">Signature Dishes</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {dishes.map((dish) => {
            const asset = media.dishes[dish.slug ?? ""];
            return (
              <Link
                key={dish.slug}
                href={`/menu#${dish.slug}`}
                className="group block rounded-sm overflow-hidden border border-line bg-ink hover:border-gold/50 transition-colors"
              >
                {asset && (
                  <div className="relative aspect-[4/5] arch-frame">
                    <Image
                      src={asset.src}
                      alt={asset.alt}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-cinzel text-base text-ivory group-hover:text-gold transition-colors">
                    {dish.name}
                  </h3>
                  <p className="text-gold-bright font-montserrat mt-1">{dish.price}</p>
                  <div className="mt-2">
                    <DishBadges {...dish} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-12">
          <OrderButton page="home-signature-dishes" />
        </div>
      </div>
    </section>
  );
}

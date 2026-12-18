"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { findSignatureDishes } from "@/data/menu";
import { DishBadges } from "@/components/ui/Badge";
import { OrderButton } from "@/components/ui/CTAButtons";
import Eyebrow from "./ornaments/Eyebrow";
import SectionDivider from "./ornaments/SectionDivider";

export default function SignatureDishes() {
  const dishes = findSignatureDishes(site.signatureDishSlugs);

  return (
    <section className="relative py-20 bg-ink-2 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <Eyebrow className="mb-3">Fan Favorites</Eyebrow>
          <h2 className="font-cinzel text-3xl md:text-5xl gold-metal-text font-bold">
            Signature Dishes
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-10">
          {dishes.map((dish, i) => {
            const asset = media.dishes[dish.slug ?? ""];
            return (
              <motion.div
                key={dish.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.08 }}
              >
                <Link href={`/menu#${dish.slug}`} className="group flex flex-col items-center text-center">
                  {asset && (
                    <div className="relative w-full max-w-[180px] aspect-square mb-4">
                      <div className="plate-frame relative w-full h-full">
                        <Image
                          src={asset.src}
                          alt={asset.alt}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                          sizes="180px"
                        />
                      </div>
                      <div className="plate-frame-border" />
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 gold-seal px-3 py-1 text-[11px] font-montserrat font-bold whitespace-nowrap">
                        {dish.price}
                      </div>
                    </div>
                  )}
                  <h3 className="font-cinzel text-base text-ivory group-hover:text-gold-bright transition-colors mt-2">
                    {dish.name}
                  </h3>
                  <div className="mt-2 flex justify-center">
                    <DishBadges {...dish} />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <SectionDivider className="mt-14 mb-8" />
        <div className="text-center">
          <OrderButton page="home-signature-dishes" />
        </div>
      </div>
    </section>
  );
}

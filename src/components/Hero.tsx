"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag, UtensilsCrossed, Phone } from "lucide-react";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { orderUrlWithUtm } from "@/lib/url";
import { track } from "@/lib/track";
import OpenNowBadge from "./OpenNowBadge";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-ink">
      <div className="absolute inset-0 z-0">
        <Image
          src={media.hero.poster.src}
          alt={media.hero.poster.alt}
          fill
          className="object-cover opacity-70"
          priority
          quality={90}
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/90 via-ink/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/40" />
      </div>

      <div className="relative z-10 container mx-auto px-4 min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-2xl space-y-7 py-28"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-[2px] bg-gradient-to-r from-gold to-transparent" />
            <span className="text-gold text-xs tracking-[0.3em] uppercase font-montserrat">
              Across from Harry Reid Airport · Minutes from the Strip · Halal
            </span>
          </div>

          <h1 className="font-cinzel text-4xl md:text-6xl font-bold leading-tight text-ivory">
            Indian &amp; Mediterranean Dining with Runway Views in Las Vegas
          </h1>

          <p className="font-accent text-xl md:text-2xl text-gold-bright">
            Watch planes take off across the street while the Strip lights up — and dig into
            butter chicken, tandoori and fresh naan.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={orderUrlWithUtm(site.orderDirectUrl, "home-hero")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_order_direct", { page: "home-hero" })}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gold hover:bg-gold-bright text-ink font-montserrat font-black uppercase tracking-widest rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <ShoppingBag size={18} />
              Order Online
            </a>
            <a
              href="/menu"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-ivory/30 hover:border-gold text-ivory hover:text-gold font-montserrat font-black uppercase tracking-widest rounded-full transition-all duration-300"
            >
              <UtensilsCrossed size={18} />
              View Menu
            </a>
            <a
              href={`tel:${site.phoneMainTel}`}
              onClick={() => track("click_call", { page: "home-hero" })}
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-ivory/30 hover:border-gold text-ivory hover:text-gold font-montserrat font-black uppercase tracking-widest rounded-full transition-all duration-300"
            >
              <Phone size={18} />
              Call
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 font-montserrat">
            <OpenNowBadge className="text-ivory" />
            <span className="text-line">·</span>
            <a href="/buffet" className="text-sm text-gold-bright hover:text-gold underline underline-offset-4">
              Lunch Buffet daily {site.lunchBuffet.time}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

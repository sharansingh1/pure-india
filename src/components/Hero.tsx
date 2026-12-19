"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ShoppingBag, UtensilsCrossed, Phone } from "lucide-react";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { orderUrlWithUtm } from "@/lib/url";
import { track } from "@/lib/track";
import OpenNowBadge from "./OpenNowBadge";
import Mandala from "./ornaments/Mandala";
import Eyebrow from "./ornaments/Eyebrow";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate min-h-screen w-full overflow-hidden bg-ink">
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
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-ink/50" />
      </div>

      {/* Rotating mandala watermark, anchored behind the headline */}
      <div className="absolute inset-0 z-[1] flex items-center justify-start pl-0 lg:pl-20 overflow-hidden pointer-events-none">
        <Mandala size={820} opacity={0.06} className="-translate-x-1/3" />
      </div>

      {/* Gold corner frame — starts below the fixed announcement bar + nav */}
      <div className="absolute top-36 sm:top-40 left-4 right-4 sm:left-6 sm:right-6 bottom-4 sm:bottom-6 z-[2] pointer-events-none border border-gold/25">
        <span className="absolute -top-px -left-px w-10 h-10 border-t-2 border-l-2 border-gold/70" />
        <span className="absolute -top-px -right-px w-10 h-10 border-t-2 border-r-2 border-gold/70" />
        <span className="absolute -bottom-px -left-px w-10 h-10 border-b-2 border-l-2 border-gold/70" />
        <span className="absolute -bottom-px -right-px w-10 h-10 border-b-2 border-r-2 border-gold/70" />
      </div>

      <div className="relative z-10 container mx-auto px-4 min-h-screen flex items-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-2xl space-y-7 py-28"
        >
          <div className="flex justify-start">
            <Eyebrow className="justify-start">
              Across from Harry Reid Airport · Minutes from the Strip · Halal Options
            </Eyebrow>
          </div>

          <h1 className="font-cinzel text-4xl md:text-6xl font-bold leading-tight gold-metal-text-shimmer">
            Indian Dining with Runway Views in Las Vegas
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
              className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full font-montserrat font-black uppercase tracking-widest"
            >
              <ShoppingBag size={18} />
              Order Online
            </a>
            <a
              href="/menu"
              className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-full font-montserrat font-black uppercase tracking-widest"
            >
              <UtensilsCrossed size={18} />
              View Menu
            </a>
            <a
              href={`tel:${site.phoneMainTel}`}
              onClick={() => track("click_call", { page: "home-hero" })}
              className="btn-outline-gold inline-flex items-center gap-2 px-8 py-4 rounded-full font-montserrat font-black uppercase tracking-widest"
            >
              <Phone size={18} />
              Call
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 font-montserrat">
            <OpenNowBadge className="text-ivory" />
            <span className="text-gold/50">·</span>
            <a href="/buffet" className="text-sm text-gold-bright hover:text-gold underline underline-offset-4">
              Lunch Buffet daily {site.lunchBuffet.time}
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={reduce ? { opacity: 0.7 } : { opacity: 1, y: [0, 8, 0] }}
        transition={reduce ? { duration: 0.6 } : { duration: 2.2, repeat: Infinity, delay: 1 }}
      >
        <span className="text-[10px] uppercase tracking-widest text-gold/70 font-montserrat">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gold/60 via-gold/30 to-transparent" />
      </motion.div>
    </section>
  );
}

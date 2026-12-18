"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import CornerFlourish from "@/components/ornaments/CornerFlourish";

export default function ImageCard({
  href,
  title,
  desc,
  imageSrc,
  imageAlt,
  index = 0,
  aspect = "aspect-[4/3]",
}: {
  href: string;
  title: string;
  desc: string;
  imageSrc: string;
  imageAlt: string;
  index?: number;
  aspect?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: Math.min(index, 6) * 0.08 }}
    >
      <Link
        href={href}
        className="card-ornate group relative block overflow-hidden rounded-sm bg-ink-2"
      >
        <div className={`card-media relative w-full ${aspect} overflow-hidden`}>
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />
        </div>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <h3 className="font-cinzel text-xl gold-metal-text font-bold mb-1">{title}</h3>
          <p className="text-ivory/85 font-montserrat text-sm leading-relaxed">{desc}</p>
        </div>
        <span className="absolute inset-0 border border-gold/0 group-hover:border-gold/40 transition-colors duration-300 rounded-sm pointer-events-none" />
        <CornerFlourish corner="top-left" size={22} />
        <CornerFlourish corner="bottom-right" size={22} />
      </Link>
    </motion.div>
  );
}

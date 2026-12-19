"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { X, Play, ChevronLeft, ChevronRight } from "lucide-react";
import type { GallerySection, GalleryVideo } from "@/data/gallery";
import SectionDivider from "@/components/ornaments/SectionDivider";
import CornerFlourish from "@/components/ornaments/CornerFlourish";

type LightboxItem = { kind: "image"; src: string; alt: string } | { kind: "video"; src: string; poster: string; alt: string };

export default function GalleryPageContent({
  sections,
  videos,
}: {
  sections: GallerySection[];
  videos: GalleryVideo[];
}) {
  const [lightbox, setLightbox] = useState<{ items: LightboxItem[]; index: number } | null>(null);

  const openImage = (items: GallerySection["images"], index: number) => {
    setLightbox({
      items: items.map((i) => ({ kind: "image", src: i.src, alt: i.alt })),
      index,
    });
  };

  const openVideo = (video: GalleryVideo) => {
    setLightbox({
      items: [{ kind: "video", src: video.src, poster: video.poster.src, alt: video.alt }],
      index: 0,
    });
  };

  const close = () => setLightbox(null);
  const step = (dir: 1 | -1) =>
    setLightbox((lb) => (lb ? { ...lb, index: (lb.index + dir + lb.items.length) % lb.items.length } : lb));

  const current = lightbox?.items[lightbox.index];

  return (
    <div className="pb-24">
      {/* Sticky section-jump nav */}
      <nav
        style={{ top: "var(--header-height, 5rem)" }}
        className="sticky z-30 bg-ink border-b border-gold/20 overflow-x-auto overflow-y-hidden shadow-[0_8px_16px_-8px_rgba(0,0,0,0.6)]"
      >
        <div className="container mx-auto px-4 flex flex-nowrap gap-2 py-3 whitespace-nowrap">
          {sections.map((s) => (
            <a
              key={s.slug}
              href={`#${s.slug}`}
              className="text-xs uppercase tracking-wide font-montserrat text-muted hover:text-gold-bright border border-gold/25 hover:border-gold/70 rounded-full px-4 py-1.5 transition-colors hover:shadow-[0_0_14px_-2px_rgba(201,162,77,0.5)]"
            >
              {s.name}
            </a>
          ))}
          {videos.length > 0 && (
            <a
              href="#videos"
              className="text-xs uppercase tracking-wide font-montserrat text-muted hover:text-gold-bright border border-gold/25 hover:border-gold/70 rounded-full px-4 py-1.5 transition-colors hover:shadow-[0_0_14px_-2px_rgba(201,162,77,0.5)]"
            >
              Videos
            </a>
          )}
        </div>
      </nav>

      <div className="container mx-auto px-4 pt-12 space-y-20">
        {sections.map((section) =>
          section.images.length > 0 ? (
            <section key={section.slug} id={section.slug} className="scroll-mt-44">
              <h2 className="font-cinzel text-2xl md:text-3xl gold-metal-text font-bold mb-2">
                {section.name}
              </h2>
              <SectionDivider align="left" className="mb-4" />
              <p className="text-muted font-montserrat max-w-2xl mb-6">{section.description}</p>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
                {section.images.map((img, i) => (
                  <motion.button
                    key={`${section.slug}-${i}`}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.04 }}
                    className="card-ornate relative aspect-square overflow-hidden"
                    onClick={() => openImage(section.images, i)}
                    aria-label={`View photo: ${img.title}`}
                  >
                    <div className="card-media relative w-full h-full">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        loading="lazy"
                        className="object-cover"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                      <span className="text-gold-bright text-xs font-montserrat uppercase tracking-wide">
                        {img.title}
                      </span>
                    </div>
                    <CornerFlourish corner="top-left" size={18} />
                  </motion.button>
                ))}
              </div>

              {section.cta && (
                <Link
                  href={section.cta.href}
                  className="text-gold-bright hover:text-gold underline underline-offset-4 font-montserrat text-sm"
                >
                  {section.cta.label} →
                </Link>
              )}
            </section>
          ) : null
        )}

        {videos.length > 0 && (
          <section id="videos" className="scroll-mt-44">
            <h2 className="font-cinzel text-2xl md:text-3xl gold-metal-text font-bold mb-2">Videos</h2>
            <SectionDivider align="left" className="mb-4" />
            <p className="text-muted font-montserrat max-w-2xl mb-6">
              A closer look at the dining room, buffet, banquet hall and lounge.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {videos.map((v) => (
                <button
                  key={v.slug}
                  className="card-ornate relative aspect-video overflow-hidden"
                  onClick={() => openVideo(v)}
                  aria-label={`Play video: ${v.caption}`}
                >
                  <div className="card-media relative w-full h-full">
                    <Image src={v.poster.src} alt={v.poster.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="absolute inset-0 bg-ink/40 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-full bg-gold/90 flex items-center justify-center">
                      <Play size={22} className="text-ink ml-1" fill="currentColor" />
                    </span>
                  </div>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-ink/90 to-transparent p-3">
                    <span className="text-gold-bright text-xs font-montserrat uppercase tracking-wide">
                      {v.caption}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>

      <AnimatePresence>
        {lightbox && current && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/95 flex items-center justify-center p-4"
            onClick={close}
          >
            <button
              className="absolute top-6 right-6 text-ivory hover:text-gold transition-colors"
              onClick={close}
              aria-label="Close"
            >
              <X size={32} />
            </button>

            {lightbox.items.length > 1 && (
              <>
                <button
                  className="absolute left-2 sm:left-6 text-ivory hover:text-gold transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous"
                >
                  <ChevronLeft size={36} />
                </button>
                <button
                  className="absolute right-2 sm:right-6 text-ivory hover:text-gold transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next"
                >
                  <ChevronRight size={36} />
                </button>
              </>
            )}

            <div
              className="relative w-full max-w-5xl h-[75vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {current.kind === "image" ? (
                <Image src={current.src} alt={current.alt} fill className="object-contain" />
              ) : (
                <video
                  src={current.src}
                  poster={current.poster}
                  controls
                  autoPlay
                  className="w-full h-full object-contain"
                >
                  <track kind="captions" />
                </video>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

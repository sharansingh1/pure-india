"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { X } from "lucide-react";
import type { GalleryImage } from "@/data/gallery";

const CATEGORIES = ["All", "Food", "Dining Room & View", "Royal Banquet Hall", "Events"] as const;

export default function GalleryPageContent({ images }: { images: GalleryImage[] }) {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filtered = filter === "All" ? images : images.filter((img) => img.category === filter);

  return (
    <div className="container mx-auto px-4 pb-20">
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-5 py-2 rounded-full text-xs uppercase tracking-wide font-montserrat border transition-colors ${
              filter === cat
                ? "bg-gold text-ink border-gold"
                : "border-line text-muted hover:border-gold/60 hover:text-gold"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map((img, index) => (
          <motion.button
            key={`${img.src}-${index}`}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: Math.min(index, 8) * 0.04 }}
            className="relative aspect-square group overflow-hidden border border-line rounded-sm"
            onClick={() => setSelectedImage(img.src)}
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              loading="lazy"
              className="object-cover transition-transform duration-500 group-hover:scale-110"
              sizes="(max-width: 768px) 50vw, 25vw"
            />
            <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/60 transition-colors duration-300 flex items-end p-3 opacity-0 group-hover:opacity-100">
              <span className="text-gold text-xs font-montserrat uppercase tracking-wide capitalize">
                {img.title}
              </span>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-ink/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-ivory hover:text-gold transition-colors" aria-label="Close">
              <X size={36} />
            </button>
            <div className="relative w-full max-w-5xl h-[80vh]">
              <Image src={selectedImage} alt="Gallery preview" fill className="object-contain" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

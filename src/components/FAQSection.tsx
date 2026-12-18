"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqSchema } from "@/lib/schema";
import SectionDivider from "@/components/ornaments/SectionDivider";

export interface FAQItem {
  q: string;
  a: string;
}

export default function FAQSection({
  items,
  title = "Frequently Asked Questions",
  includeSchema = true,
}: {
  items: FAQItem[];
  title?: string;
  includeSchema?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-ink">
      <div className="container mx-auto px-4 max-w-3xl">
        <h2 className="font-cinzel text-3xl md:text-4xl gold-metal-text font-bold text-center mb-6">
          {title}
        </h2>
        <SectionDivider className="mb-10" />
        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={item.q}
              className="border border-line hover:border-gold/30 rounded-sm bg-ink-2 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center gap-4 text-left px-5 py-4 font-montserrat text-ivory"
                aria-expanded={openIndex === i}
              >
                <span className="font-semibold">{item.q}</span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-gold transition-transform ${openIndex === i ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === i && (
                <p className="px-5 pb-4 text-muted font-montserrat leading-relaxed">{item.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>
      {includeSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(items)) }}
        />
      )}
    </section>
  );
}

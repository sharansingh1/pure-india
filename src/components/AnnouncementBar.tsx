"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { site } from "@/config/site";

// Fixed height (h-9 = 36px) — ANNOUNCEMENT_HEIGHT in NavbarWrapper must match.
export const ANNOUNCEMENT_HEIGHT = 36;

export default function AnnouncementBar({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div className="fixed top-0 left-0 w-full z-50 h-9 flex items-center justify-center bg-burgundy-deep text-ivory text-xs md:text-sm font-montserrat px-10">
      <Link href="/buffet" className="hover:text-gold-bright transition-colors truncate">
        Lunch Buffet daily {site.lunchBuffet.time} · ${site.lunchBuffet.adultPrice}
      </Link>
      <button
        aria-label="Dismiss announcement"
        onClick={onDismiss}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/70 hover:text-ivory"
      >
        <X size={16} />
      </button>
    </div>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";
import { site } from "@/config/site";

export default function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="relative z-40 bg-burgundy-deep text-ivory text-xs md:text-sm font-montserrat text-center py-2 px-10">
      <Link href="/buffet" className="hover:text-gold-bright transition-colors">
        Lunch Buffet daily {site.lunchBuffet.time} · ${site.lunchBuffet.adultPrice}
      </Link>
      <button
        aria-label="Dismiss announcement"
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-ivory/70 hover:text-ivory"
      >
        <X size={16} />
      </button>
    </div>
  );
}

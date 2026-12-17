"use client";

import { ShoppingBag, Phone, MapPin, CalendarPlus } from "lucide-react";
import { site } from "@/config/site";
import { track } from "@/lib/track";
import { orderUrlWithUtm } from "@/lib/url";
import { usePathname } from "next/navigation";

export default function StickyMobileBar() {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-40 flex md:hidden bg-ink-2/95 backdrop-blur-md border-t border-line"
      style={{ height: "56px", paddingBottom: "env(safe-area-inset-bottom)" }}
      aria-label="Quick actions"
    >
      <a
        href={orderUrlWithUtm(site.orderDirectUrl, pathname || "/")}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_order_direct", { page: pathname || "/" })}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-gold-bright text-[10px] uppercase tracking-wide"
      >
        <ShoppingBag size={18} />
        Order
      </a>
      <a
        href={`tel:${site.phoneMainTel}`}
        onClick={() => track("click_call", { page: pathname || "/" })}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-ivory text-[10px] uppercase tracking-wide border-l border-line"
      >
        <Phone size={18} />
        Call
      </a>
      <a
        href={site.googleMapsUrl || "#"}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("click_directions", { page: pathname || "/" })}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-ivory text-[10px] uppercase tracking-wide border-l border-line"
      >
        <MapPin size={18} />
        Directions
      </a>
      <a
        href="/private-events"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 text-ivory text-[10px] uppercase tracking-wide border-l border-line"
      >
        <CalendarPlus size={18} />
        Book Event
      </a>
    </nav>
  );
}

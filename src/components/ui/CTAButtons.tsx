import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/config/site";
import { orderUrlWithUtm } from "@/lib/url";

export function OrderButton({ page, label = "Order Online" }: { page: string; label?: string }) {
  return (
    <a
      href={orderUrlWithUtm(site.orderDirectUrl, page)}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block px-8 py-3.5 bg-gold hover:bg-gold-bright text-ink font-montserrat font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 text-center"
    >
      {label}
    </a>
  );
}

export function SecondaryLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-block px-8 py-3.5 border border-gold/50 hover:border-gold text-ivory hover:text-gold font-montserrat font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300 text-center"
    >
      {label}
    </Link>
  );
}

export function CallButton({ label = "Call Us" }: { label?: string }) {
  return (
    <a
      href={`tel:${site.phoneMainTel}`}
      className="inline-flex items-center gap-2 px-8 py-3.5 border border-gold/50 hover:border-gold text-ivory hover:text-gold font-montserrat font-bold text-xs uppercase tracking-[0.2em] rounded-full transition-all duration-300"
    >
      <Phone size={14} />
      {label}
    </a>
  );
}

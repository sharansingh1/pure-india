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
      className="btn-gold px-8 py-3.5 rounded-full font-montserrat font-bold text-xs uppercase tracking-[0.2em] text-center"
    >
      {label}
    </a>
  );
}

export function SecondaryLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="btn-outline-gold px-8 py-3.5 rounded-full font-montserrat font-bold text-xs uppercase tracking-[0.2em] text-center"
    >
      {label}
    </Link>
  );
}

export function CallButton({ label = "Call Us" }: { label?: string }) {
  return (
    <a
      href={`tel:${site.phoneMainTel}`}
      className="btn-outline-gold px-8 py-3.5 rounded-full font-montserrat font-bold text-xs uppercase tracking-[0.2em]"
    >
      <Phone size={14} />
      {label}
    </a>
  );
}

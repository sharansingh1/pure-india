import Link from "next/link";
import { Instagram, Facebook, Music2 } from "lucide-react";
import { site } from "@/config/site";
import { orderUrlWithUtm } from "@/lib/url";
import JaliBackground from "@/components/ornaments/JaliBackground";

const quickLinks = [
  { name: "Menu", href: "/menu" },
  { name: "Lunch Buffet", href: "/buffet" },
  { name: "Royal Banquet Hall", href: "/royal-banquet-hall" },
  { name: "Private Events", href: "/private-events" },
  { name: "The Royal Lounge", href: "/lounge" },
  { name: "Catering", href: "/catering" },
  { name: "Order Online", href: "/order" },
  { name: "Gallery", href: "/gallery" },
  { name: "Our Story", href: "/about" },
  { name: "FAQ", href: "/faq" },
  { name: "Guides", href: "/guides" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="relative bg-ink text-ivory border-t border-gold/25 overflow-hidden">
      <JaliBackground opacity={0.04} />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <div className="container mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-4 gap-10 relative">
        <div>
          <span className="font-cinzel text-xl font-bold text-ivory">
            PURE <span className="gold-metal-text">INDIAN CUISINE</span>
          </span>
          <p className="text-xs text-muted tracking-widest uppercase mt-2">Las Vegas</p>
          <p className="text-sm text-muted mt-4 leading-relaxed">
            {site.legalAddress}
            <br />
            {site.floor}
          </p>
          <div className="flex gap-4 mt-4">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="text-muted hover:text-gold">
              <Instagram size={18} />
            </a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="text-muted hover:text-gold">
              <Facebook size={18} />
            </a>
            <a href={site.social.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="text-muted hover:text-gold">
              <Music2 size={18} />
            </a>
          </div>
        </div>

        <div>
          <h2 className="font-cinzel text-sm uppercase tracking-widest text-gold mb-4">Hours</h2>
          <ul className="text-sm text-muted space-y-2 font-montserrat">
            <li>Dine-in: {site.hours.label}</li>
            <li>Takeout/Delivery: {site.takeoutDeliveryHours.label}</li>
            <li>Lunch Buffet: {site.lunchBuffet.days} {site.lunchBuffet.time}</li>
          </ul>
          <h2 className="font-cinzel text-sm uppercase tracking-widest text-gold mt-6 mb-4">Order</h2>
          <ul className="text-sm text-muted space-y-2 font-montserrat">
            <li><a className="hover:text-gold" href={orderUrlWithUtm(site.orderDirectUrl, "footer")} target="_blank" rel="noopener noreferrer">Order Direct</a></li>
            <li><a className="hover:text-gold" href={orderUrlWithUtm(site.doordashUrl, "footer")} target="_blank" rel="noopener noreferrer">DoorDash</a></li>
            <li><a className="hover:text-gold" href={orderUrlWithUtm(site.ubereatsUrl, "footer")} target="_blank" rel="noopener noreferrer">Uber Eats</a></li>
            {site.grubhubUrl && (
              <li><a className="hover:text-gold" href={orderUrlWithUtm(site.grubhubUrl, "footer")} target="_blank" rel="noopener noreferrer">Grubhub</a></li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="font-cinzel text-sm uppercase tracking-widest text-gold mb-4">Contact</h2>
          <ul className="text-sm text-muted space-y-2 font-montserrat">
            <li><a className="hover:text-gold" href={`tel:${site.phoneMainTel}`}>{site.phoneMain}</a></li>
            <li><a className="hover:text-gold" href={`tel:${site.phoneEventsTel}`}>{site.phoneEvents} (Events &amp; Catering)</a></li>
            <li><a className="hover:text-gold" href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.googleReviewUrl && (
              <li><a className="hover:text-gold" href={site.googleReviewUrl} target="_blank" rel="noopener noreferrer">Leave us a Google review</a></li>
            )}
          </ul>
        </div>

        <div>
          <h2 className="font-cinzel text-sm uppercase tracking-widest text-gold mb-4">Explore</h2>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-muted font-montserrat">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-gold transition-colors">
                  {l.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-line py-6 text-center text-muted text-xs font-montserrat">
        &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}

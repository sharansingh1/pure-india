import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { eventVenueSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { CallButton } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Royal Banquet Hall — Las Vegas Event Venue for 470 Guests",
  description:
    "10,000 sq ft banquet hall in Las Vegas for up to 470 guests. Stage, backstage rooms, full bar, sound & lighting. Weddings, galas, corporate events. In-house Indian catering.",
  alternates: { canonical: `${site.url}/royal-banquet-hall` },
  openGraph: { images: [{ url: media.banquet.gallery[0].src, width: 1200, height: 630, alt: media.banquet.gallery[0].alt }] },
};

const hall = site.spaces.royalBanquetHall;

const faqs = [
  { q: "How many guests does the Royal Banquet Hall hold?", a: `Up to ${hall.capacity} guests across ${hall.size}.` },
  { q: "Does the hall have its own bar?", a: "Yes — a full bar is located inside the hall." },
  { q: "Can we bring in our own caterer?", a: "We offer in-house Indian & Mediterranean catering with custom menus for your event." },
  { q: "Is the hall available for non-wedding events?", a: "Yes — it's used for weddings, sangeet & mehndi nights, corporate events, galas, fundraisers, birthdays and cultural events of any kind." },
];

export default function RoyalBanquetHallPage() {
  const trail = buildBreadcrumbs([{ name: "Royal Banquet Hall", path: "/royal-banquet-hall" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-10">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-4">
          Royal Banquet Hall — Las Vegas Event Venue for up to {hall.capacity} Guests
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-8">
          {hall.size}, up to {hall.capacity} guests, a stage, backstage rooms, full sound and
          lighting, and its own full bar.
        </p>

        <div className="grid sm:grid-cols-3 gap-4 mb-10 font-montserrat text-sm">
          {[hall.size, `${hall.capacity} guests`, ...hall.features.slice(0, 4)].map((f) => (
            <div key={f} className="border border-line rounded-sm p-4 text-center bg-ink-2 text-ivory">
              {f}
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-3 gap-3 mb-12">
          {media.banquet.gallery.map((g, i) => (
            <div key={i} className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
            </div>
          ))}
        </div>

        <h2 className="font-cinzel text-2xl text-ivory mb-3">Good For</h2>
        <ul className="grid sm:grid-cols-2 gap-2 font-montserrat text-muted mb-10 list-disc list-inside">
          {hall.goodFor.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>

        <p className="font-montserrat text-muted max-w-2xl mb-10">
          In-house Indian &amp; Mediterranean catering with custom menus for your event, and
          flexible layout and seating to match your guest count.
        </p>

        <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mb-12">
          <Link href="/lounge" className="border border-line rounded-sm p-6 bg-ink-2 hover:border-gold/60 transition-colors">
            <h3 className="font-cinzel text-lg text-gold mb-1">Smaller Party?</h3>
            <p className="text-muted font-montserrat text-sm">
              The Royal Lounge fits {site.spaces.royalLounge.capacity} guests for an intimate private
              party.
            </p>
          </Link>
          <Link href="/private-events" className="border border-line rounded-sm p-6 bg-ink-2 hover:border-gold/60 transition-colors">
            <h3 className="font-cinzel text-lg text-gold mb-1">Prefer the Restaurant?</h3>
            <p className="text-muted font-montserrat text-sm">
              Book the restaurant with runway views for a private dinner.
            </p>
          </Link>
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <CallButton label={`Call Events: ${site.phoneEvents}`} />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl text-ivory mb-5">Send an Inquiry</h2>
          <InquiryForm type="event" prefillSpace="Banquet Hall" />
        </div>
      </section>

      <FAQSection items={faqs} title="Royal Banquet Hall FAQ" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventVenueSchema()) }} />
    </main>
  );
}

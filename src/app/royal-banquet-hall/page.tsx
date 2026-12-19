import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import InquiryForm from "@/components/InquiryForm";
import Section from "@/components/ui/Section";
import StatsBand from "@/components/StatsBand";
import ArchFrame from "@/components/ornaments/ArchFrame";
import CornerFlourish from "@/components/ornaments/CornerFlourish";
import Eyebrow from "@/components/ornaments/Eyebrow";
import SectionDivider from "@/components/ornaments/SectionDivider";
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
  { q: "Can we bring in our own caterer?", a: "We offer in-house Indian catering with custom menus for your event." },
  { q: "Is the hall available for non-wedding events?", a: "Yes — it's used for weddings, sangeet & mehndi nights, corporate events, galas, fundraisers, birthdays and cultural events of any kind." },
];

export default function RoyalBanquetHallPage() {
  const trail = buildBreadcrumbs([{ name: "Royal Banquet Hall", path: "/royal-banquet-hall" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Weddings · Galas · Corporate · Celebrations"
        title={`Royal Banquet Hall — Las Vegas Event Venue for up to ${hall.capacity} Guests`}
        subtitle={`${hall.size}, a stage, backstage rooms, full sound and lighting, and its own full bar.`}
      />

      <StatsBand
        stats={[
          { value: hall.capacity, suffix: "", label: "Guests" },
          { value: 10000, label: "Sq Ft" },
          { text: "Stage & Backstage", label: "Performance Space" },
          { text: "Full Bar", label: "Inside the Hall" },
        ]}
      />

      <Section variant="ink">
        <div className="container mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-5 mb-16">
            {media.banquet.gallery.map((g, i) => (
              <ArchFrame key={i} rounded={false}>
                <div className="relative aspect-[4/3]">
                  <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" />
                </div>
              </ArchFrame>
            ))}
          </div>

          <div className="text-center mb-10">
            <Eyebrow className="mb-3">Perfect For</Eyebrow>
            <h2 className="font-cinzel text-2xl md:text-3xl gold-metal-text font-bold">Good For</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 max-w-3xl mx-auto mb-16 font-montserrat">
            {hall.goodFor.map((g) => (
              <div
                key={g}
                className="relative flex items-center gap-3 border border-line rounded-sm p-4 bg-ink-2 text-ivory hover:border-gold/40 transition-colors"
              >
                <span className="w-1.5 h-1.5 rotate-45 bg-gold shrink-0" />
                {g}
              </div>
            ))}
          </div>

          <p className="font-montserrat text-muted max-w-2xl mx-auto text-center mb-4">
            In-house Indian catering with custom menus for your event, and flexible layout and
            seating to match your guest count.
          </p>
          <p className="font-montserrat text-gold-bright max-w-2xl mx-auto text-center mb-16">
            {site.privateEventsLateNote}
          </p>

          <div className="grid sm:grid-cols-2 gap-5 max-w-2xl mx-auto mb-16">
            <Link
              href="/lounge"
              className="card-ornate relative p-6 bg-ink-2"
            >
              <CornerFlourish corner="top-left" size={20} />
              <h3 className="font-cinzel text-lg gold-metal-text font-bold mb-1">Smaller Party?</h3>
              <p className="text-muted font-montserrat text-sm">
                The Royal Lounge fits {site.spaces.royalLounge.capacity} guests for an intimate
                private party.
              </p>
            </Link>
            <Link
              href="/private-events"
              className="card-ornate relative p-6 bg-ink-2"
            >
              <CornerFlourish corner="top-left" size={20} />
              <h3 className="font-cinzel text-lg gold-metal-text font-bold mb-1">
                Prefer the Restaurant?
              </h3>
              <p className="text-muted font-montserrat text-sm">
                Book the restaurant with runway views for a private dinner.
              </p>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-16">
            <CallButton label={`Call Events: ${site.phoneEvents}`} />
          </div>

          <div className="max-w-xl mx-auto">
            <div className="text-center mb-5">
              <Eyebrow className="mb-3">Let's Plan</Eyebrow>
              <h2 className="font-cinzel text-2xl gold-metal-text font-bold">Send an Inquiry</h2>
              <SectionDivider className="mt-4" />
            </div>
            <InquiryForm type="event" prefillSpace="Banquet Hall" />
          </div>
        </div>
      </Section>

      <FAQSection items={faqs} title="Royal Banquet Hall FAQ" />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(eventVenueSchema()) }} />
    </main>
  );
}

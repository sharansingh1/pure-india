import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { SecondaryLink } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Indian Wedding Venue Las Vegas — Royal Banquet Hall",
  description:
    "Host your Indian wedding, sangeet or mehndi in Las Vegas at the Royal Banquet Hall — 470 guests, a stage, backstage rooms for the bridal party, and in-house halal catering.",
  alternates: { canonical: `${site.url}/events/indian-weddings-las-vegas` },
};

const faqs = [
  { q: "Can the hall host both the sangeet and the wedding reception?", a: "Yes — many couples book the Royal Banquet Hall for both the sangeet/mehndi night and the wedding reception." },
  { q: "Is there a space for the bridal party to get ready?", a: "Yes — the hall has multiple backstage rooms for the bridal party and performers." },
  { q: "Is the catering halal?", a: "Yes — all meat served is halal, and we offer extensive vegetarian options for your guests." },
  { q: "How many guests can the hall hold?", a: `Up to ${site.spaces.royalBanquetHall.capacity} guests across ${site.spaces.royalBanquetHall.size}.` },
];

export default function IndianWeddingsPage() {
  const trail = buildBreadcrumbs([
    { name: "Private Events", path: "/private-events" },
    { name: "Indian Weddings", path: "/events/indian-weddings-las-vegas" },
  ]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Sangeet · Mehndi · Reception" title="Indian Wedding Venue in Las Vegas" />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <div className="font-montserrat text-ivory/90 max-w-2xl space-y-4 mb-10">
          <p>
            The Royal Banquet Hall hosts Indian weddings, receptions, sangeet and mehndi nights
            for up to {site.spaces.royalBanquetHall.capacity} guests across {site.spaces.royalBanquetHall.size} of
            open floor. A stage and full surround sound system carry performances and speeches,
            while professional lighting sets the mood for every part of the celebration — from an
            energetic sangeet to a formal reception.
          </p>
          <p>
            Multiple backstage rooms give the bridal party and performers a private space to get
            ready and stage entrances. The hall has its own full bar, 2 TVs with space for a
            projector screen for a wedding video or slideshow, and plenty of seating with a large
            open floor for dancing.
          </p>
          <p>
            Catering is in-house, built around your menu — Indian and Mediterranean dishes, halal,
            with vegetarian and vegan options for every guest. Layout and seating are flexible, so
            the room can be arranged for a ceremony, a seated dinner, or an open dance floor.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <SecondaryLink href="/royal-banquet-hall" label="See the Royal Banquet Hall" />
          <SecondaryLink href="/lounge" label="The Royal Lounge for a Smaller Gathering" />
          <SecondaryLink href="/catering" label="Catering" />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Inquire About Your Wedding</h2>
          <InquiryForm type="event" prefillSpace="Banquet Hall" />
        </div>
      </section>
      <FAQSection items={faqs} title="Indian Wedding FAQ" />
    </main>
  );
}

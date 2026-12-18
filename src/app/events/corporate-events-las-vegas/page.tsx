import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { SecondaryLink } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Corporate Event Venue Las Vegas Near Convention Centers",
  description:
    "Corporate events, team dinners and conferences near the Las Vegas Convention Center and Harry Reid Airport — projector space, TVs, sound system, free Wi-Fi, group buffet.",
  alternates: { canonical: `${site.url}/events/corporate-events-las-vegas` },
};

const faqs = [
  { q: "Is the venue close to the convention centers?", a: "Yes — we're minutes from the Strip and directly across from Harry Reid International Airport, convenient for convention groups and visiting teams." },
  { q: "Can we run a presentation during dinner?", a: "Yes — the Royal Banquet Hall has space for a projector screen plus 2 TVs and a full sound system." },
  { q: "Is there Wi-Fi?", a: "Yes, free Wi-Fi is available throughout the restaurant and banquet hall." },
  { q: "Can you handle a large group buffet?", a: "Yes — buffet-style service is available for group dinners, in addition to our in-house catering menus." },
];

export default function CorporateEventsPage() {
  const trail = buildBreadcrumbs([
    { name: "Private Events", path: "/private-events" },
    { name: "Corporate Events", path: "/events/corporate-events-las-vegas" },
  ]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Teams · Conventions · Dinners" title="Corporate Events & Convention Group Dining in Las Vegas" />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <div className="font-montserrat text-ivory/90 max-w-2xl space-y-4 mb-10">
          <p>
            Across the street from Harry Reid International Airport and minutes from the Strip,
            Pure Indian Cuisine is an easy stop for convention groups, visiting teams, and
            corporate dinners. The Royal Banquet Hall seats up to{" "}
            {site.spaces.royalBanquetHall.capacity} guests with space for a projector screen, 2
            TVs, and a full sound system for presentations and speeches.
          </p>
          <p>
            Smaller teams can book a private dinner in the restaurant itself, with runway and
            Strip views as a backdrop, or reserve the Royal Lounge for a more intimate team
            dinner of up to {site.spaces.royalLounge.capacity}. Free Wi-Fi is available throughout.
          </p>
          <p>
            Group buffet service is available for larger parties, alongside our in-house catering
            menus built around your event — with halal and vegetarian options for every guest.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <SecondaryLink href="/royal-banquet-hall" label="Royal Banquet Hall" />
          <SecondaryLink href="/catering" label="Catering" />
          <SecondaryLink href="/indian-restaurant-near-las-vegas-airport" label="Near the Airport" />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Inquire About Your Event</h2>
          <InquiryForm type="event" />
        </div>
      </section>
      <FAQSection items={faqs} title="Corporate Events FAQ" />
    </main>
  );
}

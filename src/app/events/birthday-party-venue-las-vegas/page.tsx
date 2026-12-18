import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { SecondaryLink } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Birthday Party Venue Las Vegas | Royal Banquet Hall & Lounge",
  description:
    "Birthday parties, anniversaries and baby showers in Las Vegas — the Royal Banquet Hall for big celebrations, the Royal Lounge for intimate parties, and runway views as your backdrop.",
  alternates: { canonical: `${site.url}/events/birthday-party-venue-las-vegas` },
};

const faqs = [
  { q: "What's the biggest party you can host?", a: `The Royal Banquet Hall holds up to ${site.spaces.royalBanquetHall.capacity} guests.` },
  { q: "What about a smaller, more intimate party?", a: `The Royal Lounge fits up to ${site.spaces.royalLounge.capacity} guests for a private party.` },
  { q: "Can we celebrate in the restaurant with the view?", a: "Yes — ask about a private booking of the restaurant for a dinner with runway and Strip views as your backdrop." },
  { q: "Do you cater birthdays and baby showers?", a: "Yes — we offer custom catering menus for birthdays, anniversaries and baby showers, with halal and vegetarian options." },
];

export default function BirthdayPartyPage() {
  const trail = buildBreadcrumbs([
    { name: "Private Events", path: "/private-events" },
    { name: "Birthday Parties", path: "/events/birthday-party-venue-las-vegas" },
  ]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Celebrate in Style" title="Birthday, Anniversary & Baby Shower Venue in Las Vegas" />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <div className="font-montserrat text-ivory/90 max-w-2xl space-y-4 mb-10">
          <p>
            Celebrate a birthday, anniversary or baby shower across three spaces at Pure Indian
            Cuisine. The Royal Banquet Hall holds up to {site.spaces.royalBanquetHall.capacity}{" "}
            guests with a stage, full sound and lighting, and its own bar — ideal for a big
            milestone birthday or anniversary party.
          </p>
          <p>
            For a smaller, more intimate gathering, the Royal Lounge seats up to{" "}
            {site.spaces.royalLounge.capacity} guests with Strip views and private seating. Or
            book the restaurant itself for a dinner with planes taking off across the street and
            the Strip skyline as your backdrop.
          </p>
          <p>
            Every option includes custom catering built around your favorite dishes — with halal,
            vegetarian and vegan options for every guest.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <SecondaryLink href="/royal-banquet-hall" label="Royal Banquet Hall" />
          <SecondaryLink href="/lounge" label="The Royal Lounge" />
          <SecondaryLink href="/catering" label="Catering" />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Inquire About Your Party</h2>
          <InquiryForm type="event" />
        </div>
      </section>
      <FAQSection items={faqs} title="Birthday Party FAQ" />
    </main>
  );
}

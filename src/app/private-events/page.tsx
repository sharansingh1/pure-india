import { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import CornerFlourish from "@/components/ornaments/CornerFlourish";

export const metadata: Metadata = {
  title: "Private Events & Party Venues in Las Vegas",
  description:
    "Three event spaces at Pure Indian Cuisine: the 470-guest Royal Banquet Hall, a restaurant buyout with runway views, and the 70-guest Royal Lounge. Custom catering included.",
  alternates: { canonical: `${site.url}/private-events` },
};

const spaces = [
  {
    name: site.spaces.royalBanquetHall.name,
    href: "/royal-banquet-hall",
    capacity: `${site.spaces.royalBanquetHall.capacity} guests`,
    detail: `${site.spaces.royalBanquetHall.size} · stage · full bar`,
  },
  {
    name: site.spaces.restaurantBuyout.name,
    href: "/private-events#restaurant-buyout",
    capacity: site.spaces.restaurantBuyout.capacity ?? "Capacity: ask us",
    detail: "Runway & Strip views · full bar · buffet available",
  },
  {
    name: site.spaces.royalLounge.name,
    href: "/lounge",
    capacity: `${site.spaces.royalLounge.capacity} guests`,
    detail: "Private · Strip views",
  },
];

const eventTypes = [
  { name: "Indian Weddings", href: "/events/indian-weddings-las-vegas" },
  { name: "Corporate Events", href: "/events/corporate-events-las-vegas" },
  { name: "Birthday Parties", href: "/events/birthday-party-venue-las-vegas" },
];

export default function PrivateEventsPage() {
  const trail = buildBreadcrumbs([{ name: "Private Events", path: "/private-events" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Three Spaces, One Royal Standard"
        title="Private Events & Party Venues in Las Vegas"
      />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <div className="grid md:grid-cols-3 gap-5 mb-14">
          {spaces.map((s) => (
            <Link
              key={s.name}
              href={s.href}
              className="card-ornate relative p-6 bg-ink-2"
            >
              <CornerFlourish corner="top-left" size={20} />
              <h2 className="font-cinzel text-xl gold-metal-text font-bold mb-2">{s.name}</h2>
              <p className="font-montserrat text-ivory text-sm mb-1">{s.capacity}</p>
              <p className="font-montserrat text-muted text-sm">{s.detail}</p>
            </Link>
          ))}
        </div>

        <p className="font-montserrat text-gold-bright mb-14">{site.privateEventsLateNote}</p>

        <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Event Types</h2>
        <div className="flex flex-wrap gap-4 mb-14">
          {eventTypes.map((e) => (
            <Link
              key={e.href}
              href={e.href}
              className="px-6 py-3 border border-gold/40 hover:border-gold rounded-full text-ivory hover:text-gold font-montserrat text-sm transition-colors"
            >
              {e.name}
            </Link>
          ))}
        </div>

        {/* TODO(Sharan): confirm each process step before publishing */}
        <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">How It Works</h2>
        <ol className="grid sm:grid-cols-4 gap-4 mb-14 font-montserrat text-sm">
          {["Send an inquiry", "We call you within 24 hours", "Tour & menu tasting", "Celebrate"].map((step, i) => (
            <li key={step} className="border border-line rounded-sm p-5 bg-ink-2 text-ivory">
              <span className="text-gold font-cinzel text-lg mr-2">{i + 1}.</span>
              {step}
            </li>
          ))}
        </ol>

        <div id="restaurant-buyout" className="max-w-xl">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Send an Inquiry</h2>
          <InquiryForm type="event" />
        </div>
      </section>
    </main>
  );
}

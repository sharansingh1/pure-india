import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Indian Restaurant Near Las Vegas Airport | Pure Indian Cuisine",
  description:
    "Indian food near Harry Reid International Airport — minutes from the terminals, with runway views from the dining room. Quick bites, takeout before a flight, halal.",
  alternates: { canonical: `${site.url}/indian-restaurant-near-las-vegas-airport` },
};

const faqs = [
  { q: "How far is Pure Indian Cuisine from Harry Reid International Airport?", a: "We're directly across the street from the airport, just minutes from the terminals — close enough to watch planes take off and land from your table." },
  { q: "Can I get takeout before a flight?", a: `Yes — order ahead and pick up takeout; our takeout hours are ${site.takeoutDeliveryHours.label}.` },
  { q: "Is there a quick option for airport crews or travelers?", a: "Yes — our menu includes quick appetizers, grills and meal specials that come out fast, in addition to full entrées." },
  { q: "What's the easiest way to get here from the airport?", a: "A short rideshare or taxi from the terminals gets you here in minutes." },
];

export default function AirportPage() {
  const trail = buildBreadcrumbs([
    { name: "Indian Restaurant Near Las Vegas Airport", path: "/indian-restaurant-near-las-vegas-airport" },
  ]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Minutes From the Terminals" title="Indian Restaurant Near Las Vegas Airport" />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <div className="font-montserrat text-ivory/90 max-w-2xl space-y-4 mb-10">
          <p>
            Pure Indian Cuisine sits directly across the street from Harry Reid International
            Airport, just minutes from the terminals. It's an easy stop before or after a flight —
            and our dining room's floor-to-ceiling windows put you right alongside the runway, so
            you can watch planes take off and land while you eat.
          </p>
          <p>
            A short rideshare or taxi ride gets you here from any terminal. If you're short on
            time, order ahead for takeout — our kitchen moves fast on appetizers, grills and meal
            specials — or stop in for a full sit-down meal with a view most restaurants can't
            match.
          </p>
          <p>
            Takeout and delivery run {site.takeoutDeliveryHours.label.toLowerCase()}, and dine-in
            hours are {site.hours.label.toLowerCase()}.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <OrderButton page="airport-landing" />
          <SecondaryLink href="/las-vegas-restaurant-with-airport-view" label="More About the View" />
          <SecondaryLink href="/menu" label="View Menu" />
        </div>
      </section>
      <FAQSection items={faqs} title="Near the Airport — FAQ" />
    </main>
  );
}

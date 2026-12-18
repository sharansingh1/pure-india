import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { CallButton } from "@/components/ui/CTAButtons";
import { findSignatureDishes } from "@/data/menu";
import ArchFrame from "@/components/ornaments/ArchFrame";

export const metadata: Metadata = {
  title: "Indian Catering Las Vegas — Custom Menus for Any Event",
  description:
    "Custom Indian catering in Las Vegas for weddings, offices and parties. Halal options, vegetarian-friendly, pickup or delivery with setup. No fixed packages — every quote is tailored.",
  alternates: { canonical: `${site.url}/catering` },
};

const sampleDishes = findSignatureDishes(site.signatureDishSlugs).slice(0, 6);

export default function CateringPage() {
  const trail = buildBreadcrumbs([{ name: "Catering", path: "/catering" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Weddings · Offices · Parties"
        title="Indian Catering in Las Vegas — Custom Menus for Any Event"
      />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-8">
          We cater weddings, offices and parties with custom menus built around your event — halal
          options, vegetarian and vegan options included. {site.catering} Call{" "}
          <a href={`tel:${site.phoneEventsTel}`} className="text-gold-bright underline underline-offset-4">
            {site.phoneEvents}
          </a>{" "}
          for a quote.
        </p>

        <ArchFrame className="max-w-2xl mb-10">
          <div className="relative aspect-video">
            <Image
              src={media.catering[0].src}
              alt={media.catering[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        </ArchFrame>

        <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-3">How It Works</h2>
        <p className="font-montserrat text-muted max-w-2xl mb-10">
          Tell us your date, guest count and location — we'll build a custom menu and quote for
          your event. No fixed packages or per-person pricing; every quote is tailored to what you
          want served.
        </p>

        <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Sample Dishes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10 font-montserrat text-sm">
          {sampleDishes.map((d) => (
            <div
              key={d.slug}
              className="card-ornate p-4 bg-ink-2 text-ivory text-center"
            >
              {d.name}
            </div>
          ))}
        </div>

        <p className="font-montserrat text-muted max-w-2xl mb-10">
          Pickup and delivery with setup are both available — just let us know which you'd prefer
          when you request a quote.
        </p>

        <div className="flex flex-wrap gap-4 mb-14">
          <CallButton label={`Call Events: ${site.phoneEvents}`} />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Get a Catering Quote</h2>
          <InquiryForm type="catering" />
        </div>
      </section>
    </main>
  );
}

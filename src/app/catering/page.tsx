import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { CallButton } from "@/components/ui/CTAButtons";
import { findSignatureDishes } from "@/data/menu";

export const metadata: Metadata = {
  title: "Indian Catering Las Vegas — Custom Menus for Any Event",
  description:
    "Custom Indian & Mediterranean catering in Las Vegas for weddings, offices and parties. Halal, vegetarian-friendly, pickup or delivery. No fixed packages — every quote is tailored.",
  alternates: { canonical: `${site.url}/catering` },
};

const sampleDishes = findSignatureDishes(site.signatureDishSlugs).slice(0, 6);

export default function CateringPage() {
  const trail = buildBreadcrumbs([{ name: "Catering", path: "/catering" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-4">
          Indian Catering in Las Vegas — Custom Menus for Any Event
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-8">
          We cater weddings, offices and parties with custom menus built around your event — halal,
          vegetarian and vegan options included. {site.catering} Call{" "}
          <a href={`tel:${site.phoneEventsTel}`} className="text-gold-bright underline underline-offset-4">
            {site.phoneEvents}
          </a>{" "}
          for a quote.
        </p>

        <div className="relative aspect-video arch-frame max-w-2xl mb-10">
          <Image
            src={media.catering[0].src}
            alt={media.catering[0].alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        <h2 className="font-cinzel text-2xl text-ivory mb-3">How It Works</h2>
        <p className="font-montserrat text-muted max-w-2xl mb-10">
          Tell us your date, guest count and location — we'll build a custom menu and quote for
          your event. No fixed packages or per-person pricing; every quote is tailored to what you
          want served.
        </p>

        <h2 className="font-cinzel text-2xl text-ivory mb-5">Sample Dishes</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-10 font-montserrat text-sm">
          {sampleDishes.map((d) => (
            <div key={d.slug} className="border border-line rounded-sm p-4 bg-ink-2 text-ivory">
              {d.name}
            </div>
          ))}
        </div>

        <p className="font-montserrat text-muted max-w-2xl mb-10">
          Pickup available now.{" "}
          {/* TODO(Sharan): confirm whether delivery/setup catering service is offered */}
          Delivery &amp; setup service: to be confirmed — ask when you call.
        </p>

        <div className="flex flex-wrap gap-4 mb-14">
          <CallButton label={`Call Events: ${site.phoneEvents}`} />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl text-ivory mb-5">Get a Catering Quote</h2>
          <InquiryForm type="catering" />
        </div>
      </section>
    </main>
  );
}

// NOTE TO DEVS: never use this page as a Google/Meta ad landing page or final URL.
// See docs/ADS_RULES.md — ads must never mention hookah.
import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { SecondaryLink } from "@/components/ui/CTAButtons";
import ArchFrame from "@/components/ornaments/ArchFrame";

export const metadata: Metadata = {
  title: "The Royal Lounge — Private Lounge with Strip Views",
  description:
    "The Royal Lounge at Pure Indian Cuisine: a private party space for up to 70 guests with Strip views, TVs, full sound & lighting. Hookah available (Royal Hookah Lounge, Suite 200).",
  alternates: { canonical: `${site.url}/lounge` },
  robots: { index: true, follow: true },
};

const lounge = site.spaces.royalLounge;

export default function LoungePage() {
  const trail = buildBreadcrumbs([{ name: "The Royal Lounge", path: "/lounge" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Intimate · Private · Strip Views"
        title="The Royal Lounge — Private Lounge with Strip Views"
        subtitle={`A private, intimate space perfect for parties of up to ${lounge.capacity} guests.`}
      />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <p className="font-montserrat text-gold-bright max-w-2xl mb-6">
          Hookah is available in the lounge (Royal Hookah Lounge, {lounge.address.split(",")[1]?.trim()}).
        </p>

        {lounge.hours ? (
          <p className="font-montserrat text-muted mb-8">Hours: {lounge.hours}</p>
        ) : (
          <p className="font-montserrat text-muted mb-8 italic">
            {/* TODO(Sharan): confirm lounge hours before publishing */}
            Hours vary — call {site.phoneEvents} for availability.
          </p>
        )}

        {lounge.agePolicy && (
          <p className="font-montserrat text-muted mb-8">{lounge.agePolicy}</p>
        )}

        <div className="grid sm:grid-cols-2 gap-5 mb-12">
          {[...media.lounge.gallerySafe, ...media.lounge.galleryFull].map((g, i) => (
            <ArchFrame key={i} rounded={false}>
              <div className="relative aspect-[4/3]">
                <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              </div>
            </ArchFrame>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <SecondaryLink href="/royal-banquet-hall" label="Royal Banquet Hall" />
          <SecondaryLink href="/private-events" label="Private Events" />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Book a Private Party</h2>
          <InquiryForm type="event" prefillSpace="Lounge" />
        </div>
      </section>
    </main>
  );
}

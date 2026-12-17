// NOTE TO DEVS: never use this page as a Google/Meta ad landing page or final URL.
// See docs/ADS_RULES.md — ads must never mention hookah.
import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { SecondaryLink } from "@/components/ui/CTAButtons";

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
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-4">
          The Royal Lounge — Private Lounge with Strip Views
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-6">
          A private, intimate space perfect for parties of up to {lounge.capacity} guests, with
          Strip views, multiple TVs, and a full sound &amp; lighting system.
        </p>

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

        <div className="grid sm:grid-cols-2 gap-3 mb-12">
          {[...media.lounge.gallerySafe, ...media.lounge.galleryFull].map((g, i) => (
            <div key={i} className="relative aspect-[4/3] rounded-sm overflow-hidden">
              <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <SecondaryLink href="/royal-banquet-hall" label="Royal Banquet Hall" />
          <SecondaryLink href="/private-events" label="Private Events" />
        </div>

        <div className="max-w-xl">
          <h2 className="font-cinzel text-2xl text-ivory mb-5">Book a Private Party</h2>
          <InquiryForm type="event" prefillSpace="Lounge" />
        </div>
      </section>
    </main>
  );
}

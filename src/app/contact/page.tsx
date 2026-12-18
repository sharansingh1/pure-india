import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import InquiryForm from "@/components/InquiryForm";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { SecondaryLink } from "@/components/ui/CTAButtons";
import ArchFrame from "@/components/ornaments/ArchFrame";

export const metadata: Metadata = {
  title: "Visit Pure Indian Cuisine — Directions, Hours & Contact",
  description:
    "Visit Pure Indian Cuisine at 1405 E Sunset Rd, Las Vegas (2nd floor, elevator available). Hours, directions, phone, email, and reservation requests.",
  alternates: { canonical: `${site.url}/contact` },
};

export default function ContactPage() {
  const trail = buildBreadcrumbs([{ name: "Contact", path: "/contact" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Hours · Directions · Contact" title="Visit Pure Indian Cuisine" />
      <section className="container mx-auto px-4 pt-10 pb-14 grid lg:grid-cols-2 gap-14">
        <div>
          <div className="font-montserrat text-ivory space-y-6 mb-10">
            <div>
              <h2 className="text-gold text-sm uppercase tracking-widest mb-2">Address</h2>
              <p className="text-muted">
                {site.legalAddress}
                <br />
                {site.floor}
              </p>
            </div>
            <div>
              <h2 className="text-gold text-sm uppercase tracking-widest mb-2">Hours</h2>
              <table className="text-muted text-sm">
                <tbody>
                  <tr>
                    <td className="pr-4 py-1">Dine-in</td>
                    <td>{site.hours.label}</td>
                  </tr>
                  <tr>
                    <td className="pr-4 py-1">Takeout / Delivery</td>
                    <td>{site.takeoutDeliveryHours.label}</td>
                  </tr>
                  <tr>
                    <td className="pr-4 py-1">Lunch Buffet</td>
                    <td>
                      {site.lunchBuffet.days} {site.lunchBuffet.time}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h2 className="text-gold text-sm uppercase tracking-widest mb-2">Phone &amp; Email</h2>
              <p className="text-muted">
                <a href={`tel:${site.phoneMainTel}`} className="hover:text-gold">{site.phoneMain}</a> (Main)
                <br />
                <a href={`tel:${site.phoneEventsTel}`} className="hover:text-gold">{site.phoneEvents}</a> (Events &amp; Catering)
                <br />
                <a href={`mailto:${site.email}`} className="hover:text-gold">{site.email}</a>
              </p>
            </div>
            <div>
              <h2 className="text-gold text-sm uppercase tracking-widest mb-2">Parking</h2>
              <p className="text-muted">{site.parking}</p>
            </div>
            <div>
              <h2 className="text-gold text-sm uppercase tracking-widest mb-2">Getting Here</h2>
              <p className="text-muted">
                From the Strip: a short rideshare or drive north on Las Vegas Blvd / I-15. From
                Harry Reid International Airport: we're directly across the street, minutes from
                the terminals.
              </p>
            </div>
          </div>

          {site.googleMapsEmbedSrc ? (
            <ArchFrame rounded={false} className="mb-6">
              <div className="aspect-video">
                <iframe
                  src={site.googleMapsEmbedSrc}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ArchFrame>
          ) : site.googleMapsUrl ? (
            <SecondaryLink href={site.googleMapsUrl} label="Get Directions" />
          ) : (
            <p className="text-muted text-sm italic">
              {/* TODO(Sharan): add Google Maps share link / embed src */}
              Call {site.phoneMain} for directions.
            </p>
          )}
        </div>

        <div className="space-y-14">
          <div>
            <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Reserve a Table</h2>
            <InquiryForm type="reservation" />
          </div>
          <div>
            <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-5">Send a Message</h2>
            <InquiryForm type="contact" />
          </div>
        </div>
      </section>
    </main>
  );
}

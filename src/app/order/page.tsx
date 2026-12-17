import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { orderUrlWithUtm } from "@/lib/url";
import { CallButton } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Order Indian Food Online — Pickup & Delivery Las Vegas",
  description:
    "Order Pure Indian Cuisine online for pickup or delivery. Best prices ordering direct, or use DoorDash, Uber Eats or Grubhub. Takeout hours 11 AM–9:30 PM daily.",
  alternates: { canonical: `${site.url}/order` },
};

const partners = [
  { name: "DoorDash", url: site.doordashUrl, eventName: "click_order_doordash" as const },
  { name: "Uber Eats", url: site.ubereatsUrl, eventName: "click_order_ubereats" as const },
  ...(site.grubhubUrl ? [{ name: "Grubhub", url: site.grubhubUrl, eventName: "click_order_grubhub" as const }] : []),
];

export default function OrderPage() {
  const trail = buildBreadcrumbs([{ name: "Order Online", path: "/order" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-4">
          Order Indian Food Online — Pickup &amp; Delivery
        </h1>
        <p className="font-montserrat text-muted max-w-2xl mb-10">
          Takeout &amp; delivery: {site.takeoutDeliveryHours.label}.
        </p>

        <a
          href={orderUrlWithUtm(site.orderDirectUrl, "order-page")}
          target="_blank"
          rel="noopener noreferrer"
          className="block border-2 border-gold rounded-sm p-8 bg-ink-2 mb-8 max-w-xl hover:bg-ink transition-colors"
        >
          <h2 className="font-cinzel text-2xl text-gold mb-2">Order Direct</h2>
          <p className="font-montserrat text-ivory">Best prices, no app fees.</p>
        </a>

        <div className="grid sm:grid-cols-2 gap-4 max-w-xl mb-10">
          {partners.map((p) => (
            <a
              key={p.name}
              href={orderUrlWithUtm(p.url, "order-page")}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line rounded-sm p-5 bg-ink-2 hover:border-gold/60 transition-colors font-montserrat text-ivory text-center"
            >
              {p.name}
            </a>
          ))}
        </div>

        <CallButton label="Call to Order" />
      </section>
    </main>
  );
}

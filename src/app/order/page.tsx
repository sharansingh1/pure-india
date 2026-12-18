import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { orderUrlWithUtm } from "@/lib/url";
import { CallButton } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Order Indian Food Online — Pickup & Delivery Las Vegas",
  description:
    "Order Pure Indian Cuisine online for pickup or delivery. Best prices ordering direct, or use DoorDash or Uber Eats. Takeout hours 11 AM–9:30 PM daily.",
  alternates: { canonical: `${site.url}/order` },
};

const partners = [
  { name: "DoorDash", url: site.doordashUrl, eventName: "click_order_doordash" as const },
  { name: "Uber Eats", url: site.ubereatsUrl, eventName: "click_order_ubereats" as const },
  ...(site.grubhubUrl ? [{ name: "Grubhub", url: site.grubhubUrl, eventName: "click_order_grubhub" as const }] : []),
];

// Online only — priced at Clover Direct, not shown on the dine-in menu.
const comboBoxes = [
  { name: "Veg Box", price: "$15.99", description: "Two vegetarian favorites, rice, naan and side salad" },
  { name: "Mixed Box", price: "$16.99", description: "One veg and one non-veg favorite, rice, naan and side salad" },
  { name: "Non-Veg Box", price: "$18.99", description: "Two non-veg favorites, rice, naan and side salad" },
];

export default function OrderPage() {
  const trail = buildBreadcrumbs([{ name: "Order Online", path: "/order" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Pickup & Delivery"
        title="Order Indian Food Online — Pickup & Delivery"
        subtitle={`Takeout & delivery: ${site.takeoutDeliveryHours.label}.`}
      />
      <section className="container mx-auto px-4 pt-10 pb-14">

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

        <h2 className="font-cinzel text-2xl gold-metal-text font-bold mt-14 mb-2">
          To-Go Combo Boxes
        </h2>
        <p className="text-muted font-montserrat text-sm mb-5">
          Online only — priced for Order Direct.
        </p>
        <div className="grid sm:grid-cols-3 gap-4 max-w-2xl font-montserrat">
          {comboBoxes.map((box) => (
            <div key={box.name} className="card-ornate p-4 bg-ink-2">
              <div className="flex justify-between text-ivory">
                <span className="font-medium">{box.name}</span>
                <span className="gold-metal-text font-semibold">{box.price}</span>
              </div>
              <p className="text-muted text-sm mt-1">{box.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

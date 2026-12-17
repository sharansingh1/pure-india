import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { halalItems } from "@/data/menu";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";
import { DishBadges } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Halal Indian Food Las Vegas | Pure Indian Cuisine",
  description:
    "Halal Indian & Mediterranean food in Las Vegas — all meat served is halal, including our daily lunch buffet, grills, curries and Mediterranean kabobs.",
  alternates: { canonical: `${site.url}/halal-indian-food-las-vegas` },
};

const faqs = [
  { q: "Is all the meat at Pure Indian Cuisine halal?", a: "Yes — all meat served is halal." },
  { q: "Is the lunch buffet halal?", a: "Yes, the lunch buffet is halal." },
  { q: "Do you have halal Mediterranean food too?", a: "Yes — our Mediterranean grill, including chicken shawarma and kabobs, is halal." },
];

export default function HalalPage() {
  const trail = buildBreadcrumbs([{ name: "Halal Indian Food", path: "/halal-indian-food-las-vegas" }]);
  const dishes = halalItems();
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-6">
          Halal Indian Food in Las Vegas
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-10">
          All meat served at Pure Indian Cuisine is halal — from our curries and tandoori grills
          to our daily lunch buffet and Mediterranean kabobs.
        </p>

        <h2 className="font-cinzel text-2xl text-ivory mb-5">Halal Dishes on Our Menu</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-10">
          {dishes.map((d) => (
            <div key={d.slug} className="border border-line rounded-sm p-4 bg-ink-2">
              <div className="flex justify-between font-montserrat text-ivory">
                <span>{d.name}</span>
                <span className="text-gold-bright">{d.price}</span>
              </div>
              <div className="mt-1.5">
                <DishBadges {...d} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <OrderButton page="halal-landing" />
          <SecondaryLink href="/buffet" label="Lunch Buffet" />
          <SecondaryLink href="/menu" label="Full Menu" />
        </div>
      </section>
      <FAQSection items={faqs} title="Halal — FAQ" />
    </main>
  );
}

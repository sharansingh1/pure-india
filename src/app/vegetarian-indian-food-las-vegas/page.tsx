import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { vegetarianItems, veganItems } from "@/data/menu";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";
import { DishBadges } from "@/components/ui/Badge";

export const metadata: Metadata = {
  title: "Vegetarian & Vegan Indian Food Las Vegas | Pure Indian Cuisine",
  description:
    "Vegetarian and vegan Indian food in Las Vegas — dal, paneer, chana masala and more, plus vegetarian options on our daily lunch buffet.",
  alternates: { canonical: `${site.url}/vegetarian-indian-food-las-vegas` },
};

const faqs = [
  { q: "Do you have vegan options?", a: "Yes — several dishes are vegan, marked with a Vegan badge on the menu." },
  { q: "Is the lunch buffet vegetarian-friendly?", a: "Yes — the buffet includes a rotating selection of vegetarian dishes daily." },
  { q: "Can vegetarian dishes be made vegan?", a: "Some can — ask your server, since dairy (like ghee or paneer) is used in many traditional preparations." },
];

export default function VegetarianPage() {
  const trail = buildBreadcrumbs([{ name: "Vegetarian Indian Food", path: "/vegetarian-indian-food-las-vegas" }]);
  const veg = vegetarianItems();
  const vegan = veganItems();
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-6">
          Vegetarian &amp; Vegan Indian Food in Las Vegas
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-10">
          We offer an extensive selection of vegetarian dishes and {vegan.length} marked vegan
          options, plus a vegetarian selection on our daily lunch buffet.
        </p>

        <h2 className="font-cinzel text-2xl text-ivory mb-5">Vegetarian Dishes</h2>
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {veg.map((d) => (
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
          <OrderButton page="vegetarian-landing" />
          <SecondaryLink href="/buffet" label="Lunch Buffet" />
          <SecondaryLink href="/menu" label="Full Menu" />
        </div>
      </section>
      <FAQSection items={faqs} title="Vegetarian & Vegan — FAQ" />
    </main>
  );
}

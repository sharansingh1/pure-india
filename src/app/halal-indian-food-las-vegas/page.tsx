import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "Halal Options — Indian Food Las Vegas | Pure Indian Cuisine",
  description:
    "Halal options on our Indian menu in Las Vegas, including our daily lunch buffet. Pork is prepared separately for guests who prefer to avoid it.",
  alternates: { canonical: `${site.url}/halal-indian-food-las-vegas` },
};

const faqs = [
  { q: "Do you offer halal options?", a: site.halalNote },
  { q: "Is the lunch buffet halal?", a: "The lunch buffet includes halal options." },
  { q: "Is pork kept separate from halal dishes?", a: "Yes — pork is prepared separately for guests who prefer to avoid it." },
];

export default function HalalPage() {
  const trail = buildBreadcrumbs([{ name: "Halal Options", path: "/halal-indian-food-las-vegas" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Halal Options"
        title="Halal Options — Indian Food in Las Vegas"
        subtitle={site.halalNote}
      />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-10">
          We offer halal options across our Indian menu, including our daily lunch buffet. Pork
          is prepared separately for guests who prefer to avoid it — ask your server if you have
          questions about a specific dish.
        </p>

        <div className="flex flex-wrap gap-4 mb-14">
          <OrderButton page="halal-landing" />
          <SecondaryLink href="/buffet" label="Lunch Buffet" />
          <SecondaryLink href="/menu" label="Full Menu" />
        </div>
      </section>
      <FAQSection items={faqs} title="Halal Options — FAQ" />
    </main>
  );
}

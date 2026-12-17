import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { mediterraneanItems } from "@/data/menu";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";
import { DishBadges } from "@/components/ui/Badge";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Mediterranean Grill Las Vegas | Kabobs, Shawarma & Falafel",
  description:
    "Mediterranean grill in Las Vegas — chicken & lamb kabobs, chicken shawarma, falafel, hummus and Greek salad, served alongside our Indian menu. Halal.",
  alternates: { canonical: `${site.url}/mediterranean-grill-las-vegas` },
};

const faqs = [
  { q: "Is the Mediterranean grill halal?", a: "Yes — our kabobs and shawarma are halal." },
  { q: "Do kabobs come with sides?", a: "Yes — kabob platters are served with rice, naan and salad." },
  { q: "Do you have vegetarian Mediterranean options?", a: "Yes — falafel, hummus, Greek salad and a veggie kabob are all vegetarian." },
];

export default function MediterraneanPage() {
  const trail = buildBreadcrumbs([{ name: "Mediterranean Grill", path: "/mediterranean-grill-las-vegas" }]);
  const dishes = mediterraneanItems();
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-6">
          Mediterranean Grill in Las Vegas
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-8">
          Alongside our Indian menu, we serve a Mediterranean grill — chicken and lamb kabobs,
          chicken shawarma, falafel, hummus and Greek salad.
        </p>

        <div className="relative aspect-video arch-frame max-w-2xl mb-10">
          <Image
            src={media.mediterranean["chicken-shawarma-platter"].src}
            alt={media.mediterranean["chicken-shawarma-platter"].alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          {dishes.map((d) => (
            <div key={d.slug} className="border border-line rounded-sm p-4 bg-ink-2">
              <div className="flex justify-between font-montserrat text-ivory">
                <span>{d.name}</span>
                <span className="text-gold-bright">{d.price}</span>
              </div>
              {d.description && <p className="text-muted text-sm font-montserrat mt-1">{d.description}</p>}
              <div className="mt-1.5">
                <DishBadges {...d} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <OrderButton page="mediterranean-landing" />
          <SecondaryLink href="/menu#mediterranean" label="Full Menu" />
        </div>
      </section>
      <FAQSection items={faqs} title="Mediterranean Grill — FAQ" />
    </main>
  );
}

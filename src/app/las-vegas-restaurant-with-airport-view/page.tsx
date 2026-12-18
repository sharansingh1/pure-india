import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { CallButton, SecondaryLink } from "@/components/ui/CTAButtons";
import ArchFrame from "@/components/ornaments/ArchFrame";

export const metadata: Metadata = {
  title: "Las Vegas Restaurant With Airport View | Pure Indian Cuisine",
  description:
    "Watch planes take off and land at Harry Reid International Airport while you dine, with the Strip skyline beyond. Floor-to-ceiling windows, day or night.",
  alternates: { canonical: `${site.url}/las-vegas-restaurant-with-airport-view` },
};

const faqs = [
  { q: "Can I really watch planes land while I eat?", a: "Yes — our floor-to-ceiling windows look directly across the street at Harry Reid International Airport, with planes taking off and landing right in front of you." },
  { q: "Is the view better during the day or at night?", a: "Both — daytime gives you clear plane-spotting, and at night the Strip skyline lights up behind the runway." },
  { q: "Where should I sit for the best view?", a: "Ask your server for a window table — most of the dining room looks out toward the runway and Strip." },
  { q: "Is this a good spot for a group dinner with a view?", a: "Yes — ask about a private booking of the restaurant for group dinners with runway and Strip views as the backdrop." },
];

export default function AirportViewPage() {
  const trail = buildBreadcrumbs([
    { name: "Restaurant With Airport View", path: "/las-vegas-restaurant-with-airport-view" },
  ]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Runway & Strip Views"
        title="A Las Vegas Restaurant With an Airport View"
        subtitle={site.view}
      />
      <section className="container mx-auto px-4 pt-10 pb-14">
        <div className="grid sm:grid-cols-2 gap-6 mb-10">
          <ArchFrame>
            <div className="relative aspect-[4/3]">
              <Image src={media.viewDay.src} alt={media.viewDay.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </ArchFrame>
          <ArchFrame>
            <div className="relative aspect-[4/3]">
              <Image src={media.viewNight.src} alt={media.viewNight.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>
          </ArchFrame>
        </div>

        <div className="flex flex-wrap gap-4 mb-14">
          <CallButton label="Reserve a Table" />
          <SecondaryLink href="/private-events" label="Plan a Group Dinner" />
        </div>
      </section>
      <FAQSection items={faqs} title="The View — FAQ" />
    </main>
  );
}

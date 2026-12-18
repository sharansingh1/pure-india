import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { OrderButton, CallButton, SecondaryLink } from "@/components/ui/CTAButtons";
import { site } from "@/config/site";
import { media } from "@/config/media";
import ArchFrame from "@/components/ornaments/ArchFrame";
import GoldSeal from "@/components/ornaments/GoldSeal";
import Eyebrow from "@/components/ornaments/Eyebrow";

export const metadata: Metadata = {
  title: "Indian Lunch Buffet Las Vegas | Daily 11–3",
  description:
    `Indian lunch buffet in Las Vegas, every day 11 AM–3 PM. $${site.lunchBuffet.adultPrice} adults, $${site.lunchBuffet.kidsPrice} kids 5–12, under 5 free. Halal options, rotating curries, tandoori, biryani & naan.`,
  alternates: { canonical: `${site.url}/buffet` },
  openGraph: { images: [{ url: media.buffet.spread.src, width: 1200, height: 630, alt: media.buffet.spread.alt }] },
};

const buffetFaqs = [
  {
    q: "How much is the lunch buffet?",
    a: `The lunch buffet is $${site.lunchBuffet.adultPrice} for adults and $${site.lunchBuffet.kidsPrice} for kids ${site.lunchBuffet.kidsAges}. Children under 5 eat free.`,
  },
  {
    q: "What time is the buffet served?",
    a: `${site.lunchBuffet.days} from ${site.lunchBuffet.time}.`,
  },
  {
    q: "Is the buffet halal?",
    a: "We offer halal options on the buffet, and there are vegetarian dishes rotated in daily.",
  },
  {
    q: "Do I need a reservation for the buffet?",
    a: "No reservation is needed for the lunch buffet. Groups of 10 or more, please call ahead.",
  },
];

export default function BuffetPage() {
  const trail = buildBreadcrumbs([{ name: "Lunch Buffet", path: "/buffet" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Daily 11 AM – 3 PM"
        title="Indian Lunch Buffet in Las Vegas — Daily 11 AM–3 PM"
        subtitle="Halal options available. Rotating curries, tandoori, biryani and fresh naan."
      />
      <section className="container mx-auto px-4 pt-10 pb-10">
        <ArchFrame className="max-w-2xl mb-10">
          <div className="relative aspect-video">
            <Image
              src={media.buffet.spread.src}
              alt={media.buffet.spread.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 672px"
            />
          </div>
        </ArchFrame>

        <div className="relative border border-gold/25 rounded-sm px-6 py-10 bg-ink-2 max-w-2xl mb-10">
          <div className="flex flex-wrap items-center justify-center gap-10">
            <div className="text-center">
              <div className="gold-metal-text-shimmer font-cinzel text-5xl sm:text-6xl font-bold leading-none">
                ${site.lunchBuffet.adultPrice}
              </div>
              <p className="text-muted font-montserrat text-xs uppercase tracking-widest mt-2">Adult</p>
            </div>
            <GoldSeal size={84}>
              <span className="font-cinzel font-bold text-lg leading-none">
                ${site.lunchBuffet.kidsPrice}
              </span>
              <span className="text-[9px] uppercase tracking-wide font-montserrat">
                Kids {site.lunchBuffet.kidsAges}
              </span>
            </GoldSeal>
            <GoldSeal size={72}>
              <span className="font-cinzel font-bold text-base leading-none">Free</span>
              <span className="text-[9px] uppercase tracking-wide font-montserrat">Under 5</span>
            </GoldSeal>
          </div>
        </div>

        <Eyebrow className="justify-start mb-2">Rotates Daily</Eyebrow>
        <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-3">
          What's Typically On It
        </h2>
        <p className="font-montserrat text-muted max-w-2xl mb-8">
          Rotating curries, tandoori favorites, biryani, vegetarian dishes, fresh naan,
          salads &amp; raita, and desserts — it rotates daily.
        </p>

        <p className="font-montserrat text-muted max-w-2xl mb-8">
          No reservation needed. Groups of 10+, please call ahead.
        </p>

        <div className="flex flex-wrap gap-4">
          <SecondaryLink href="/contact" label="Get Directions" />
          <CallButton />
          <OrderButton page="buffet" label="Order Online (Takeout)" />
        </div>
      </section>

      <FAQSection items={buffetFaqs} title="Lunch Buffet FAQ" />
    </main>
  );
}

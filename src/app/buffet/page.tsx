import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { OrderButton, CallButton, SecondaryLink } from "@/components/ui/CTAButtons";
import { site } from "@/config/site";
import { media } from "@/config/media";

export const metadata: Metadata = {
  title: "Indian Lunch Buffet Las Vegas | Daily 11–3",
  description:
    "Indian lunch buffet in Las Vegas, every day 11 AM–3 PM. $17.99 adults, $9.99 kids 5–12, under 5 free. Halal, rotating curries, tandoori, biryani & naan.",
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
    a: "Yes — all meat on the buffet is halal, and there are vegetarian dishes rotated in daily.",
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
      <section className="container mx-auto px-4 pb-10">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-4">
          Indian Lunch Buffet in Las Vegas — Daily 11 AM–3 PM
        </h1>
        <p className="font-montserrat text-ivory/90 max-w-2xl mb-6">
          Our lunch buffet runs {site.lunchBuffet.days.toLowerCase()} from {site.lunchBuffet.time}.
          ${site.lunchBuffet.adultPrice} for adults, ${site.lunchBuffet.kidsPrice} for kids{" "}
          {site.lunchBuffet.kidsAges}, and under 5 eat free. All meat is halal.
        </p>

        <div className="relative aspect-video arch-frame max-w-2xl mb-8">
          <Image
            src={media.buffet.spread.src}
            alt={media.buffet.spread.alt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 672px"
          />
        </div>

        <div className="grid sm:grid-cols-3 gap-4 max-w-2xl mb-10 font-montserrat">
          <div className="border border-line rounded-sm p-5 text-center bg-ink-2">
            <p className="text-gold text-2xl font-cinzel">${site.lunchBuffet.adultPrice}</p>
            <p className="text-muted text-sm mt-1">Adult</p>
          </div>
          <div className="border border-line rounded-sm p-5 text-center bg-ink-2">
            <p className="text-gold text-2xl font-cinzel">${site.lunchBuffet.kidsPrice}</p>
            <p className="text-muted text-sm mt-1">Kids {site.lunchBuffet.kidsAges}</p>
          </div>
          <div className="border border-line rounded-sm p-5 text-center bg-ink-2">
            <p className="text-gold text-2xl font-cinzel">{site.lunchBuffet.under5}</p>
            <p className="text-muted text-sm mt-1">Under 5</p>
          </div>
        </div>

        <h2 className="font-cinzel text-2xl text-ivory mb-3">What's Typically On It</h2>
        <p className="font-montserrat text-muted max-w-2xl mb-8">
          Rotating curries, tandoori favorites, biryani, vegetarian dishes, fresh naan,
          salads &amp; raita, desserts, and Mediterranean favorites — it rotates daily.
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

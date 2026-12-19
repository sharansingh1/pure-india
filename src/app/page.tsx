import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SignatureDishes from "@/components/SignatureDishes";
import FAQSection from "@/components/FAQSection";
import ReviewsSection from "@/components/ReviewsSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import { OrderButton, SecondaryLink, CallButton } from "@/components/ui/CTAButtons";
import ImageCard from "@/components/ui/ImageCard";
import Section from "@/components/ui/Section";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { homeFaqItems } from "@/data/faq";
import { restaurantSchema } from "@/lib/schema";
import ArchFrame from "@/components/ornaments/ArchFrame";
import Eyebrow from "@/components/ornaments/Eyebrow";
import SectionDivider from "@/components/ornaments/SectionDivider";
import GoldSeal from "@/components/ornaments/GoldSeal";
import PlaneSilhouette from "@/components/ornaments/PlaneSilhouette";

export const metadata: Metadata = {
  title: "Indian Restaurant Las Vegas | Airport View",
  description:
    "Indian restaurant across from Harry Reid Airport. Daily lunch buffet, halal options, full bar, banquet hall for 470 and a private lounge. Order online.",
  alternates: { canonical: site.url },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-ink">
      <Hero />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebSite",
            url: site.url,
            name: site.name,
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema()) }}
      />

      {/* Three quick paths */}
      <Section variant="ink">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          <ImageCard
            href="/buffet"
            title="Lunch Buffet"
            desc={`${site.lunchBuffet.time}, daily`}
            imageSrc={media.buffet.spread.src}
            imageAlt={media.buffet.spread.alt}
            index={0}
          />
          <ImageCard
            href="/order"
            title="Order for Pickup/Delivery"
            desc="Best prices ordering direct"
            imageSrc={media.dishes["classic-butter-chicken"].src}
            imageAlt={media.dishes["classic-butter-chicken"].alt}
            index={1}
          />
          <ImageCard
            href="/private-events"
            title="Host an Event"
            desc="Banquet hall, lounge & catering"
            imageSrc={media.banquet.gallery[0].src}
            imageAlt={media.banquet.gallery[0].alt}
            index={2}
          />
        </div>
      </Section>

      {/* Lunch buffet band */}
      <Section variant="burgundy">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <Eyebrow className="mb-4">Daily Lunch Buffet</Eyebrow>
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory mb-8">
            Lunch Buffet, Every Day {site.lunchBuffet.time}
          </h2>

          <div className="relative border border-gold/30 rounded-sm px-8 py-10 bg-black/20 mb-8">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-burgundy-deep px-4">
              <SectionDivider />
            </span>
            <div className="flex flex-wrap items-center justify-center gap-10">
              <div>
                <div className="gold-metal-text-shimmer font-cinzel text-6xl md:text-7xl font-bold leading-none">
                  ${site.lunchBuffet.adultPrice}
                </div>
                <p className="text-ivory/70 font-montserrat text-xs uppercase tracking-widest mt-2">
                  Adult
                </p>
              </div>
              <GoldSeal size={88}>
                <span className="font-cinzel font-bold text-xl leading-none">
                  ${site.lunchBuffet.kidsPrice}
                </span>
                <span className="text-[9px] uppercase tracking-wide font-montserrat">
                  Kids {site.lunchBuffet.kidsAges}
                </span>
              </GoldSeal>
              <GoldSeal size={76}>
                <span className="font-cinzel font-bold text-base leading-none">Free</span>
                <span className="text-[9px] uppercase tracking-wide font-montserrat">Under 5</span>
              </GoldSeal>
            </div>
          </div>

          <p className="text-ivory/80 font-montserrat mb-8">
            Rotating curries, tandoori, biryani, fresh naan and desserts — rotates daily.
          </p>
          <SecondaryLink href="/buffet" label="See the Buffet" />
        </div>
      </Section>

      <SignatureDishes />

      {/* The View */}
      <Section variant="ink">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <ArchFrame className="max-w-md mx-auto">
              <div className="relative aspect-[4/3]">
                <Image
                  src={media.viewNight.src}
                  alt={media.viewNight.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <PlaneSilhouette className="top-[30%] left-0" />
              </div>
            </ArchFrame>
          </div>
          <div className="order-1 md:order-2">
            <Eyebrow className="mb-3 justify-start">The View</Eyebrow>
            <h2 className="font-cinzel text-3xl md:text-4xl gold-metal-text font-bold mb-4">
              Runway on One Side, the Strip on the Other
            </h2>
            <p className="text-muted font-montserrat leading-relaxed mb-6">{site.view}</p>
            <div className="flex flex-wrap gap-4">
              <CallButton label="Reserve a Table" />
              <SecondaryLink href="/private-events" label="Plan a Group Dinner" />
            </div>
          </div>
        </div>
      </Section>

      {/* Events teaser */}
      <Section variant="ink">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Eyebrow className="mb-3">Private Events</Eyebrow>
            <h2 className="font-cinzel text-3xl md:text-4xl gold-metal-text font-bold">
              Celebrate in Royal Style
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <ImageCard
              href="/royal-banquet-hall"
              title="Royal Banquet Hall"
              desc={`${site.spaces.royalBanquetHall.capacity} guests · ${site.spaces.royalBanquetHall.size} · stage · full bar`}
              imageSrc={media.banquet.gallery[0].src}
              imageAlt={media.banquet.gallery[0].alt}
              index={0}
            />
            <ImageCard
              href="/lounge"
              title="The Royal Lounge"
              desc={`${site.spaces.royalLounge.capacity} guests · private · Strip views`}
              imageSrc={media.lounge.gallerySafe[0].src}
              imageAlt={media.lounge.gallerySafe[0].alt}
              index={1}
            />
            <ImageCard
              href="/private-events"
              title="Restaurant Buyout"
              desc="Runway & Strip views · full bar · buffet service available"
              imageSrc={media.viewNight.src}
              imageAlt={media.viewNight.alt}
              index={2}
            />
          </div>
        </div>
      </Section>

      {/* Catering teaser */}
      <Section variant="burgundy">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <Eyebrow className="mb-4">Custom Catering</Eyebrow>
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory mb-4">Catering</h2>
          <p className="text-ivory/80 font-montserrat mb-8">
            Custom Indian catering for weddings, offices and parties — halal options and
            vegetarian-friendly, with menus built around your event.
          </p>
          <SecondaryLink href="/catering" label="Get a Catering Quote" />
        </div>
      </Section>

      {/* Why guests come back */}
      <Section variant="ink">
        <div className="container mx-auto px-4">
          <h2 className="font-cinzel text-3xl md:text-4xl gold-metal-text font-bold text-center mb-5">
            Why Guests Come Back
          </h2>
          <p className="font-accent text-xl md:text-2xl text-gold-bright text-center max-w-2xl mx-auto mb-10">
            It's the flavor — bold spices, fresh tandoori, and recipes made the way they're meant
            to be. That's what keeps guests coming back for more.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
            {[
              "Halal options",
              "Vegetarian & vegan options",
              "Full bar",
              "Free Wi-Fi",
              "Free parking",
              "TVs for the game",
            ].map((item) => (
              <div
                key={item}
                className="font-montserrat text-ivory border border-line rounded-sm py-4 px-2 bg-ink-2"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <ReviewsSection />

      {/* Gallery teaser */}
      <Section variant="ink-jali">
        <div className="container mx-auto px-4">
          <div className="text-center mb-10">
            <Eyebrow className="mb-3">See It For Yourself</Eyebrow>
            <h2 className="font-cinzel text-3xl md:text-4xl gold-metal-text font-bold">Gallery</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { src: media.dishes["classic-butter-chicken"].src, alt: media.dishes["classic-butter-chicken"].alt },
              { src: media.buffet.spread.src, alt: media.buffet.spread.alt },
              { src: media.banquet.gallery[0].src, alt: media.banquet.gallery[0].alt },
              { src: media.viewNight.src, alt: media.viewNight.alt },
            ].map((img, i) => (
              <Link
                key={i}
                href="/gallery"
                className="card-ornate relative aspect-square overflow-hidden block"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </Link>
            ))}
          </div>
          <div className="text-center">
            <SecondaryLink href="/gallery" label="See Full Gallery" />
          </div>
        </div>
      </Section>

      {/* Visit */}
      <Section variant="ink-jali">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <Eyebrow className="mb-3 justify-start">Visit Us</Eyebrow>
            <h2 className="font-cinzel text-3xl gold-metal-text font-bold mb-4">Visit</h2>
            <p className="font-montserrat text-muted leading-relaxed">
              {site.legalAddress}
              <br />
              {site.floor}
              <br />
              Open {site.hours.label}
              <br />
              {site.parking}
            </p>
          </div>
          <div className="flex items-center justify-start md:justify-end gap-4">
            <SecondaryLink href="/contact" label="Directions & Hours" />
          </div>
        </div>
      </Section>

      <FAQSection items={homeFaqItems} title="Common Questions" />

      {/* Rewards signup */}
      <Section variant="ink">
        <div className="container mx-auto px-4 text-center">
          <Eyebrow className="mb-3">Rewards</Eyebrow>
          <h2 className="font-cinzel text-3xl gold-metal-text font-bold mb-3">Join Our Rewards Program</h2>
          <p className="text-muted font-montserrat mb-8">
            Sign up with your email or phone and earn rewards on future visits.
          </p>
          <NewsletterSignup />
        </div>
      </Section>
    </main>
  );
}

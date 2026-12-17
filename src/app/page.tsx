import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import SignatureDishes from "@/components/SignatureDishes";
import FAQSection from "@/components/FAQSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import { OrderButton, SecondaryLink, CallButton } from "@/components/ui/CTAButtons";
import { site } from "@/config/site";
import { media } from "@/config/media";
import { homeFaqItems } from "@/data/faq";
import { restaurantSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Indian & Mediterranean Restaurant Las Vegas | Airport View",
  description:
    "Halal Indian & Mediterranean restaurant across from Harry Reid Airport. Daily lunch buffet, full bar, banquet hall for 470 and a private lounge. Order online.",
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
      <section className="py-16 bg-ink">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            { title: "Lunch Buffet", desc: `${site.lunchBuffet.time}, daily`, href: "/buffet" },
            { title: "Order for Pickup/Delivery", desc: "Best prices ordering direct", href: "/order" },
            { title: "Host an Event", desc: "Banquet hall, lounge & catering", href: "/private-events" },
          ].map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className="group border border-line rounded-sm p-8 text-center hover:border-gold/60 transition-colors bg-ink-2"
            >
              <h3 className="font-cinzel text-xl text-ivory group-hover:text-gold transition-colors">
                {c.title}
              </h3>
              <p className="text-muted font-montserrat mt-2">{c.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Lunch buffet band */}
      <section className="py-16 bg-burgundy-deep">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory mb-4">Lunch Buffet</h2>
          <p className="font-accent text-xl text-gold-bright mb-6">
            Lunch Buffet, every day {site.lunchBuffet.time}. ${site.lunchBuffet.adultPrice}. Kids{" "}
            {site.lunchBuffet.kidsAges} ${site.lunchBuffet.kidsPrice}. Under 5 eat free.
          </p>
          <p className="text-ivory/80 font-montserrat mb-8">
            Rotating curries, tandoori, biryani, fresh naan, desserts and Mediterranean favorites —
            rotates daily.
          </p>
          <SecondaryLink href="/buffet" label="See the Buffet" />
        </div>
      </section>

      <SignatureDishes />

      {/* The View */}
      <section className="py-20 bg-ink">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div className="relative aspect-[4/3] arch-frame order-2 md:order-1">
            <Image
              src={media.viewNight.src}
              alt={media.viewNight.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="text-gold text-xs tracking-[0.3em] uppercase mb-3 font-montserrat">
              The View
            </p>
            <h2 className="font-cinzel text-3xl md:text-4xl text-ivory mb-4">
              Runway on One Side, the Strip on the Other
            </h2>
            <p className="text-muted font-montserrat leading-relaxed mb-6">{site.view}</p>
            <div className="flex flex-wrap gap-4">
              <CallButton label="Reserve a Table" />
              <SecondaryLink href="/private-events" label="Plan a Group Dinner" />
            </div>
          </div>
        </div>
      </section>

      {/* Indian + Mediterranean split */}
      <section className="py-20 bg-ink-2">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory mb-10">
            Indian &amp; Mediterranean, Under One Roof
          </h2>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link href="/menu#non-veg-curry" className="border border-line rounded-sm p-8 hover:border-gold/60 transition-colors bg-ink">
              <h3 className="font-cinzel text-xl text-gold mb-2">Indian</h3>
              <p className="text-muted font-montserrat">
                Butter chicken, tandoori, biryani and fresh naan from our tandoor.
              </p>
            </Link>
            <Link href="/mediterranean-grill-las-vegas" className="border border-line rounded-sm p-8 hover:border-gold/60 transition-colors bg-ink">
              <h3 className="font-cinzel text-xl text-gold mb-2">Mediterranean</h3>
              <p className="text-muted font-montserrat">
                Kabobs, chicken shawarma, falafel, hummus and Greek salad.
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Events teaser */}
      <section className="py-20 bg-ink">
        <div className="container mx-auto px-4">
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory text-center mb-10">
            Private Events &amp; Celebrations
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link href="/royal-banquet-hall" className="border border-line rounded-sm p-8 bg-ink-2 hover:border-gold/60 transition-colors">
              <h3 className="font-cinzel text-lg text-gold mb-2">Royal Banquet Hall</h3>
              <p className="text-muted font-montserrat text-sm">
                {site.spaces.royalBanquetHall.capacity} guests · {site.spaces.royalBanquetHall.size} · stage · full bar
              </p>
            </Link>
            <Link href="/lounge" className="border border-line rounded-sm p-8 bg-ink-2 hover:border-gold/60 transition-colors">
              <h3 className="font-cinzel text-lg text-gold mb-2">The Royal Lounge</h3>
              <p className="text-muted font-montserrat text-sm">
                {site.spaces.royalLounge.capacity} guests · private · Strip views
              </p>
            </Link>
            <Link href="/private-events" className="border border-line rounded-sm p-8 bg-ink-2 hover:border-gold/60 transition-colors">
              <h3 className="font-cinzel text-lg text-gold mb-2">Restaurant Buyout</h3>
              <p className="text-muted font-montserrat text-sm">
                Runway &amp; Strip views · full bar · buffet service available
              </p>
            </Link>
          </div>
        </div>
      </section>

      {/* Catering teaser */}
      <section className="py-20 bg-burgundy-deep">
        <div className="container mx-auto px-4 text-center max-w-2xl">
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory mb-4">Catering</h2>
          <p className="text-ivory/80 font-montserrat mb-8">
            Custom Indian catering for weddings, offices and parties — halal and vegetarian-friendly,
            with menus built around your event.
          </p>
          <SecondaryLink href="/catering" label="Get a Catering Quote" />
        </div>
      </section>

      {/* Why guests come back */}
      <section className="py-20 bg-ink">
        <div className="container mx-auto px-4">
          <h2 className="font-cinzel text-3xl md:text-4xl text-ivory text-center mb-10">
            Why Guests Come Back
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-3xl mx-auto text-center">
            {[
              "Halal",
              "Vegetarian & vegan options",
              "Full bar",
              "Free Wi-Fi",
              "Free parking",
              "TVs for the game",
            ].map((item) => (
              <div key={item} className="font-montserrat text-ivory">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews — hidden until Sharan provides quotes */}
      {/* TODO(Sharan): add 3 real Google review quotes (first name + date) to show this section */}

      {/* Visit */}
      <section className="py-20 bg-ink-2">
        <div className="container mx-auto px-4 grid md:grid-cols-2 gap-10">
          <div>
            <h2 className="font-cinzel text-3xl text-ivory mb-4">Visit</h2>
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
      </section>

      <FAQSection items={homeFaqItems} title="Common Questions" />

      {/* Stay in the loop */}
      <section className="py-20 bg-ink text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-cinzel text-3xl text-ivory mb-3">Stay in the Loop</h2>
          <p className="text-muted font-montserrat mb-8">
            Get buffet updates, events and new dishes.
          </p>
          <NewsletterSignup />
        </div>
      </section>
    </main>
  );
}

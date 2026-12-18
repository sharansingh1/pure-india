import { Metadata } from "next";
import Image from "next/image";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";
import { media } from "@/config/media";
import ArchFrame from "@/components/ornaments/ArchFrame";

export const metadata: Metadata = {
  title: "Our Story — Pure Indian Cuisine Las Vegas",
  description:
    "Pure Indian Cuisine is under new ownership since December 2025, serving Indian & Mediterranean food with runway views across from Harry Reid Airport.",
  alternates: { canonical: `${site.url}/about` },
};

export default function AboutPage() {
  const trail = buildBreadcrumbs([{ name: "Our Story", path: "/about" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Under New Ownership Since December 2025" title="Our Story" />
      <section className="container mx-auto px-4 pt-10 pb-14 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <div className="font-montserrat text-ivory/90 space-y-4">
            <p>
              Pure Indian Cuisine has served Las Vegas for years at {site.legalAddress}. {site.ownershipNote} —
              the current owners reopened the restaurant on December 14, 2025, bringing a renewed
              focus on authentic Indian and Mediterranean food, hospitality, and the restaurant's
              singular view of Harry Reid International Airport and the Las Vegas Strip.
            </p>
            <p>
              Every dish is halal, and we keep an extensive selection of vegetarian and vegan
              options on the menu. Our dining room's floor-to-ceiling windows put guests
              face-to-face with planes taking off and landing, with the Strip skyline rising
              behind the runway — a view we built the whole space around.
            </p>
            <p>
              Beyond the restaurant, the Royal Banquet Hall and Royal Lounge host everything from
              weddings and sangeet nights to corporate dinners and birthday parties, all backed by
              our in-house catering.
            </p>
          </div>
        </div>
        <ArchFrame>
          <div className="relative aspect-[4/3]">
            <Image
              src={media.diningRoom[0].src}
              alt={media.diningRoom[0].alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </ArchFrame>
      </section>

      {/* Team/chef: hidden until real photos exist — TODO(Sharan) */}
      {media.team.chef && (
        <section className="container mx-auto px-4 pb-14">
          <h2 className="font-cinzel text-2xl gold-metal-text font-bold mb-6">Our Team</h2>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: site.name,
            url: site.url,
            foundingDate: site.reopenedDate,
            sameAs: [site.social.instagram, site.social.facebook, site.social.tiktok].filter(Boolean),
          }),
        }}
      />
    </main>
  );
}

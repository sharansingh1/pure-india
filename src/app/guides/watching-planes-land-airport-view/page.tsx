import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { articleSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { CallButton, SecondaryLink } from "@/components/ui/CTAButtons";

const PATH = "/guides/watching-planes-land-airport-view";
const DATE = "2026-12-16";

export const metadata: Metadata = {
  title: "Watching Planes Land at Harry Reid While You Eat",
  description: "Our dining room sits directly across from Harry Reid International Airport — here's what to know about the view.",
  alternates: { canonical: `${site.url}${PATH}` },
};

export default function Guide2() {
  const trail = buildBreadcrumbs([{ name: "Guides", path: "/guides" }, { name: "Watching Planes Land", path: PATH }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Guide" title="Watching Planes Land at Harry Reid While You Eat" />
      <article className="container mx-auto px-4 pt-10 pb-14 max-w-2xl">
        <p className="font-montserrat text-ivory/90 mb-4">
          <em>Short answer:</em> our dining room's floor-to-ceiling windows look directly across
          the street at Harry Reid International Airport, so you can watch planes take off and
          land while you eat, with the Strip skyline beyond.
        </p>
        <div className="font-montserrat text-muted space-y-4">
          <p>
            The view works any time of day. During the day, you'll see planes clearly against the
            sky and mountains; at night, the runway lights and the Strip skyline light up together
            behind the glass.
          </p>
          <p>
            {/* TODO(Sharan): confirm best times to visit for plane traffic */}
            Best times to catch frequent takeoffs and landings are still being confirmed — ask
            your server when you visit, or just watch during your meal; flights come and go
            throughout the day.
          </p>
          <p>
            Ask for a window table when you arrive, and consider a private booking of the
            restaurant if you want the whole group facing the runway for a special occasion.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 mt-10">
          <CallButton label="Reserve a Table" />
          <SecondaryLink href="/las-vegas-restaurant-with-airport-view" label="More About the View" />
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({
        title: "Watching Planes Land at Harry Reid While You Eat",
        description: "Our dining room sits directly across from Harry Reid International Airport.",
        path: PATH,
        datePublished: DATE,
      })) }} />
    </main>
  );
}

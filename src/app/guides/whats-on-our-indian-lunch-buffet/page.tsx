import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { articleSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";

const PATH = "/guides/whats-on-our-indian-lunch-buffet";
const DATE = "2026-12-16";

export const metadata: Metadata = {
  title: "What's on Our Indian Lunch Buffet",
  description: `Our lunch buffet runs ${site.lunchBuffet.days.toLowerCase()} ${site.lunchBuffet.time}. Here's what's typically on it.`,
  alternates: { canonical: `${site.url}${PATH}` },
};

export default function Guide3() {
  const trail = buildBreadcrumbs([{ name: "Guides", path: "/guides" }, { name: "What's on the Buffet", path: PATH }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <article className="container mx-auto px-4 pb-14 max-w-2xl">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-6">
          What's on Our Indian Lunch Buffet
        </h1>
        <p className="font-montserrat text-ivory/90 mb-4">
          <em>Short answer:</em> rotating curries, tandoori favorites, biryani, vegetarian dishes,
          fresh naan, salads &amp; raita, desserts and Mediterranean favorites — served{" "}
          {site.lunchBuffet.days.toLowerCase()} {site.lunchBuffet.time} for ${site.lunchBuffet.adultPrice}{" "}
          (kids {site.lunchBuffet.kidsAges} ${site.lunchBuffet.kidsPrice}, under 5 free).
        </p>
        <div className="font-montserrat text-muted space-y-4">
          <p>
            Since the buffet rotates daily, you won't see the exact same spread every visit — but
            you can always expect a mix of chicken and vegetarian curries, a tandoori item, rice
            or biryani, fresh naan baked throughout service, and a dessert selection.
          </p>
          <p>
            All of it is halal. If you're vegetarian, there's always a rotating vegetarian
            selection; ask your server which dishes are vegan that day.
          </p>
          <p>No reservation is needed — groups of 10 or more should call ahead.</p>
        </div>
        <div className="flex flex-wrap gap-4 mt-10">
          <OrderButton page="guide-buffet" />
          <SecondaryLink href="/buffet" label="Lunch Buffet Details" />
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({
        title: "What's on Our Indian Lunch Buffet",
        description: "What's typically on our rotating lunch buffet.",
        path: PATH,
        datePublished: DATE,
      })) }} />
    </main>
  );
}

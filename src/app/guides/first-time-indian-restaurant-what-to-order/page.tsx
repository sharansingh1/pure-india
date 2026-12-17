import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { articleSchema } from "@/lib/schema";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";

const PATH = "/guides/first-time-indian-restaurant-what-to-order";
const DATE = "2026-12-16";

export const metadata: Metadata = {
  title: "First Time at an Indian Restaurant? What to Order",
  description: "New to Indian food? Here's what to order at Pure Indian Cuisine, from mild curries to tandoori favorites.",
  alternates: { canonical: `${site.url}${PATH}` },
};

export default function Guide1() {
  const trail = buildBreadcrumbs([{ name: "Guides", path: "/guides" }, { name: "What to Order", path: PATH }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <article className="container mx-auto px-4 pb-14 max-w-2xl">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-6">
          First Time at an Indian Restaurant? What to Order
        </h1>
        <p className="font-montserrat text-ivory/90 mb-4">
          <em>Short answer:</em> start with butter chicken or chicken tikka masala if you want a
          mild, creamy curry; try chana masala or dal tadka for a vegetarian dish; and add garlic
          naan and mango lassi to round things out.
        </p>
        <div className="font-montserrat text-muted space-y-4">
          <p>
            Butter chicken and chicken tikka masala are both tomato-cream based and approachable
            for first-timers — rich, a little sweet, and not spicy. If you'd rather go
            vegetarian, dal tadka (lentils) and chana masala (chickpeas) are flavorful without
            heat.
          </p>
          <p>
            For something more adventurous, our tandoori chicken and grilled kabobs come straight
            from the clay oven, and goat curry is a good pick if you want a dish with real spice.
            Pair anything with garlic naan — fresh from the tandoor — and basmati rice.
          </p>
          <p>
            To drink, mango lassi is a cool, sweet yogurt drink that pairs well with spicier
            dishes. And if you're visiting at lunch, our daily lunch buffet is a low-risk way to
            taste a little of everything.
          </p>
        </div>
        <div className="flex flex-wrap gap-4 mt-10">
          <OrderButton page="guide-what-to-order" />
          <SecondaryLink href="/menu" label="Full Menu" />
          <SecondaryLink href="/buffet" label="Lunch Buffet" />
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema({
        title: "First Time at an Indian Restaurant? What to Order",
        description: "New to Indian food? Here's what to order at Pure Indian Cuisine.",
        path: PATH,
        datePublished: DATE,
      })) }} />
    </main>
  );
}

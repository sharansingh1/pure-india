import { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Guides — Pure Indian Cuisine Las Vegas",
  description: "Helpful guides to dining at Pure Indian Cuisine — what to order, our airport view, and our lunch buffet.",
  alternates: { canonical: `${site.url}/guides` },
};

const guides = [
  { title: "First Time at an Indian Restaurant? What to Order", href: "/guides/first-time-indian-restaurant-what-to-order" },
  { title: "Watching Planes Land at Harry Reid While You Eat", href: "/guides/watching-planes-land-airport-view" },
  { title: "What's on Our Indian Lunch Buffet", href: "/guides/whats-on-our-indian-lunch-buffet" },
];

export default function GuidesPage() {
  const trail = buildBreadcrumbs([{ name: "Guides", path: "/guides" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <section className="container mx-auto px-4 pb-14">
        <h1 className="font-cinzel text-3xl md:text-5xl text-ivory mb-8">Guides</h1>
        <div className="grid sm:grid-cols-3 gap-5">
          {guides.map((g) => (
            <Link key={g.href} href={g.href} className="border border-line rounded-sm p-6 bg-ink-2 hover:border-gold/60 transition-colors">
              <h2 className="font-cinzel text-lg text-gold">{g.title}</h2>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

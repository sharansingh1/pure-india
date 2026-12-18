import { Metadata } from "next";
import MenuPageContent from "./MenuPageContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { menuSchema } from "@/lib/schema";
import { menuItems, lunchBuffetCategory } from "@/data/menu";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Menu — Indian & Mediterranean Food Las Vegas",
  description:
    "Full menu: Indian curries, tandoori, biryani, Mediterranean kabobs & shawarma, plus our daily lunch buffet. Halal. Order online or dine in.",
  alternates: { canonical: `${site.url}/menu` },
  openGraph: { images: [{ url: "/butterchickenmain.jpg", width: 1200, height: 630, alt: "Butter chicken and other dishes on the menu" }] },
};

export default function MenuPage() {
  const trail = buildBreadcrumbs([{ name: "Menu", path: "/menu" }]);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Indian & Mediterranean"
        title="Menu — Indian & Mediterranean Food in Las Vegas"
        subtitle="Prepared fresh, served with royal hospitality."
      />
      <MenuPageContent />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(menuSchema([lunchBuffetCategory, ...menuItems])),
        }}
      />
    </main>
  );
}

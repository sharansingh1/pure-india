import { Metadata } from "next";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import FAQSection from "@/components/FAQSection";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { faqGroups } from "@/data/faq";
import { site } from "@/config/site";
import { OrderButton, SecondaryLink } from "@/components/ui/CTAButtons";

export const metadata: Metadata = {
  title: "FAQ — Pure Indian Cuisine Las Vegas",
  description:
    "Answers about hours, halal, vegetarian options, the lunch buffet, delivery, and events at Pure Indian Cuisine.",
  alternates: { canonical: `${site.url}/faq` },
};

export default function FAQPage() {
  const trail = buildBreadcrumbs([{ name: "FAQ", path: "/faq" }]);
  const allItems = faqGroups.flatMap((g) => g.items);
  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="Everything You Need to Know" title="Frequently Asked Questions" />
      <div className="container mx-auto px-4 pt-10 pb-6">
        <div className="flex flex-wrap gap-4 mb-6">
          <OrderButton page="faq" />
          <SecondaryLink href="/contact" label="Contact Us" />
        </div>
      </div>
      {faqGroups.map((group) => (
        <FAQSection key={group.group} items={group.items} title={group.group} includeSchema={false} />
      ))}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: allItems.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: { "@type": "Answer", text: item.a },
            })),
          }),
        }}
      />
    </main>
  );
}

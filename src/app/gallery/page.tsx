import { Metadata } from "next";
import GalleryPageContent from "./GalleryPageContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { gallerySections, galleryVideos, allGalleryImages } from "@/data/gallery";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Photo & Video Gallery — Indian Restaurant Las Vegas",
  description:
    "See our food, lunch buffet, dining room views, Royal Banquet Hall, Royal Lounge and private events at Pure Indian Cuisine in Las Vegas — photos and videos.",
  alternates: { canonical: `${site.url}/gallery` },
  openGraph: {
    images: [
      {
        url: allGalleryImages[0]?.src ?? "/images/hero-background.jpg",
        width: 1200,
        height: 630,
        alt: allGalleryImages[0]?.alt ?? `${site.name} gallery`,
      },
    ],
  },
};

export default function GalleryPage() {
  const trail = buildBreadcrumbs([{ name: "Gallery", path: "/gallery" }]);

  const imageGallerySchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "@id": `${site.url}/gallery#gallery`,
    name: `${site.name} Photo & Video Gallery`,
    url: `${site.url}/gallery`,
    description:
      "Photos and videos of the food, lunch buffet, dining room, Royal Banquet Hall, Royal Lounge and private events at Pure Indian Cuisine in Las Vegas.",
    about: { "@id": `${site.url}/#restaurant` },
    image: allGalleryImages.slice(0, 40).map((img) => ({
      "@type": "ImageObject",
      contentUrl: `${site.url}${img.src}`,
      name: img.title,
      description: img.alt,
    })),
  };

  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero
        eyebrow="Photos & Videos"
        title="Gallery"
        subtitle="Food, lunch buffet, the view, the Royal Banquet Hall, the Royal Lounge and private events."
      />
      <div className="container mx-auto px-4 pt-8 pb-2 max-w-3xl">
        <p className="text-ivory/90 font-montserrat">
          A look at everything Pure Indian Cuisine has to offer at {site.legalAddress} —
          signature dishes, the daily lunch buffet, our runway-and-Strip view, the{" "}
          {site.spaces.royalBanquetHall.name} ({site.spaces.royalBanquetHall.capacity} guests),{" "}
          {site.spaces.royalLounge.name}, and private events.
        </p>
      </div>
      <GalleryPageContent sections={gallerySections} videos={galleryVideos} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(imageGallerySchema) }}
      />
    </main>
  );
}

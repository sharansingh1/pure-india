import { Metadata } from "next";
import GalleryPageContent from "./GalleryPageContent";
import Breadcrumbs from "@/components/ui/Breadcrumbs";
import PageHero from "@/components/ui/PageHero";
import { buildBreadcrumbs } from "@/lib/breadcrumbs";
import { galleryImages } from "@/data/gallery";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Photo Gallery — Pure Indian Cuisine Las Vegas",
  description:
    "Photos of our food, dining room, view, Royal Banquet Hall and events at Pure Indian Cuisine in Las Vegas.",
  alternates: { canonical: `${site.url}/gallery` },
};

export default async function GalleryPage() {
  // Sanity merge is optional — only attempt it when the project is configured,
  // so the gallery still builds and renders with local images otherwise.
  let sanityImages: typeof galleryImages = [];
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID && process.env.NEXT_PUBLIC_SANITY_DATASET) {
    try {
      const { client } = await import("@/sanity/lib/client");
      const { defineQuery } = await import("next-sanity");
      const GALLERY_QUERY = defineQuery(`*[_type == "galleryImage"]{
        title,
        category,
        "src": image.asset->url
      }`);
      const result = await client.fetch(GALLERY_QUERY, {}, { next: { revalidate: 3600 } });
      sanityImages = (result || []).filter((img: { src: string }) => Boolean(img.src));
    } catch {
      sanityImages = [];
    }
  }

  const images = [...galleryImages, ...sanityImages];
  const trail = buildBreadcrumbs([{ name: "Gallery", path: "/gallery" }]);

  return (
    <main>
      <Breadcrumbs trail={trail} />
      <PageHero eyebrow="A Glimpse Inside" title="Gallery" />
      <div className="pt-10">
        <GalleryPageContent images={images} />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: `${site.name} Photo Gallery`,
            url: `${site.url}/gallery`,
          }),
        }}
      />
    </main>
  );
}

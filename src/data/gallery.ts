import { media, type VideoAsset } from "@/config/media";
import { site } from "@/config/site";

export interface GalleryImage {
  src: string;
  alt: string;
  title: string;
}

export interface GallerySection {
  slug: string;
  name: string;
  description: string;
  cta?: { label: string; href: string };
  images: GalleryImage[];
}

function dishTitle(slug: string): string {
  return slug
    .split("-")
    .map((w) => w[0].toUpperCase() + w.slice(1))
    .join(" ");
}

// Local gallery — no hookah photos here (those live only on /lounge).
export const gallerySections: GallerySection[] = [
  {
    slug: "food",
    name: "Food",
    description:
      "Signature dishes and favorites from our Indian menu — curries, tandoori, biryani and fresh naan.",
    cta: { label: "View Full Menu", href: "/menu" },
    images: Object.entries(media.dishes).map(([slug, asset]) => ({
      src: asset.src,
      alt: asset.alt,
      title: dishTitle(slug),
    })),
  },
  {
    slug: "buffet",
    name: "Lunch Buffet",
    description: `Our daily lunch buffet, ${site.lunchBuffet.time.toLowerCase()} — rotating curries, tandoori, biryani and desserts.`,
    cta: { label: "Lunch Buffet Details", href: "/buffet" },
    images: [
      { src: media.buffet.spread.src, alt: media.buffet.spread.alt, title: "Buffet Spread" },
      ...media.buffet.line.map((a, i) => ({ src: a.src, alt: a.alt, title: `Buffet Line ${i + 1}` })),
    ],
  },
  {
    slug: "dining-room",
    name: "Dining Room & View",
    description:
      "Floor-to-ceiling windows facing Harry Reid International Airport and the Las Vegas Strip skyline, day or night.",
    cta: { label: "More About the View", href: "/las-vegas-restaurant-with-airport-view" },
    images: [
      { src: media.viewDay.src, alt: media.viewDay.alt, title: "View — Day" },
      { src: media.viewNight.src, alt: media.viewNight.alt, title: "View — Night" },
      ...media.diningRoom.map((a, i) => ({ src: a.src, alt: a.alt, title: `Dining Room ${i + 1}` })),
      ...media.bar.map((a, i) => ({ src: a.src, alt: a.alt, title: `Full Bar ${i + 1}` })),
    ],
  },
  {
    slug: "banquet-hall",
    name: "Royal Banquet Hall",
    description: `${site.spaces.royalBanquetHall.size}, up to ${site.spaces.royalBanquetHall.capacity} guests — stage, full bar, sound and lighting.`,
    cta: { label: "Royal Banquet Hall", href: "/royal-banquet-hall" },
    images: media.banquet.gallery.map((a, i) => ({ src: a.src, alt: a.alt, title: `Royal Banquet Hall ${i + 1}` })),
  },
  {
    slug: "lounge",
    name: "The Royal Lounge",
    description: `A private, intimate space for parties of up to ${site.spaces.royalLounge.capacity} guests with Strip views.`,
    cta: { label: "The Royal Lounge", href: "/lounge" },
    // Safe images only (lounge-1..3) — hookah photos stay on /lounge.
    images: media.lounge.gallerySafe.map((a, i) => ({ src: a.src, alt: a.alt, title: `The Royal Lounge ${i + 1}` })),
  },
  {
    slug: "events",
    name: "Private Events",
    description: "Weddings, galas, corporate events and birthdays celebrated at Pure Indian Cuisine.",
    cta: { label: "Private Events", href: "/private-events" },
    images: media.events.map((a, i) => ({ src: a.src, alt: a.alt, title: `Private Event ${i + 1}` })),
  },
  {
    slug: "catering",
    name: "Catering",
    description: "Custom catering spreads for weddings, offices and parties.",
    cta: { label: "Get a Catering Quote", href: "/catering" },
    images: media.catering.map((a, i) => ({ src: a.src, alt: a.alt, title: `Catering ${i + 1}` })),
  },
  {
    slug: "exterior",
    name: "Exterior",
    description: `Pure Indian Cuisine at ${site.legalAddress}, ${site.floor.toLowerCase()}.`,
    cta: { label: "Directions & Hours", href: "/contact" },
    images: [
      { src: media.exterior.day.src, alt: media.exterior.day.alt, title: "Exterior — Day" },
      { src: media.exterior.night.src, alt: media.exterior.night.alt, title: "Exterior — Night" },
    ],
  },
];

export interface GalleryVideo extends VideoAsset {
  slug: string;
}

// Only videos with a real file are shown — until then this list stays empty.
export const galleryVideos: GalleryVideo[] = (
  Object.entries(media.videos) as [string, VideoAsset][]
)
  .filter(([, v]) => Boolean(v.src))
  .map(([slug, v]) => ({ slug, ...v }));

export const allGalleryImages: GalleryImage[] = gallerySections.flatMap((s) => s.images);

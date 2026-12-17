import { media } from "@/config/media";

export interface GalleryImage {
  src: string;
  category: "Food" | "Dining Room & View" | "Royal Banquet Hall" | "Events";
  title: string;
}

// Local gallery — no hookah photos here (those live only on /lounge).
export const galleryImages: GalleryImage[] = [
  ...Object.entries(media.dishes).map(([slug, asset]) => ({
    src: asset.src,
    category: "Food" as const,
    title: slug.replace(/-/g, " "),
  })),
  { src: media.viewDay.src, category: "Dining Room & View", title: "Daytime view" },
  { src: media.viewNight.src, category: "Dining Room & View", title: "Night view" },
  ...media.diningRoom.map((a, i) => ({ src: a.src, category: "Dining Room & View" as const, title: `Dining room ${i + 1}` })),
  ...media.banquet.gallery.map((a, i) => ({ src: a.src, category: "Royal Banquet Hall" as const, title: `Royal Banquet Hall ${i + 1}` })),
  ...media.events.map((a, i) => ({ src: a.src, category: "Events" as const, title: `Event ${i + 1}` })),
];

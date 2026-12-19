// Asset manifest — every photo/video slot the site uses.
// Final files drop into the listed folders with these exact names; until then
// `src` points at the closest existing stand-in so the site still looks complete.
// Swapping media later = drop the final file in with the same name, zero code changes.

export interface MediaAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  poster?: string;
}

export interface VideoAsset {
  src: string; // empty until the real file lands — hide until then
  poster: MediaAsset;
  alt: string;
  caption: string;
}

export const media = {
  hero: {
    videoMp4: "", // TODO: /videos/hero-runway-dining.mp4 (final shoot)
    videoWebm: "",
    videoMobileMp4: "",
    poster: {
      src: "/images/hero-background.jpg", // stand-in for /images/hero/hero-poster.jpg
      alt: "View of the Las Vegas Strip and runway from Pure Indian Cuisine's dining room",
      width: 1920,
      height: 1080,
    } as MediaAsset,
    posterMobile: {
      src: "/images/hero-background.jpg",
      alt: "View of the Las Vegas Strip and runway from Pure Indian Cuisine's dining room",
      width: 1080,
      height: 1920,
    } as MediaAsset,
  },

  viewDay: {
    src: "/view-highlight.png",
    alt: "Daytime view of planes landing at Harry Reid International Airport from the dining room",
    width: 1200,
    height: 800,
  } as MediaAsset,
  viewNight: {
    src: "/images/restaurant-interior.png",
    alt: "Las Vegas Strip skyline at night as seen from the dining room windows",
    width: 1200,
    height: 800,
  } as MediaAsset,

  diningRoom: [
    { src: "/images/restaurant-interior.png", alt: "Dining room interior at Pure Indian Cuisine", width: 1200, height: 900 },
    { src: "/interior-highlight.png", alt: "Dining room seating at Pure Indian Cuisine", width: 1200, height: 900 },
  ] as MediaAsset[],

  bar: [
    { src: "/images/restaurant-interior.png", alt: "Full bar at Pure Indian Cuisine", width: 1200, height: 900 },
  ] as MediaAsset[],

  buffet: {
    spread: { src: "/images/indian-buffet-food-real.png", alt: "Lunch buffet spread with curries, tandoori and naan", width: 1200, height: 900 } as MediaAsset,
    line: [
      { src: "/buffet-highlight.png", alt: "Buffet line with rotating Indian dishes", width: 1200, height: 900 },
      { src: "/images/indian-buffet-food-real.png", alt: "Fresh dishes on the lunch buffet", width: 1200, height: 900 },
    ] as MediaAsset[],
  },

  dishes: {
    "classic-butter-chicken": { src: "/butterchickenmain.jpg", alt: "Classic butter chicken in a rich tomato cream sauce", width: 1000, height: 1250 },
    "chicken-tikka-masala": { src: "/images/ctm.avif", alt: "Chicken tikka masala", width: 1000, height: 1250 },
    "authentic-goat-curry": { src: "/images/indian-buffet-food-real.png", alt: "Authentic goat curry", width: 1000, height: 1250 },
    "chicken-biryani": { src: "/chickenbiryani.jpg", alt: "Chicken biryani with basmati rice", width: 1000, height: 1250 },
    "tandoori-chicken": { src: "/images/tandoori.jpg", alt: "Tandoori chicken fresh from the clay oven", width: 1000, height: 1250 },
    "garlic-naan": { src: "/images/picfood.avif", alt: "Fresh garlic naan from the tandoor", width: 1000, height: 1250 },
    "punjabi-style-chole-bhature": { src: "/images/chole-bhature-spicy-chick-peas-600nw-1867969534.webp", alt: "Punjabi style chole bhature — spiced chickpeas with fried bread", width: 1000, height: 1250 },
    "mango-lassi": { src: "/images/picfood.avif", alt: "Mango lassi", width: 1000, height: 1250 },
  } as Record<string, MediaAsset>,

  desserts: {
    "gulab-jamun": { src: "/images/gulab.webp", alt: "Gulab jamun", width: 1000, height: 1250 },
    "ras-malai": { src: "/dessert.png", alt: "Ras malai", width: 1000, height: 1250 },
  } as Record<string, MediaAsset>,

  banquet: {
    gallery: [
      { src: "/images/banquet-hall.png", alt: "Royal Banquet Hall wide view with seating for large events", width: 1600, height: 1000 },
      { src: "/images/banquet-hall.png", alt: "Royal Banquet Hall stage area", width: 1600, height: 1000 },
      { src: "/images/banquet-hall.png", alt: "Royal Banquet Hall set up for a wedding reception", width: 1600, height: 1000 },
    ] as MediaAsset[],
  },

  lounge: {
    // lounge-1..3 only: safe for use outside /lounge (no hookah visible)
    gallerySafe: [
      { src: "/images/restaurant-interior.png", alt: "The Royal Lounge private seating area", width: 1600, height: 1000 },
      { src: "/images/restaurant-interior.png", alt: "The Royal Lounge with Strip views", width: 1600, height: 1000 },
    ] as MediaAsset[],
    // lounge-4..6: may include hookah, /lounge page only
    galleryFull: [
      { src: "/images/restaurant-interior.png", alt: "Royal Hookah Lounge seating with hookah service", width: 1600, height: 1000 },
    ] as MediaAsset[],
  },

  exterior: {
    day: { src: "/hero-bg.png", alt: "Pure Indian Cuisine building exterior by day", width: 1600, height: 1000 } as MediaAsset,
    night: { src: "/hero-bg.png", alt: "Pure Indian Cuisine building exterior at night", width: 1600, height: 1000 } as MediaAsset,
  },

  catering: [
    { src: "/images/indian-buffet-food-real.png", alt: "Catering spread of Indian dishes", width: 1200, height: 900 },
  ] as MediaAsset[],

  events: [
    { src: "/images/banquet-hall.png", alt: "Guests celebrating at a private event in the Royal Banquet Hall", width: 1200, height: 900 },
  ] as MediaAsset[],

  // Team/chef: hide block until a real file exists — no stand-in.
  team: {
    chef: null as MediaAsset | null,
    owners: null as MediaAsset | null,
  },

  // Walkthrough videos — src stays empty (hidden everywhere) until the real
  // file drops in at the exact path noted; poster uses the current stand-in.
  videos: {
    hero: {
      src: "", // /videos/hero-runway-dining.mp4
      poster: { src: "/images/hero-background.jpg", alt: "View of the Strip and runway from the dining room", width: 1920, height: 1080 },
      alt: "Planes landing and the Strip at dusk, seen from the dining room",
      caption: "The view from our dining room",
    } as VideoAsset,
    buffet: {
      src: "", // /videos/buffet.mp4
      poster: { src: "/images/indian-buffet-food-real.png", alt: "Lunch buffet spread", width: 1200, height: 900 },
      alt: "A walk down the daily lunch buffet line",
      caption: "Our daily lunch buffet",
    } as VideoAsset,
    banquetWalkthrough: {
      src: "", // /videos/banquet-walkthrough.mp4
      poster: { src: "/images/banquet-hall.png", alt: "Royal Banquet Hall", width: 1600, height: 1000 },
      alt: "A walkthrough of the Royal Banquet Hall",
      caption: "Royal Banquet Hall walkthrough",
    } as VideoAsset,
    lounge: {
      src: "", // /videos/lounge.mp4
      poster: { src: "/images/restaurant-interior.png", alt: "The Royal Lounge", width: 1600, height: 1000 },
      alt: "Inside The Royal Lounge",
      caption: "The Royal Lounge",
    } as VideoAsset,
  },
};

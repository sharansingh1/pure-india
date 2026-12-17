import { site } from "@/config/site";
import type { MenuCategoryData } from "@/data/menu";

function dietFor(item: { isVegan?: boolean; isVegetarian?: boolean; isHalal?: boolean }) {
  const diets: string[] = [];
  if (item.isVegan) diets.push("https://schema.org/VeganDiet");
  else if (item.isVegetarian) diets.push("https://schema.org/VegetarianDiet");
  if (item.isHalal) diets.push("https://schema.org/HalalDiet");
  return diets;
}

export function menuSchema(categories: MenuCategoryData[]) {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: `${site.name} Menu`,
    url: `${site.url}/menu`,
    hasMenuSection: categories.map((cat) => ({
      "@type": "MenuSection",
      name: cat.category,
      hasMenuItem: cat.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description,
        offers: {
          "@type": "Offer",
          price: item.price.replace(/[^0-9.]/g, "") || undefined,
          priceCurrency: "USD",
        },
        suitableForDiet: dietFor(item).length ? dietFor(item) : undefined,
      })),
    })),
  };
}

export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "FoodEstablishment", "LocalBusiness"],
    "@id": `${site.url}/#restaurant`,
    name: site.name,
    url: site.url,
    logo: `${site.url}/icon.jpg`,
    image: [`${site.url}/images/hero-background.jpg`],
    telephone: site.phoneMainTel,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.legalAddress.split(",")[0],
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      postalCode: "89119",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.lat,
      longitude: site.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: site.hours.opens,
        closes: site.hours.closes,
      },
    ],
    servesCuisine: site.cuisine,
    priceRange: "$$",
    acceptsReservations: "True",
    hasMenu: `${site.url}/menu`,
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "Full bar", value: true },
      { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible / elevator", value: true },
      { "@type": "LocationFeatureSpecification", name: "Airport view", value: true },
    ],
    sameAs: [
      site.social.instagram,
      site.social.facebook,
      site.social.tiktok,
      site.googleMapsUrl,
      site.social.yelp,
    ].filter(Boolean),
  };
}

export function eventVenueSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EventVenue",
    name: site.spaces.royalBanquetHall.name,
    url: `${site.url}/royal-banquet-hall`,
    maximumAttendeeCapacity: site.spaces.royalBanquetHall.capacity,
    floorSize: {
      "@type": "QuantitativeValue",
      value: 10000,
      unitText: "sq ft",
    },
    containedInPlace: { "@id": `${site.url}/#restaurant` },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.legalAddress.split(",")[0],
      addressLocality: "Las Vegas",
      addressRegion: "NV",
      postalCode: "89119",
      addressCountry: "US",
    },
  };
}

export function articleSchema({
  title,
  description,
  path,
  datePublished,
}: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url: `${site.url}${path}`,
    datePublished,
    author: { "@type": "Organization", name: site.name },
  };
}

export function faqSchema(questions: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

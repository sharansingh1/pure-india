import { MetadataRoute } from "next";
import { site } from "@/config/site";

const buildDate = new Date();

const paths = [
  "/",
  "/menu",
  "/buffet",
  "/royal-banquet-hall",
  "/lounge",
  "/private-events",
  "/events/indian-weddings-las-vegas",
  "/events/corporate-events-las-vegas",
  "/events/birthday-party-venue-las-vegas",
  "/catering",
  "/order",
  "/indian-restaurant-near-las-vegas-airport",
  "/halal-indian-food-las-vegas",
  "/vegetarian-indian-food-las-vegas",
  "/mediterranean-grill-las-vegas",
  "/las-vegas-restaurant-with-airport-view",
  "/about",
  "/gallery",
  "/contact",
  "/faq",
  "/guides",
  "/guides/first-time-indian-restaurant-what-to-order",
  "/guides/watching-planes-land-airport-view",
  "/guides/whats-on-our-indian-lunch-buffet",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({
    url: `${site.url}${path}`,
    lastModified: buildDate,
    priority: path === "/" ? 1.0 : 0.6,
  }));
}

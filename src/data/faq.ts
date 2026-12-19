import { site } from "@/config/site";

export interface FAQGroupData {
  group: string;
  items: { q: string; a: string }[];
}

export const faqGroups: FAQGroupData[] = [
  {
    group: "Visit",
    items: [
      {
        q: "What are your hours?",
        a: `We're open every day from 11:00 AM to 10:00 PM. Takeout and delivery orders are taken until 9:30 PM.`,
      },
      {
        q: "Is there parking?",
        a: "Yes — free parking is available in our lot and the attached garage, plus street parking nearby.",
      },
      {
        q: "Is the restaurant wheelchair accessible?",
        a: "Yes. We're on the 2nd floor with an elevator available.",
      },
      {
        q: "Do you have Wi-Fi?",
        a: "Yes, free Wi-Fi is available throughout the restaurant.",
      },
      {
        q: "Do you take reservations?",
        a: "Reservations are accepted but not required. Call us or use the reservation form on our Contact page.",
      },
      {
        q: "Is Pure Indian Cuisine good for kids?",
        a: "Yes — our lunch buffet has a kids' price for ages 5–12, and children under 5 eat free.",
      },
    ],
  },
  {
    group: "Food",
    items: [
      {
        q: "Is it halal?",
        a: site.halalNote,
      },
      {
        q: "Do you have vegetarian and vegan options?",
        a: "Yes — we have an extensive selection of vegetarian dishes and several clearly marked vegan options.",
      },
      {
        q: "How spicy is the food?",
        a: "Spice levels vary by dish; items that run spicy are marked on the menu with a Spicy badge. Ask your server if you'd like a dish adjusted.",
      },
      {
        q: "How much is the lunch buffet, and when is it served?",
        a: `The lunch buffet is $${site.lunchBuffet.adultPrice} for adults and $${site.lunchBuffet.kidsPrice} for kids ${site.lunchBuffet.kidsAges}, served ${site.lunchBuffet.days.toLowerCase()} from ${site.lunchBuffet.time}. Kids under 5 eat free.`,
      },
    ],
  },
  {
    group: "Ordering",
    items: [
      {
        q: "Can I order for pickup or delivery?",
        a: "Yes — order direct through our online ordering (best prices, no app fees), or through DoorDash or Uber Eats.",
      },
      {
        q: "Why should I order direct instead of a delivery app?",
        a: "Ordering direct is commission-free, which means better prices for you and more support for the restaurant.",
      },
    ],
  },
  {
    group: "Events",
    items: [
      {
        q: "How many guests does the banquet hall hold?",
        a: `The Royal Banquet Hall is 10,000 sq ft and holds up to ${site.spaces.royalBanquetHall.capacity} guests.`,
      },
      {
        q: "Can I watch planes land while I eat?",
        a: "Yes — our dining room has floor-to-ceiling windows directly across from Harry Reid International Airport, with planes taking off and landing right in front of you and the Strip skyline beyond.",
      },
      {
        q: "Do you offer catering?",
        a: "Yes — we offer custom catering quotes for weddings, offices, and parties. We don't have fixed packages or per-person prices; every quote is tailored to your event.",
      },
      {
        q: "Does the banquet hall have a bar and AV equipment?",
        a: "Yes — the Royal Banquet Hall has its own full bar, a stage, surround sound, professional lighting, and 2 TVs with space for a projector screen.",
      },
      {
        q: "Can private events run late?",
        a: site.privateEventsLateNote,
      },
    ],
  },
  {
    group: "Lounge",
    items: [
      {
        q: "Can I book a private party for a small group?",
        a: `Yes — The Royal Lounge hosts private parties of up to ${site.spaces.royalLounge.capacity} guests with Strip views, TVs and full sound & lighting.`,
      },
      {
        q: "What are the Royal Lounge's hours?",
        a: `${site.spaces.royalLounge.hours}, same as the restaurant.`,
      },
      {
        q: "Is there an age requirement for the Royal Lounge?",
        a: site.spaces.royalLounge.agePolicy,
      },
    ],
  },
];

export const homeFaqItems = [
  faqGroups[1].items[0], // halal
  faqGroups[1].items[3], // buffet price/time
  faqGroups[3].items[1], // planes landing
  faqGroups[3].items[0], // banquet capacity
  faqGroups[0].items[4], // reservations
  faqGroups[1].items[1], // vegetarian/vegan
];

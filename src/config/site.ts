// Single source of truth for every fact about the restaurant.
// Every page, the footer, schema, llms.txt and metadata should read from here.
// Never hardcode a phone number, address, hour, or price anywhere else.

export const site = {
  name: "Pure Indian Cuisine",
  legalName: "Pure Indian Cuisine",
  url: "https://pureindiacuisine.com",
  legalAddress: "1405 E Sunset Rd, Las Vegas, NV 89119",
  floor: "2nd Floor (elevator available)",
  phoneMain: "(702) 897-5555",
  phoneMainTel: "+17028975555",
  phoneEvents: "(725) 999-2736",
  phoneEventsTel: "+17259992736",
  email: "infopureindiancuisine@gmail.com",

  hours: {
    label: "Daily 11:00 AM – 10:00 PM",
    opens: "11:00",
    closes: "22:00",
    timezone: "America/Los_Angeles",
  },
  takeoutDeliveryHours: {
    label: "Daily 11:00 AM – 9:30 PM (last order 9:30 PM)",
    opens: "11:00",
    closes: "21:30",
  },
  lunchBuffet: {
    days: "Daily",
    time: "11:00 AM – 3:00 PM",
    adultPrice: 17.99,
    kidsPrice: 9.99,
    kidsAges: "5–12",
    under5: "Free",
  },

  orderDirectUrl:
    "https://pure-indian-cuisine-las-vegas.cloveronline.com/menu/all",
  doordashUrl:
    "https://www.doordash.com/store/desi-dhaba-the-indian-kitchen-las-vegas-27897577/33366948/",
  ubereatsUrl:
    "https://www.ubereats.com/store/pure-indian-cuisine-west-dessert-inn-rd/lGDiEfe7UoONUvq_yHV6qw",
  grubhubUrl: "", // TODO(Sharan): add Grubhub store link

  social: {
    instagram: "https://www.instagram.com/pureindiancuisinevegas/",
    facebook: "https://www.facebook.com/profile.php?id=61585347796529",
    tiktok: "https://www.tiktok.com/@pureindiancuisinevegas",
    yelp: "", // TODO(Sharan): add Yelp URL once claimed
  },

  googleMapsUrl: "", // TODO(Sharan): Google Maps share link
  googleReviewUrl: "", // TODO(Sharan): Google Business Profile "Get more reviews" link
  googleMapsEmbedSrc: "", // TODO(Sharan): Google Maps → Share → Embed a map → copy src

  geo: { lat: 36.0719, lng: -115.1337 },

  ownershipNote: "Under new ownership since December 2025",
  reopenedDate: "2025-12-14",

  cuisine: ["Indian", "North Indian", "Indo-Chinese", "Mediterranean", "Halal"],
  halal: true,
  vegetarianVegan: true,
  bar: "Full bar",
  happyHour: null, // do not mention — none yet
  wifi: "Free Wi-Fi",
  parking: "Free parking lot and garage, plus street parking",
  tvs: true,
  reservations: "accepted, not required",
  view:
    "Big floor-to-ceiling windows on the 2nd floor, directly across the street from Harry Reid International Airport — planes take off and land right in front of you, with the whole Las Vegas Strip skyline beyond. Great by day and at night.",
  breakfast: null,
  giftCards: null,
  deliveryPartners: ["DoorDash", "Uber Eats", "Grubhub"],
  catering: "Custom quotes only — no fixed packages or per-person prices.",

  signatureDishSlugs: [
    "butter-chicken",
    "chicken-tikka-masala",
    "goat-curry",
    "chicken-biryani",
    "tandoori-chicken",
    "garlic-naan",
    "chole-bhature",
    "mango-lassi",
  ],

  spaces: {
    royalBanquetHall: {
      name: "Royal Banquet Hall",
      capacity: 470,
      size: "10,000 sq ft (hall only)",
      features: [
        "Stage",
        "Multiple backstage rooms",
        "Full surround sound system",
        "Professional lighting system",
        "2 TVs + space for a projector screen",
        "Full bar inside the hall",
        "Plenty of seating and a large open floor",
      ],
      goodFor: [
        "Weddings & receptions",
        "Sangeet & mehndi nights",
        "Corporate events & conferences",
        "Birthdays & anniversaries",
        "Galas, fundraisers, cultural events — any event",
      ],
    },
    restaurantBuyout: {
      name: "The Restaurant (private booking)",
      features: ["Full bar", "Runway & Strip views", "TVs", "Buffet service available", "Dining seating"],
      capacity: null as number | null, // TODO(Sharan): confirm buyout capacity
    },
    royalLounge: {
      name: "The Royal Lounge",
      fullName: "Royal Hookah Lounge",
      address: "1405 E Sunset Rd, Suite 200, Las Vegas, NV 89119",
      capacity: 70,
      features: [
        "Private, intimate space",
        "Multiple TVs",
        "Full sound & lighting system",
        "Strip view",
      ],
      hours: "", // TODO(Sharan): confirm lounge hours — do not display until confirmed
      agePolicy: "", // TODO(Sharan): confirm 21+ policy if any
    },
  },
} as const;

export type Site = typeof site;

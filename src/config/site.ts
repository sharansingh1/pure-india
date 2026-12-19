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
    adultPrice: 18.99,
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
  grubhubUrl: "", // Not offered for now — keep empty so Grubhub buttons/links stay hidden

  social: {
    instagram: "https://www.instagram.com/pureindiancuisinevegas/",
    facebook: "https://www.facebook.com/profile.php?id=61585347796529",
    tiktok: "https://www.tiktok.com/@pureindiancuisinevegas",
    yelp: "", // TODO(Sharan): add Yelp URL once claimed
  },

  googleMapsUrl: "https://maps.app.goo.gl/JamwY8uMiJSwcJUm9",
  googleReviewUrl: "https://g.page/r/CZed0DbZxF7gEAE/review",
  googleMapsEmbedSrc:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.9062546396135!2d-115.13678752419509!3d36.07139057246433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c8c57ded19f7ab%3A0xe05ec4d936d09d97!2sPure%20Indian%20Cuisine!5e0!3m2!1sen!2sus!4v1797480546582!5m2!1sen!2sus",

  geo: { lat: 36.07139, lng: -115.13679 },

  ownershipNote: "Under new ownership since December 2025",
  reopenedDate: "2025-12-14",

  cuisine: ["Indian", "North Indian", "Indo-Chinese"],
  // Pork Curry is on the menu, so we no longer claim "all meat is halal" —
  // we offer halal options and prepare pork separately.
  halalOptions: true,
  halalNote: "Halal options available — pork is prepared separately.",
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
  deliveryPartners: ["DoorDash", "Uber Eats"],
  catering: "Custom quotes only — no fixed packages or per-person prices. Pickup and delivery with setup are both available.",
  privateEventsLateNote: "Private events can run late — ask us.",

  signatureDishSlugs: [
    "classic-butter-chicken",
    "chicken-tikka-masala",
    "authentic-goat-curry",
    "chicken-biryani",
    "tandoori-chicken",
    "garlic-naan",
    "punjabi-style-chole-bhature",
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
      capacity: "about 100 guests" as string | null,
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
      hours: "Daily 11:00 AM – 10:00 PM", // same as the restaurant
      agePolicy:
        "21+ to visit. Private bookings are all ages, unless the booking includes hookah service — then it's 21+.",
    },
  },
} as const;

export type Site = typeof site;

// Single menu source. Prices from Clover POS, verified Aug 2026 — prices pending Sharan's final review.

export interface MenuItemData {
  slug?: string; // auto-filled from name below — do not set manually
  name: string;
  price: string;
  description?: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isHalal?: boolean;
  isSpicy?: boolean;
  isSignature?: boolean;
  featured?: boolean;
}

export interface MenuCategoryData {
  category: string;
  slug: string;
  note?: string;
  items: MenuItemData[];
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const lunchBuffetCategory: MenuCategoryData = {
  category: "Lunch Buffet",
  slug: "buffet",
  note: "Rotates daily — curries, tandoori, biryani, fresh naan, desserts and Mediterranean favorites.",
  items: [
    { name: "Lunch Buffet — Adult", price: "$17.99", isVegetarian: false },
    { name: "Lunch Buffet — Kids (5–12)", price: "$9.99", isVegetarian: false },
    { name: "Lunch Buffet — Under 5", price: "Free", isVegetarian: false },
  ],
};

export const menuItems: MenuCategoryData[] = [
  {
    category: "Appetizers",
    slug: "appetizers",
    items: [
      { name: "Halwa Puri", price: "$9.99", isVegetarian: true, isHalal: true },
      { name: "Pani Puri", price: "$7.99", isVegetarian: true },
      { name: "Fish Pakora", price: "$14.99", isHalal: true },
      { name: "Assorted Veg Pakora Platter", price: "$11.99", isVegetarian: true },
      { name: "Veg Samosa", price: "$5.99", description: "2pc", isVegetarian: true },
      { name: "Punjabi Style Chole Bhature", price: "$9.99", isVegetarian: true, isSignature: true },
      { name: "Wings and French Fries", price: "$15.00", isHalal: true },
    ],
  },
  {
    category: "Indo-Chinese",
    slug: "indo-chinese",
    items: [
      { name: "Chili Chicken", price: "$16.99", isHalal: true, isSpicy: true },
      { name: "Chili Paneer", price: "$15.99", isVegetarian: true, isSpicy: true },
      { name: "Veg Fried Rice", price: "$14.99", isVegetarian: true },
      { name: "Chicken Fried Rice", price: "$16.99", isHalal: true },
      { name: "Veg Chow Mein", price: "$12.99", isVegetarian: true },
      { name: "Chicken Chow Mein", price: "$14.99", isHalal: true },
      { name: "Momos", price: "$9.99" },
    ],
  },
  {
    category: "Non-Veg Curry",
    slug: "non-veg-curry",
    items: [
      { name: "Chicken Curry", price: "$19.99", isHalal: true },
      { name: "Mango Chicken Curry", price: "$19.99", isHalal: true },
      { name: "Coconut Chicken Curry", price: "$19.99", isHalal: true },
      { name: "Butter Chicken", price: "$19.99", isHalal: true, isSignature: true },
      { name: "Chicken Tikka Masala", price: "$19.99", isHalal: true, isSignature: true },
      { name: "Goat Curry", price: "$21.99", isHalal: true, isSignature: true, isSpicy: true },
      { name: "Shrimp Curry", price: "$21.99", isSpicy: true },
      { name: "Fish Curry", price: "$21.99", isSpicy: true },
    ],
  },
  {
    category: "Veg Curry",
    slug: "veg-curry",
    items: [
      { name: "Aloo Gobi Sabzi", price: "$16.99", isVegetarian: true, isVegan: true },
      { name: "Dal Tadka", price: "$16.99", isVegetarian: true, isVegan: true },
      { name: "Dal Makhani", price: "$16.99", isVegetarian: true },
      { name: "Saag", price: "$16.99", description: "No paneer", isVegetarian: true, isVegan: true },
      { name: "Saag Paneer", price: "$17.99", isVegetarian: true },
      { name: "Butter Paneer", price: "$17.99", isVegetarian: true },
      { name: "Malai Kofta", price: "$17.99", isVegetarian: true },
      { name: "Chana Masala", price: "$16.99", isVegetarian: true, isVegan: true, isSpicy: true },
      { name: "Soya Chaap Masala", price: "$15.99", isVegetarian: true },
      { name: "Tofu Masala", price: "$12.99", isVegetarian: true, isVegan: true },
      { name: "Vegan Chicken Masala", price: "$15.99", isVegetarian: true, isVegan: true },
    ],
  },
  {
    category: "Grills",
    slug: "grills",
    items: [
      { name: "Seekh Kabob", price: "$17.99", isHalal: true },
      { name: "Malai Tikka", price: "$17.99", isHalal: true },
      { name: "Chicken Tikka", price: "$17.99", isHalal: true },
      { name: "Tandoori Chicken", price: "$17.99", isHalal: true, isSignature: true },
    ],
  },
  {
    category: "Mediterranean",
    slug: "mediterranean",
    items: [
      { name: "Chicken Seekh Kebab", price: "$17.99", description: "Served with rice, naan and salad", isHalal: true },
      { name: "Lamb Seekh Kabob", price: "$17.99", description: "Served with rice, naan and salad", isHalal: true },
      { name: "Chicken Shish Kabob", price: "$17.99", description: "Served with rice, naan and salad", isHalal: true },
      { name: "Lamb Shish Kabob", price: "$17.99", description: "Served with rice, naan and salad", isHalal: true },
      { name: "Veggie Kabob", price: "$12.99", description: "Served with rice, naan and salad", isVegetarian: true },
      { name: "Chicken Shawarma Platter", price: "$17.99", isHalal: true },
      { name: "Falafel Platter", price: "$16.99", isVegetarian: true, isVegan: true },
      { name: "Hummus", price: "$9.99", isVegetarian: true, isVegan: true },
      { name: "Greek Salad", price: "$9.99", isVegetarian: true },
    ],
  },
  {
    category: "Rice",
    slug: "rice",
    items: [
      { name: "Veg Biryani", price: "$14.99", isVegetarian: true },
      { name: "Chicken Biryani", price: "$16.99", isHalal: true, isSignature: true },
      { name: "Plain Basmati Rice", price: "$4.99", isVegetarian: true, isVegan: true },
    ],
  },
  {
    category: "Breads",
    slug: "breads",
    items: [
      { name: "Tandoori Roti", price: "$4.99", isVegetarian: true },
      { name: "Butter Naan", price: "$4.99", isVegetarian: true },
      { name: "Garlic Naan", price: "$4.99", isVegetarian: true, isSignature: true },
      { name: "Garlic Chili Naan", price: "$4.99", isVegetarian: true, isSpicy: true },
      { name: "Paratha", price: "$7.99", description: "Choice of Aloo, Gobi, Methi, or Paneer — served with yogurt", isVegetarian: true },
      { name: "Kulcha", price: "$7.99", description: "Choice of Amritsari, Onion, Paneer, or Potato — served with yogurt", isVegetarian: true },
      { name: "Bhatura", price: "$4.99", isVegetarian: true },
    ],
  },
  {
    category: "Desserts",
    slug: "desserts",
    items: [
      { name: "Suji Ka Halwa", price: "$7.99", isVegetarian: true },
      { name: "Gulab Jamun Ice Cream Sundae", price: "$10.99", isVegetarian: true },
      { name: "Jalebi Ice Cream Sundae", price: "$10.99", isVegetarian: true, isSignature: true },
      { name: "Gulab Jamun", price: "$6.99", description: "3pc", isVegetarian: true },
      { name: "Ras Malai", price: "$6.99", description: "3pc", isVegetarian: true },
      { name: "Ras Gulla", price: "$6.99", description: "3pc", isVegetarian: true },
      { name: "Cham Cham", price: "$6.99", description: "3pc", isVegetarian: true },
      { name: "Rabri Malai Doodh", price: "$9.99", isVegetarian: true },
      { name: "Khoya Doodh", price: "$9.99", isVegetarian: true },
      { name: "Jalebi Doodh", price: "$9.99", isVegetarian: true },
    ],
  },
  {
    category: "Drinks",
    slug: "drinks",
    items: [
      { name: "Rooh Afza", price: "$3.99", isVegetarian: true },
      { name: "Soda", price: "$3.99", description: "Coke, Diet Coke, Sprite, or Fanta", isVegetarian: true },
      { name: "Mango Lassi", price: "$6.99", isVegetarian: true, isSignature: true },
      { name: "Chai", price: "$3.99", isVegetarian: true },
      { name: "Coffee", price: "$3.99", isVegetarian: true },
      { name: "Sweet Lassi", price: "$5.99", isVegetarian: true },
      { name: "Salted Lassi", price: "$5.99", isVegetarian: true },
    ],
  },
  {
    category: "Meal Specials",
    slug: "meal-specials",
    note: "Full-size restaurant portions — separate from our ToGo Boxes. Offers cannot be combined with other promotions or discounts.",
    items: [
      {
        name: "1-Entrée Meal Special",
        price: "$23.99",
        description:
          "Full-size entrée with basmati rice, naan & side salad. Choice of any vegetarian entrée, Chicken Curry, Mango Chicken Curry, Coconut Chicken Curry, Butter Chicken, or Chicken Tikka Masala. Premium entrées (Goat, Shrimp, Fish Curry) +$2",
      },
      {
        name: "2-Entrée Meal Special",
        price: "$41.99",
        featured: true,
        description:
          "Two full-size entrées with 2 basmati rice, 2 naan & a large side salad. Choose any 2 — duplicates allowed. Premium entrées (Goat, Shrimp, Fish Curry) +$2 each",
      },
      {
        name: "3-Entrée Meal Special",
        price: "$59.99",
        description:
          "Three full-size entrées with 3 basmati rice, 3 naan & a large side salad. Choose any 3 — duplicates allowed. Premium entrées (Goat, Shrimp, Fish Curry) +$2 each",
      },
    ],
  },
  {
    category: "To-Go Boxes",
    slug: "to-go-boxes",
    items: [
      {
        name: "Veg Box",
        price: "$14.99",
        description:
          "Two vegetarian favorites paired together in one perfectly portioned meal, with basmati rice, naan and a side salad, all packed into one convenient box.",
        isVegetarian: true,
      },
      {
        name: "Non-Veg Box",
        price: "$16.99",
        description:
          "Two non vegetarian favorites paired together in one perfectly portioned meal, with basmati rice, naan and a side salad, all packed into one convenient box.",
      },
      {
        name: "Mixed Box",
        price: "$15.99",
        description:
          "One vegetarian and one non vegetarian favorite paired together in one perfectly portioned meal, with basmati rice, naan and a side salad, all packed into one convenient box.",
      },
    ],
  },
];

// Attach slugs after definition so category/item names stay the single source of truth.
for (const cat of menuItems) {
  for (const item of cat.items) {
    item.slug = slugify(item.name);
  }
}

export function findSignatureDishes(slugs: readonly string[]): MenuItemData[] {
  const bySlug = new Map<string, MenuItemData>();
  for (const cat of menuItems) {
    for (const item of cat.items) {
      bySlug.set(item.slug as string, item);
    }
  }
  return slugs.map((s) => bySlug.get(s)).filter((i): i is MenuItemData => Boolean(i));
}

export function vegetarianItems(): MenuItemData[] {
  return menuItems.flatMap((c) => c.items.filter((i) => i.isVegetarian));
}

export function veganItems(): MenuItemData[] {
  return menuItems.flatMap((c) => c.items.filter((i) => i.isVegan));
}

export function halalItems(): MenuItemData[] {
  return menuItems.flatMap((c) => c.items.filter((i) => i.isHalal));
}

export function mediterraneanItems(): MenuItemData[] {
  return menuItems.find((c) => c.slug === "mediterranean")?.items ?? [];
}

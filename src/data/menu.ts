// Single menu source — final menu, Dec 2026 (see MENU_UPDATE.md for the source tables).
// /menu shows the Dine-in price only. To-Go Combo Boxes are online-only and
// live on /order instead, priced at Clover Direct.

export interface MenuItemData {
  slug?: string; // auto-filled from name below — do not set manually
  name: string;
  price: string;
  description?: string;
  isVegetarian?: boolean;
  isVegan?: boolean;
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
  note: "Rotates daily — curries, tandoori, biryani, fresh naan and desserts.",
  items: [
    { name: "Lunch Buffet — Adult", price: "$18.99" },
    { name: "Lunch Buffet — Kids (5–12)", price: "$9.99" },
    { name: "Lunch Buffet — Under 5", price: "Free" },
  ],
};

export const menuItems: MenuCategoryData[] = [
  {
    category: "Appetizers",
    slug: "appetizers",
    items: [
      { name: "Halwa Puri", price: "$12.99", isVegetarian: true },
      { name: "Pani Puri", price: "$7.99", isVegetarian: true },
      { name: "Fish Pakora", price: "$14.99" },
      { name: "Chicken Pakora", price: "$14.99" },
      { name: "Assorted Veg Pakora Platter", price: "$12.99", isVegetarian: true },
      { name: "Veg Samosa", price: "$6.99", description: "2 pc", isVegetarian: true },
      { name: "Punjabi Style Chole Bhature", price: "$15.99", isVegetarian: true, isSignature: true },
      { name: "Samosa Chaat", price: "$10.99", isVegetarian: true, description: "New" },
      { name: "Papdi Chaat", price: "$10.99", isVegetarian: true, description: "New" },
      { name: "Bhel Puri Chaat", price: "$10.99", isVegetarian: true, description: "New" },
      { name: "Spring Roll", price: "$5.99", description: "2 pc", isVegetarian: true },
      { name: "Masala Omelette", price: "$9.99" },
    ],
  },
  {
    category: "Indo-Chinese",
    slug: "indo-chinese",
    items: [
      { name: "Chili Chicken", price: "$16.99" },
      { name: "Chili Paneer", price: "$16.99", isVegetarian: true },
      { name: "Veg Fried Rice", price: "$14.99", isVegetarian: true, isVegan: true },
      { name: "Chicken Fried Rice", price: "$16.99" },
      { name: "Veg Chow Mein", price: "$14.99", isVegetarian: true, isVegan: true },
      { name: "Chicken Chow Mein", price: "$16.99" },
      { name: "Chicken Manchurian", price: "$16.99" },
      { name: "Gobi Manchurian", price: "$14.99", isVegetarian: true, isVegan: true },
    ],
  },
  {
    category: "Non-Veg Curry",
    slug: "non-veg-curry",
    note: "Served with rice, naan and salad.",
    items: [
      { name: "Traditional Chicken Curry", price: "$20.99" },
      { name: "Duck Masala Curry", price: "$25.99" },
      { name: "Vindaloo Chicken Curry", price: "$20.99" },
      { name: "Mango Chicken Curry", price: "$23.99" },
      { name: "Coconut Chicken Curry", price: "$23.99" },
      { name: "Classic Butter Chicken", price: "$23.99", isSignature: true },
      { name: "Chicken Tikka Masala", price: "$23.99", isSignature: true },
      { name: "Authentic Goat Curry", price: "$25.99", isSignature: true },
      { name: "Lamb Curry", price: "$25.99" },
      { name: "Goat Rogan Josh", price: "$25.99" },
      { name: "Lamb Rogan Josh", price: "$25.99" },
      { name: "Shrimp Curry", price: "$26.99" },
      { name: "Fish Curry", price: "$25.99" },
      { name: "Egg Curry", price: "$19.99" },
      { name: "Pork Curry", price: "$23.99" },
      { name: "Egg Bhurji", price: "$15.99" },
    ],
  },
  {
    category: "Veg Curry",
    slug: "veg-curry",
    note: "Served with rice, naan and salad.",
    items: [
      { name: "Aloo Gobi Sabzi", price: "$19.99", isVegetarian: true, isVegan: true },
      { name: "Dal Tadka", price: "$19.99", isVegetarian: true, isVegan: true },
      { name: "Dal Makhani", price: "$19.99", isVegetarian: true },
      { name: "Saag Paneer", price: "$20.99", isVegetarian: true },
      { name: "Butter Paneer", price: "$20.99", isVegetarian: true, description: "Can be made with Tofu or Soya Chaap" },
      { name: "Malai Kofta", price: "$20.99", isVegetarian: true },
      { name: "Chana Masala", price: "$19.99", isVegetarian: true },
      { name: "Soya Chaap Masala", price: "$20.99", isVegetarian: true },
      { name: "Tofu Masala", price: "$15.99", isVegetarian: true },
      { name: "Vegan Chicken Masala", price: "$20.99", isVegetarian: true, isVegan: true },
      { name: "Paneer Bhurji", price: "$20.99", isVegetarian: true },
      { name: "Karahi Paneer", price: "$20.99", isVegetarian: true },
    ],
  },
  {
    category: "Grills",
    slug: "grills",
    note: "From the tandoor.",
    items: [
      { name: "Malai Tikka", price: "$17.99" },
      { name: "Chicken Tikka", price: "$17.99" },
      { name: "Tandoori Chicken", price: "$17.99", isSignature: true },
      { name: "Chicken Seekh Kebab", price: "$17.99" },
      { name: "Lamb Seekh Kabob", price: "$20.99" },
    ],
  },
  {
    category: "Rice",
    slug: "rice",
    items: [
      { name: "Veg Biryani", price: "$15.99", isVegetarian: true, isVegan: true },
      { name: "Chicken Biryani", price: "$16.99", isSignature: true },
      { name: "Goat Biryani", price: "$20.99" },
      { name: "Lamb Biryani", price: "$20.99" },
      { name: "Egg Biryani", price: "$15.99" },
      { name: "Plain Basmati Rice", price: "$4.99", isVegetarian: true, isVegan: true },
    ],
  },
  {
    category: "Breads",
    slug: "breads",
    items: [
      { name: "Tandoori Roti", price: "$2.99" },
      { name: "Tava Roti", price: "$2.99" },
      { name: "Butter Naan", price: "$3.99" },
      { name: "Garlic Naan", price: "$3.99", isSignature: true },
      { name: "Garlic Chili Naan", price: "$4.99" },
      { name: "Cheese Naan", price: "$4.99" },
      { name: "Kulcha", price: "$7.99", description: "Amritsari, Onion, Paneer or Potato — served with yogurt" },
      { name: "Bhatura", price: "$3.99" },
      { name: "Paratha", price: "$7.99", description: "Aloo, Gobi, Methi or Paneer — served with yogurt" },
    ],
  },
  {
    category: "Desserts",
    slug: "desserts",
    items: [
      { name: "Gulab Jamun", price: "$6.99", description: "3 pc" },
      { name: "Ras Malai", price: "$6.99", description: "3 pc" },
      { name: "Ras Gulla", price: "$6.99", description: "3 pc" },
      { name: "Cham Cham", price: "$6.99", description: "3 pc" },
    ],
  },
  {
    category: "Drinks",
    slug: "drinks",
    items: [
      { name: "Mango Lassi", price: "$6.99", isSignature: true },
      { name: "Sweet Lassi", price: "$5.99" },
      { name: "Salted Lassi", price: "$5.99" },
      { name: "Masala Chai", price: "$3.99" },
      { name: "Madras Coffee", price: "$3.99", description: "Made only with milk, no water" },
      { name: "Soda", price: "$2.99", description: "Coke, Diet Coke, Sprite or Fanta" },
      { name: "Rooh Afza", price: "$2.99" },
    ],
  },
  {
    category: "Bar",
    slug: "bar",
    note: "Dine-in only.",
    items: [
      { name: "American Beer", price: "$6.99 (12 oz) · $12.99 (22 oz)", description: "Heineken, Budweiser, Modelo, Corona" },
      { name: "Indian Beer", price: "$6.99 (12 oz) · $12.99 (22 oz)", description: "Taj Mahal, Kingfisher, Flying Horse, Rupee" },
      { name: "Liquor Shot", price: "$8.99" },
      { name: "Wine", price: "$6.99" },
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

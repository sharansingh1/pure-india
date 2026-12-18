# MENU_UPDATE.md — Final menu (Dec 2026)

Work on the `redesign` branch (not main). This file is the source of truth for all menu items and prices. Replace the old menu data completely.

## What to change
1. **Menu data** (e.g. `src/config/menu.ts` or wherever the menu lives): replace every section, item and price with the tables below.
   - The /menu page shows the **Dine-in** price only.
   - Keep each item's tags: (V) = vegetarian, Vegan = vegan. Show item notes when there is one.
   - Remove any item that isn't in this file (Saag without paneer, 1/2/3-entrée meal specials, Suji Ka Halwa, Gulab Jamun Sundae, Momos, plain Coffee, and anything else old).
   - **Do not show the Dinner Buffet anywhere** (not offered yet).
   - "To-Go Combo Boxes" are online only. Show them on /order (or with an "Online only" label) at the Clover Direct price, not on the dine-in menu.
   - Bar section: show it on /menu, marked dine-in only.
2. **Lunch buffet price = $18.99** (adult). Kids 5–12 $9.99, under 5 free, daily 11 AM–3 PM. Update `src/config/site.ts`, the /buffet page, the FAQ, Menu schema JSON-LD, llms.txt, and anything else that still says $17.99.
3. **Halal wording.** Pork Curry is now on the menu, so remove every "all meat is halal" / "100% halal" claim. Use **"Halal options"** instead (site.ts, FAQ, /halal landing page, schema, llms.txt, meta descriptions). If the FAQ covers it, say pork is prepared separately.
4. Search the whole repo for old prices and old item names, and make sure nothing contradicts this file.
5. Run the build and fix any errors. Commit to `redesign` with the message "Update menu to final Dec 2026 prices". Don't merge to main.

## Final menu (Dine-in / Clover Direct / DoorDash & Uber Eats)
## Buffet
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Lunch Buffet — Adult | $18.99 | N/A | N/A | 11 am – 3 pm |
| Lunch Buffet — Kids (5–12) | $9.99 | N/A | N/A | 11 am – 3 pm; under 5 free |
| Dinner Buffet — Adult | $24.99 | N/A | N/A | Not offered yet — keep off website |
| Dinner Buffet — Kids (5–12) | $14.99 | N/A | N/A | Not offered yet |

## Appetizers
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Halwa Puri (V) | $12.99 | $12.99 | $14.99 | |
| Pani Puri (V) | $7.99 | $7.99 | $9.99 | |
| Fish Pakora | $14.99 | $14.99 | $15.99 | |
| Chicken Pakora | $14.99 | $14.99 | $15.99 | |
| Assorted Veg Pakora Platter (V) | $12.99 | $12.99 | $14.99 | |
| Veg Samosa (V), 2 pc | $6.99 | $5.99 | $8.99 | |
| Punjabi Style Chole Bhature (V) | $15.99 | $15.99 | $15.99 | |
| Samosa Chaat (V) | $10.99 | $10.99 | $12.99 | New |
| Papdi Chaat (V) | $10.99 | $10.99 | $12.99 | New |
| Bhel Puri Chaat (V) | $10.99 | $10.99 | $12.99 | New |
| Spring Roll (V), 2 pc | $5.99 | $4.99 | $6.99 | |
| Masala Omelette | $9.99 | $9.99 | $12.99 | |

## Indo-Chinese
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Chili Chicken | $16.99 | $15.99 | $17.99 | |
| Chili Paneer (V) | $16.99 | $15.99 | $17.99 | |
| Veg Fried Rice (V, Vegan) | $14.99 | $13.99 | $15.99 | |
| Chicken Fried Rice | $16.99 | $15.99 | $17.99 | |
| Veg Chow Mein (V, Vegan) | $14.99 | $13.99 | $15.99 | |
| Chicken Chow Mein | $16.99 | $15.99 | $17.99 | |
| Chicken Manchurian | $16.99 | $15.99 | $17.99 | |
| Gobi Manchurian (V, Vegan) | $14.99 | $13.99 | $15.99 | |

## Non-Veg Curry (served with rice, naan and salad)
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Traditional Chicken Curry | $20.99 | $18.99 | $22.99 | |
| Duck Masala Curry | $25.99 | $23.99 | $27.99 | |
| Vindaloo Chicken Curry | $20.99 | $18.99 | $22.99 | |
| Mango Chicken Curry | $23.99 | $21.99 | $25.99 | |
| Coconut Chicken Curry | $23.99 | $21.99 | $25.99 | |
| Classic Butter Chicken | $23.99 | $21.99 | $25.99 | |
| Chicken Tikka Masala | $23.99 | $21.99 | $25.99 | |
| Authentic Goat Curry | $25.99 | $23.99 | $27.99 | |
| Lamb Curry | $25.99 | $23.99 | $27.99 | |
| Goat Rogan Josh | $25.99 | $23.99 | $27.99 | |
| Lamb Rogan Josh | $25.99 | $23.99 | $27.99 | |
| Shrimp Curry | $26.99 | $24.99 | $28.99 | |
| Fish Curry | $25.99 | $23.99 | $27.99 | |
| Egg Curry | $19.99 | $18.99 | $21.99 | |
| Pork Curry | $23.99 | $21.99 | $25.99 | |
| Egg Bhurji | $15.99 | $14.99 | $17.99 | |

## Veg Curry (served with rice, naan and salad)
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Aloo Gobi Sabzi (V, Vegan) | $19.99 | $18.99 | $21.99 | |
| Dal Tadka (V, Vegan) | $19.99 | $18.99 | $21.99 | |
| Dal Makhani (V) | $19.99 | $18.99 | $21.99 | |
| Saag Paneer (V) | $20.99 | $19.99 | $22.99 | |
| Butter Paneer (V) | $20.99 | $19.99 | $22.99 | Can be made with Tofu or Soya Chaap |
| Malai Kofta (V) | $20.99 | $19.99 | $22.99 | |
| Chana Masala (V) | $19.99 | $18.99 | $21.99 | |
| Soya Chaap Masala (V) | $20.99 | $19.99 | $22.99 | |
| Tofu Masala (V) | $15.99 | $14.99 | $17.99 | |
| Vegan Chicken Masala (V, Vegan) | $20.99 | $19.99 | $22.99 | |
| Paneer Bhurji (V) | $20.99 | $19.99 | $22.99 | |
| Karahi Paneer (V) | $20.99 | $19.99 | $22.99 | |

## Grills (Tandoor)
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Malai Tikka | $17.99 | $16.99 | $20.99 | |
| Chicken Tikka | $17.99 | $16.99 | $20.99 | |
| Tandoori Chicken | $17.99 | $16.99 | $20.99 | |
| Chicken Seekh Kebab | $17.99 | $16.99 | $20.99 | |
| Lamb Seekh Kabob | $20.99 | $19.99 | $23.99 | |

## Rice
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Veg Biryani (V, Vegan) | $15.99 | $14.99 | $16.99 | |
| Chicken Biryani | $16.99 | $16.99 | $18.99 | |
| Goat Biryani | $20.99 | $20.99 | $23.99 | |
| Lamb Biryani | $20.99 | $20.99 | $23.99 | |
| Egg Biryani | $15.99 | $15.99 | $17.99 | |
| Plain Basmati Rice (V, Vegan) | $4.99 | $4.99 | $5.99 | |

## Breads
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Tandoori Roti | $2.99 | $2.99 | $3.99 | |
| Tava Roti | $2.99 | $2.99 | $3.99 | |
| Butter Naan | $3.99 | $2.99 | $4.99 | |
| Garlic Naan | $3.99 | $2.99 | $4.99 | |
| Garlic Chili Naan | $4.99 | $3.99 | $5.99 | |
| Cheese Naan | $4.99 | $3.99 | $5.99 | |
| Kulcha | $7.99 | $6.99 | $7.99 | Amritsari, Onion, Paneer or Potato; served with yogurt |
| Bhatura | $3.99 | $2.99 | $4.99 | |
| Paratha | $7.99 | $6.99 | $7.99 | Aloo, Gobi, Methi or Paneer; served with yogurt |

## Desserts
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Gulab Jamun (3 pc) | $6.99 | $5.99 | $7.99 | |
| Ras Malai (3 pc) | $6.99 | $5.99 | $7.99 | |
| Ras Gulla (3 pc) | $6.99 | $5.99 | $7.99 | |
| Cham Cham (3 pc) | $6.99 | $5.99 | $7.99 | |

## Drinks
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Mango Lassi | $6.99 | $5.99 | $7.99 | |
| Sweet Lassi | $5.99 | $4.99 | $6.99 | |
| Salted Lassi | $5.99 | $4.99 | $6.99 | |
| Masala Chai | $3.99 | $3.99 | $4.99 | |
| Madras Coffee | $3.99 | $3.99 | $4.99 | Made only with milk, no water |
| Soda (Coke, Diet Coke, Sprite, Fanta) | $2.99 | $2.99 | $2.99 | |
| Rooh Afza | $2.99 | $2.99 | $3.99 | |

## Bar (dine-in only)
| Item | Price | Notes |
|---|---|---|
| American Beer | $6.99 (12 oz) · $12.99 (22 oz) | Heineken, Budweiser, Modelo, Corona |
| Indian Beer | $6.99 (12 oz) · $12.99 (22 oz) | Taj Mahal, Kingfisher, Flying Horse, Rupee |
| Liquor Shot | $8.99 | |
| Wine | $6.99 | |

## To-Go Combo Boxes (online only)
| Item | Dine-in | Clover Direct | DoorDash & Uber Eats | Notes |
|---|---|---|---|---|
| Veg Box | N/A | $15.99 | $16.99 | Two vegetarian favorites, rice, naan and side salad |
| Mixed Box | N/A | $16.99 | $17.99 | One veg and one non-veg favorite, rice, naan and side salad |
| Non-Veg Box | N/A | $18.99 | $19.99 | Two non-veg favorites, rice, naan and side salad |

## Catering & Events
- Custom catering — call (702) 897-5555 for a quote
- Royal Banquet Hall — weddings, birthdays and corporate parties; call (702) 897-5555 to book

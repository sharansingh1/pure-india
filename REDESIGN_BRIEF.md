# Pure Indian Cuisine — Website Redesign Brief (for Claude Code)

Written: 2026-12-16 · Owner contact: Sharan · Repo: this folder (Next.js 14 App Router + Tailwind + Sanity, deployed on Vercel by pushing to GitHub)

> **Claude Code: read this whole file before touching code.** It is the single source of truth for facts, design, pages, SEO/AEO and ad-policy rules. Work on a new branch `redesign`. Do not push to `main` until Sharan has reviewed the Vercel preview. Commit in small, logical steps.

---

## 0. Ground rules (non-negotiable)

1. **Never invent facts.** No made-up prices, hours, ratings, review counts, awards, press, dishes, capacities, or quotes. If something is missing, put a clearly marked `TODO(Sharan): …` in a single config file and show nothing (or a safe fallback) on the page.
2. **No fake reviews or ratings.** Delete the fake `aggregateRating` (4.8 / 150) from schema. Never add `aggregateRating` or `Review` schema for our own business. Do not show "Verified Diner" quotes.
3. **No dinner buffet.** Do not mention a dinner buffet anywhere (it may come later — keep it out).
4. **No "3 AM" / "late night"** anywhere. Restaurant closes 10 PM.
5. **The word "hookah" appears only on `/lounge`** (see §3). Everywhere else the space is "The Royal Lounge".
6. **All facts live in one file**: `src/config/site.ts` (create it). Every page, the footer, schema, `llms.txt`, and metadata read from it. One change there updates the whole site.
7. **Design and build as if the final professional photos and videos already exist** (a full shoot of food, interior, view, banquet hall and lounge is happening). Build every section around the final media described in the **Asset Manifest (§1b)**: full-bleed hero video, real banquet/lounge galleries, dish photos for every signature item, etc. Do not shrink or simplify layouts because media is "missing". Until the shoot files land, point each manifest slot at the closest existing image in `/public` (stand-in) so the site still builds and looks complete. **Remove all Unsplash/stock photos of other venues** — never use stock as a stand-in.
8. Mobile first. ~90% of visitors are on phones.

---

## 1. Source of truth — put this in `src/config/site.ts`

```
name: "Pure Indian Cuisine"
legalAddress: "1405 E Sunset Rd, Las Vegas, NV 89119"   // restaurant + banquet hall
floor: "2nd Floor (elevator available)"
phoneMain: "(702) 897-5555"  tel: "+17028975555"
phoneEvents: "(725) 999-2736"   // label as "Events & Catering"
email: "infopureindiancuisine@gmail.com"
hours: every day 11:00–22:00 (America/Los_Angeles)
takeoutDeliveryHours: every day 11:00–21:30 (last order 9:30 PM)
lunchBuffet: { days: "Daily", time: "11:00 AM – 3:00 PM", adult: 17.99, kids: 9.99, kidsAges: "5–12", under5: "Free" }
orderDirectUrl: "https://pure-indian-cuisine-las-vegas.cloveronline.com/menu/all"   // commission-free — PRIMARY order button
doordashUrl: "https://www.doordash.com/store/desi-dhaba-the-indian-kitchen-las-vegas-27897577/33366948/"   // confirmed correct
ubereatsUrl: "https://www.ubereats.com/store/pure-indian-cuisine-west-dessert-inn-rd/lGDiEfe7UoONUvq_yHV6qw" // confirmed correct
grubhubUrl: TODO(Sharan)
social: {
  instagram: "https://www.instagram.com/pureindiancuisinevegas/",
  facebook: "https://www.facebook.com/profile.php?id=61585347796529",
  tiktok: "https://www.tiktok.com/@pureindiancuisinevegas",
}
googleMapsUrl: TODO(Sharan) — share link from Google Maps for "Pure Indian Cuisine"
googleReviewUrl: TODO(Sharan) — from Google Business Profile → "Get more reviews"
googleMapsEmbedSrc: TODO(Sharan) — Google Maps → Share → Embed a map → copy the src
geo: lat 36.0719, lng -115.1337   // verify against the Maps embed
ownership: "Under new ownership since December 2025" (restaurant operated for years before; reopened under current owners Dec 14, 2025)
cuisine: Indian (North Indian, Indo-Chinese, tandoor) + Mediterranean grill
halal: true            // all meat is halal
vegetarianVegan: true  // many vegetarian dishes; vegan options
bar: "Full bar" ; happyHour: none yet (do not mention)
wifi: "Free Wi-Fi"
parking: "Free parking lot and garage, plus street parking"
tvs: true (good for watching sports)
reservations: accepted, not required (via phone/inquiry form)
view: "Big floor-to-ceiling windows on the 2nd floor, directly across the street from Harry Reid International Airport — planes take off and land right in front of you, with the whole Las Vegas Strip skyline beyond. Great by day and at night."
breakfast: none (remove "Weekend Breakfast – Coming Soon")
giftCards: none (do not add)
deliveryPartners: DoorDash, Uber Eats, Grubhub (NOT ChowNow)
catering: custom quotes only — no fixed packages or per-person prices

spaces:
  royalBanquetHall: {
    name: "Royal Banquet Hall",
    capacity: 470 guests,
    size: "10,000 sq ft (hall only)",
    features: ["Stage", "Multiple backstage rooms", "Full surround sound system", "Professional lighting system", "2 TVs + space for a projector screen", "Full bar inside the hall", "Plenty of seating and a large open floor"],
    goodFor: ["Weddings & receptions", "Sangeet & mehndi nights", "Corporate events & conferences", "Birthdays & anniversaries", "Galas, fundraisers, cultural events — any event"],
  }
  restaurantBuyout: {
    name: "The Restaurant (private booking)",
    features: ["Full bar", "Runway & Strip views", "TVs", "Buffet service available", "Dining seating"],
    capacity: TODO(Sharan)
  }
  royalLounge: {
    name: "The Royal Lounge",           // public name everywhere except /lounge
    fullName: "Royal Hookah Lounge",    // ONLY on /lounge
    address: "1405 E Sunset Rd, Suite 200, Las Vegas, NV 89119",
    capacity: 70 guests (private parties),
    features: ["Private, intimate space", "Multiple TVs", "Full sound & lighting system", "Strip view"],
    hours: TODO(Sharan)   // old code said 5 PM–2 AM; NOT confirmed — do not display until confirmed
  }
```

Menu data: keep `src/data/menu.ts` as the single menu source (Sharan is finalizing the menu — keep structure easy to edit). Rename categories to Title Case. **Add a "Mediterranean" category** (prices from Clover, verified Aug 2026; mark the file header "prices pending Sharan's final review"):
- Chicken Seekh Kebab $17.99 · Lamb Seekh Kabob $17.99 · Chicken Shish Kabob $17.99 · Lamb Shish Kabob $17.99 · Veggie Kabob $12.99 (all "served with rice, naan and salad") · Chicken Shawarma Platter $17.99 · Falafel Platter $16.99 · Hummus $9.99 · Greek Salad $9.99
- Split "Saag" correctly: Saag (no paneer) $16.99 and Saag Paneer $17.99 (already split — keep).
- Add a "Lunch Buffet" block at the top of the menu page (price, hours, kids pricing).
- Add `isVegan?`, `isHalal?` (meat items true), `isSpicy?`, `isSignature?` flags to `MenuItemData`. Only set `isVegan` where already labeled vegan; leave unknowns unset (do not guess dietary info).
- Signature dishes (for home + schema): Butter Chicken, Chicken Tikka Masala, Goat Curry, Chicken Biryani, Tandoori Chicken, Garlic Naan, Chole Bhature, Mango Lassi.

---

## 1b. Asset Manifest (final photos & videos — build for these)

Create `src/config/media.ts` exporting every slot below as `{ src, alt, width, height, poster? }`. Final files go in the listed folders with these exact names; until then `src` points to the stand-in. Swapping media later = drop files in with the same name, zero code changes. All videos: muted, looped, `playsInline`, `preload="metadata"`, poster image, MP4 (H.264) + WebM, ≤ 6 MB for hero, ≤ 3 MB others; respect `prefers-reduced-motion` (show poster instead); never autoplay on Save-Data connections.

| Slot | Final file | Use | Stand-in now |
|---|---|---|---|
| Hero video | `/videos/hero-runway-dining.mp4/.webm` + `/images/hero/hero-poster.jpg` (16:9 + 9:16 mobile crop `hero-poster-mobile.jpg`, `hero-runway-dining-mobile.mp4`) | Home hero: planes landing through the windows, food on the table, Strip at dusk | `/images/hero-background.jpg` |
| View — day | `/images/view/view-day.jpg` | View sections, airport landing page | `/view-highlight.png` |
| View — night | `/images/view/view-night.jpg` + `/videos/view-night.mp4` | View sections, "restaurant with airport view" page | `/images/restaurant-interior.png` |
| Dining room | `/images/interior/dining-room-1..4.jpg` | About, contact, private events (restaurant buyout) | `/images/restaurant-interior.png`, `/interior-highlight.png` |
| Bar | `/images/interior/bar-1..2.jpg` | Home "why guests come back", events | `/images/restaurant-interior.png` |
| Lunch buffet spread | `/images/buffet/buffet-spread.jpg`, `buffet-line-1..3.jpg`, `/videos/buffet.mp4` | `/buffet`, home buffet band | `/images/indian-buffet-food-real.png`, `/buffet-highlight.png` |
| Signature dishes | `/images/dishes/{butter-chicken,chicken-tikka-masala,goat-curry,chicken-biryani,tandoori-chicken,garlic-naan,chole-bhature,mango-lassi}.jpg` (4:5 + 1:1) | Home signature cards, menu, landing pages | `/butterchickenmain.jpg`, `/images/ctm.avif`, `/chickenbiryani.jpg`, `/images/tandoori.jpg`, `/images/chole-bhature-...webp`, etc. |
| Every menu item (optional) | `/images/dishes/<dish-slug>.jpg` | Menu item thumbnails — show photo if file exists, otherwise clean text row | none |
| Mediterranean | `/images/dishes/{chicken-shawarma-platter,falafel-platter,lamb-shish-kabob,hummus}.jpg` | Mediterranean page + section | `/menu-highlight.png` |
| Desserts | `/images/dishes/{gulab-jamun,ras-malai,jalebi-sundae}.jpg` | Menu, guides | `/images/gulab.webp`, `/dessert.png`, `/mithai.png` |
| Royal Banquet Hall | `/images/banquet/hall-wide-1..3.jpg`, `stage.jpg`, `bar.jpg`, `wedding-setup.jpg`, `corporate-setup.jpg`, `lighting.jpg`, `/videos/banquet-walkthrough.mp4` | Banquet page hero + gallery (target 12–20 photos), event-type pages | `/images/banquet-hall.png` |
| Royal Lounge | `/images/lounge/lounge-1..6.jpg`, `/videos/lounge.mp4` (no hookah visible in `lounge-1..3`; hookah may appear only in `lounge-4..6`, used only on `/lounge`) | `/lounge` (all), lounge cards elsewhere use `lounge-1..3` only | old lounge component image if real, else `/images/restaurant-interior.png` |
| Exterior | `/images/exterior/building-day.jpg`, `building-night.jpg` | Contact, about, airport landing page | `/hero-bg.png` |
| Team / chef | `/images/team/chef.jpg`, `owners.jpg` | About | none (hide block until file exists) |
| Catering | `/images/catering/catering-1..3.jpg` | `/catering` | `/images/indian-buffet-food-real.png` |
| Events (real parties) | `/images/events/event-1..8.jpg` | Gallery, birthday/corporate pages | `/images/banquet-hall.png` |
| OG images | auto-generated per page | link previews | — |

Gallery page reads all of the above folders (food, interior/view, banquet, events — not lounge hookah shots) and builds category tabs automatically.

Remove claims we don't serve: lamb vindaloo, paneer tikka masala, dosa, "chaat counters", "live tandoor stations", "Hyderabadi biryani", "North Indian only".

---

## 2. Things to delete / fix in the current code

**Delete (unused, and publicly downloadable right now):**
- `public/images/Postcard Flyer Design.html` and the whole `public/images/Postcard Flyer Design_files/` folder
- `public/images/Gulzar kular.jpeg`, `public/images/Guruji photo.jpg`, `public/images/Guruji photo.avif`
- `public/8e4da569-e96a-40cd-b843-4e7a598e7021.jpg` (10.7 MB)
- `public/images/All-you-can-eat Indian buffet in Vegas (1).png` (duplicate) — keep one, renamed `buffet-spread.png`, compressed
- `public/menu-pdf.html`, `public/file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg` (Next.js starter leftovers) — only if unused
- Components: `BuffetBanner.tsx` (wrong "all-day buffet", unverified "15% off drivers"), `Newsletter.tsx` (not wired), `MenuBook.tsx` (dinner buffet, wrong hours, "Est. 2025"), old `HookahLoungeSection.tsx`, `Testimonials.tsx` (fake). Rebuild what's needed.
- Repo clutter: `diff.txt`; move `3_MONTH_ACTION_PLAN.md`, `RANKING_IMPROVEMENTS.md`, `SEO_IMPROVEMENTS_SUMMARY.md` into `/docs`.

**Fix:**
- All wrong hours (layout metadata, schema `openingHoursSpecification`, FAQ, Plan Your Visit, Contact).
- Broken image `/images/catering-hero.png` (doesn't exist).
- Fake Google Maps embed on Contact → use `googleMapsEmbedSrc`; until provided, show a static "Get Directions" button to `googleMapsUrl` instead of a broken map.
- Gallery reads from Sanity (likely empty). Rebuild gallery from local images in `/public/images/gallery/` (array in a data file), with optional Sanity merge if Sanity returns images.
- Remove `export const dynamic = 'force-dynamic'` and unused Sanity imports from the home page; make pages static (ISR is fine).
- Logo in the header must not be an `<h1>`. Exactly one `<h1>` per page.
- Contact form uses Resend's test sender `onboarding@resend.dev`. Switch to a verified domain sender (e.g. `hello@pureindiacuisine.com`) — add `TODO(Sharan): verify domain in Resend` and keep the test sender as fallback only.
- Update Next.js to the latest 14.2.x patch (`npm i next@14 eslint-config-next@14`) and run `npm audit` for anything critical. Don't jump to a new major in this pass.
- Remove external `transparenttextures.com` background (extra request) — use a local tiny texture or CSS.

---

## 3. Google Ads / Meta Ads: hookah rule (important)

Google Ads' Tobacco policy names **"hookah lounges"** as something ads and **ad destinations** can't promote; Meta has the same rule for hookah lounges. Sharan has received warnings. So:

1. The word "hookah" (and "shisha", "tobacco", "flavors" in a smoking sense, hookah photos) appears **only on `/lounge`**. Navigation, footer, home, banquet, events pages, schema on other pages, and `llms.txt` say **"The Royal Lounge"** / "private lounge" only.
2. On `/lounge`, show the full name "Royal Hookah Lounge" and one short line that hookah is available. Add `<meta name="robots" content="index,follow">` as normal (it's a real page) — but **Google/Meta ad campaigns must never use `/lounge` as a final URL**, and ads must never mention hookah. Put this note in `docs/ADS_RULES.md`.
3. Ad landing pages = `/`, `/buffet`, `/menu`, `/royal-banquet-hall`, `/private-events`, `/catering`, `/order`. Make sure none of them contain the word hookah, hookah images, or embedded social posts showing hookah.
4. Do **not** show different content to ad reviewers vs users (that's "cloaking" and gets accounts banned). The fix is simply: those pages genuinely don't mention it.
5. Alcohol: "full bar" and cocktails are fine to mention in normal, responsible wording; no "drink specials/bottomless" language.

---

## 4. Design direction — "royal, modern, warm"

**Feel:** a Mughal palace at night overlooking a runway. Black + antique gold + deep burgundy, ornamental mandala/arch details used sparingly, big real photography, lots of breathing room. Premium but welcoming (not stiff fine-dining). Brand logo: gold mihrab/arch with Mughal floral inlay on burgundy — echo the arch shape in image frames and section dividers.

**Palette (tokens in `tailwind.config.ts` + CSS vars):**
- `ink` #0B0908 (background) · `ink-2` #15110E (cards) · `line` rgba(201,162,77,0.18)
- `gold` #C9A24D (antique) · `gold-bright` #E6C77A · `gold-deep` #8C6A24 · keep a metallic gradient for headlines only
- `burgundy` #5E0F1A · `burgundy-deep` #3A0810 (feature bands, buttons on hover)
- `ivory` #F4EDE1 (body text on dark) · `muted` #B9AE9C
- Check WCAG AA contrast for all text (ivory/muted on ink; ink on gold buttons).

**Type:** Headings `Cinzel` (keep, brand) for H1/H2 + `Cormorant Garamond` italic for accents/subtitles; body `Montserrat` (or `Inter`) 16–18px, line-height 1.6. Load via `next/font` with `display: swap`, subset latin, only weights used.

**Components / patterns:**
- Arch-shaped image frames (CSS `border-radius: 999px 999px 0 0` or SVG mask) for hero/feature photos.
- Thin gold ornamental divider (SVG) between sections; subtle mandala watermark at 3–5% opacity in a few bands.
- Gold pill primary buttons (ink text), outline secondary buttons; burgundy band sections for CTAs.
- Motion: gentle fade/slide on scroll only (Framer Motion, `prefers-reduced-motion` respected). No autoplay carousels that move content; no heavy parallax.
- Icons: lucide-react, thin stroke.
- Badges for dishes: Veg · Vegan · Halal · Spicy · Signature (small, consistent).

**Global UI (every page):**
1. **Header:** logo (text or SVG, not H1) · nav: Menu · Lunch Buffet · Events (dropdown: Royal Banquet Hall, Private Events, The Royal Lounge, Catering) · About · Contact · **[Order Online]** gold button · phone icon.
2. **Sticky mobile action bar** (bottom, phones only): **Order** (Clover) · **Call** · **Directions** · **Book Event**. Always visible, 56px tall, safe-area padding.
3. **Slim top announcement bar** (dismissible, one line): "Lunch Buffet daily 11 AM–3 PM · $17.99" → links `/buffet`.
4. **"Open now / Closed · Opens 11 AM"** indicator computed in `America/Los_Angeles` (client-side, with SSR-safe fallback text "Open daily 11 AM–10 PM").
5. **Footer:** name, full address (with 2nd floor), phone(s), email, hours (dining + takeout/delivery), buffet hours, order links (Direct, DoorDash, Uber Eats, Grubhub), social icons, quick links to every page, "Leave us a Google review" link, © year. (NAP must match Google exactly: "1405 E Sunset Rd, Las Vegas, NV 89119", "(702) 897-5555".)

---

## 5. Site map — pages to build

Every page: unique `<title>` (≤ 60 chars, format "Primary keyword | Pure Indian Cuisine"), unique meta description (≤ 155 chars, includes a reason to click), canonical, OG image, one H1, breadcrumb (except home), **at least 2 CTAs** (Order + the page's main action), and links to 3+ related pages (see §6).

### 5.1 `/` Home
H1: "Indian & Mediterranean Dining with Runway Views in Las Vegas"
1. **Hero** (full-bleed photo of the view/food in arch frame): subline "Across from Harry Reid Airport · Minutes from the Strip · Halal". Buttons: **Order Online** (Clover) · **View Menu** · **Call**. Under: open-now indicator + "Lunch Buffet daily 11–3".
2. **Three quick paths** (cards): Lunch Buffet → `/buffet` · Order for Pickup/Delivery → `/order` · Host an Event → `/private-events`.
3. **Lunch Buffet band** (burgundy): $17.99 adults · $9.99 kids 5–12 · under 5 free · 11 AM–3 PM daily · what's on it (curries, tandoori, biryani, fresh naan, desserts, Mediterranean favorites) → `/buffet`.
4. **Signature dishes** (6 cards with photo, price, badges) → each links to `/menu#dish-slug`; Order button.
5. **The View** section: big photo/video slot, copy about watching planes take off and land right across the street + the whole Strip skyline, day or night. CTA: "Reserve a table" (tel) / "Plan a group dinner" → `/private-events`.
6. **Indian + Mediterranean** split feature → `/menu#mediterranean`, `/mediterranean-grill-las-vegas`.
7. **Events teaser**: Royal Banquet Hall (470 guests, 10,000 sq ft, stage, full bar) · The Royal Lounge (70 guests, private) · Restaurant buyout → `/private-events`.
8. **Catering** teaser → `/catering`.
9. **Why guests come back** (facts only): Halal · Vegetarian & vegan options · Full bar · Free Wi-Fi · Free parking · TVs for the game.
10. **Reviews**: 3 real Google review quotes chosen by Sharan (`TODO(Sharan)`) with first name + date; "Read our Google reviews" (googleMapsUrl) and "Leave a review" (googleReviewUrl). Hide the section until quotes are filled.
11. **Visit**: hours, address, map/directions, parking, elevator → `/contact`.
12. **FAQ** (6 questions, same answers as `/faq`).
13. **Stay in the loop** signup (email + optional phone) → Resend (see §8). Copy: "Get buffet updates, events and new dishes." (No discount promise unless Sharan adds one.)

### 5.2 `/menu` (move from `/food-menu`; 301 `/food-menu` → `/menu`, remove the old `/menu`→`/food-menu` redirect)
H1: "Menu — Indian & Mediterranean Food in Las Vegas"
- Sticky category chips (Buffet, Appetizers, Indo-Chinese, Non-Veg Curry, Veg Curry, Grills, Mediterranean, Rice, Breads, Desserts, Drinks, Meal Specials, To-Go Boxes). Each category and each item has an anchor id.
- Lunch Buffet block at top. Badges legend actually used on items.
- Note: "Dine-in prices. Online/delivery prices may differ." + Order buttons (Direct primary).
- **HTML text, never PDF.** Menu schema (Menu → MenuSection → MenuItem with offers.price, `suitableForDiet` only where known: VegetarianDiet, VeganDiet, HalalDiet).

### 5.3 `/buffet` — Lunch Buffet (the "hidden" buffet page, now a real page)
H1: "Indian Lunch Buffet in Las Vegas — Daily 11 AM–3 PM"
Price table (adult $17.99 / kids 5–12 $9.99 / under 5 free), what's typically on it (rotating curries, tandoori, biryani, vegetarian dishes, fresh naan, salads/raita, desserts, Mediterranean favorites — say "rotates daily"), halal note, view photo, "no reservation needed; groups of 10+ please call", FAQ (4), CTAs: Get Directions · Call · Order Online (for takeout). Schema: Restaurant + an `Offer`/FAQPage. **No dinner buffet.**

### 5.4 `/royal-banquet-hall` (301 from `/party` and `/banquet`)
H1: "Royal Banquet Hall — Las Vegas Event Venue for up to 470 Guests"
Hero, quick facts row (470 guests · 10,000 sq ft · Stage + backstage rooms · Surround sound & lighting · Full bar · 2 TVs + projector space), event types, "In-house Indian & Mediterranean catering" (custom menus), layout/seating flexibility, photos (real only; placeholders until shoot), **"Smaller party? The Royal Lounge fits 70"** card → `/lounge` (no hookah word here), "Or book the restaurant with runway views" → `/private-events`, FAQ, **inquiry form** (§8) + Call events line. Schema: `EventVenue` (maximumAttendeeCapacity 470, floorSize 10000 sq ft, containedInPlace = the restaurant).

### 5.5 `/lounge` — The Royal Lounge (only page allowed to say hookah)
H1: "The Royal Lounge — Private Lounge with Strip Views"
Intro as a lounge (vibe, Strip view, TVs, sound & lighting, perfect for intimate parties up to 70), one clear line: "Hookah is available in the lounge (Royal Hookah Lounge, Suite 200)." Hours only when confirmed. Book a private party form (prefill space=Lounge). Link back to Royal Banquet Hall and `/private-events`. Note in code comment: **never use as an ad landing page.** If a 21+ policy applies, show it (`TODO(Sharan)` confirm age policy).

### 5.6 `/private-events`
H1: "Private Events & Party Venues in Las Vegas"
Comparison of the three spaces (table/cards): Royal Banquet Hall (470) · The Restaurant buyout (capacity TODO, views, buffet available, full bar) · The Royal Lounge (70). Each → its page. Then event type links (5.7), process ("1. Send inquiry → 2. We call you within 24 hours → 3. Tour & menu tasting → 4. Celebrate") — only include steps Sharan confirms (`TODO`), inquiry form.

### 5.7 Event-type pages (real, distinct content — not copies)
- `/events/indian-weddings-las-vegas` — receptions, sangeet, mehndi, stage + backstage rooms for bridal party, lighting/sound, 470 guests, in-house Indian catering, halal.
- `/events/corporate-events-las-vegas` — convention groups, team dinners, presentations (projector space, TVs, sound), near convention centers & airport, Wi-Fi, group buffet.
- `/events/birthday-party-venue-las-vegas` — birthdays/anniversaries/baby showers across hall, lounge, restaurant; view as a backdrop.
Each: unique copy (300–600 words), FAQ (3–4), inquiry form, links to the hall + lounge + catering.

### 5.8 `/catering`
H1: "Indian Catering in Las Vegas — Custom Menus for Any Event"
No packages or prices. How it works, what we cater (weddings, offices, parties), sample dishes from the real menu, halal + vegetarian, pickup or delivery/setup (`TODO(Sharan)` confirm delivery/setup service), **catering quote form** (date, guests, location, pickup/delivery, budget optional), Call events line.

### 5.9 `/order`
H1: "Order Indian Food Online — Pickup & Delivery"
Primary big card: **Order Direct** (Clover — "best prices, no app fees"). Secondary: DoorDash, Uber Eats, Grubhub, Call. Takeout/delivery hours 11 AM–9:30 PM. All "Order Online" buttons site-wide link **directly to Clover** (with `?utm_source=website&utm_medium=button&utm_campaign=<page>`), not to this page; this page exists for search + the delivery-app options.

### 5.10 Search landing pages (each must be genuinely useful, unique, and true)
- `/indian-restaurant-near-las-vegas-airport` — directions from Harry Reid (terminals, rideshare tip), dining with plane views, quick bites for travelers/crews, takeout before a flight, hours. Strong for "Indian food near airport".
- `/halal-indian-food-las-vegas` — halal meats, list of halal dishes from the menu, buffet is halal, Mediterranean grill.
- `/vegetarian-indian-food-las-vegas` — all vegetarian dishes from menu data (auto-listed), vegan options where flagged, buffet vegetarian selection.
- `/mediterranean-grill-las-vegas` — kabobs, shawarma, falafel, hummus from menu data.
- `/las-vegas-restaurant-with-airport-view` — the view: plane spotting while you eat, best seats, day vs night, Strip skyline, group dinners.
Do not create city-swap pages (e.g., "Indian food Henderson/Summerlin") — Google treats templated city pages as doorway spam.

### 5.11 `/about` — Our Story
H1: "Our Story". New-ownership story (reopened Dec 2025 under new owners; the restaurant has served Las Vegas for years), what we stand for (authentic food, halal, hospitality, the view), team/chef `TODO(Sharan)`. Replace "Est. 2024". Organization schema.

### 5.12 `/gallery`
Categories: Food · Dining Room & View · Royal Banquet Hall · Events. Local images (lightweight, `next/image`, lazy). No hookah photos here.

### 5.13 `/contact` (Visit & Contact)
H1: "Visit Pure Indian Cuisine". Address (2nd floor, elevator), real map embed, directions from the Strip and from the airport, parking, hours table, phones (labeled), email, contact form. Remove the unused "Reservations" claim unless we add a reservation form — we DO: "Reserve a table" form (name, phone, date, time, party size) that emails the restaurant (and a note: "We'll confirm by phone/text").

### 5.14 `/faq`
20–30 real questions in answer-first style (first sentence answers fully). Groups: Visit (hours, parking, elevator, Wi-Fi, reservations, kids), Food (halal, vegetarian/vegan, spice levels, buffet price/time, Mediterranean), Ordering (delivery partners, direct ordering), Events (capacities, catering, bar, stage/AV), Lounge (only "The Royal Lounge fits 70 for private parties" — no hookah wording here). FAQPage schema.

### 5.15 `/guides` (light AEO content — 3 starter articles, factual)
- "First time at an Indian restaurant? What to order" (uses our real dishes)
- "Watching planes land at Harry Reid while you eat" (our view; tips; best times = Sharan TODO)
- "What's on our Indian lunch buffet" (rotating dishes, price, hours)
Article schema, author "Pure Indian Cuisine", dated. Each links to menu/buffet/order.

### Redirects (`next.config.mjs`)
`/food-menu`→`/menu`, `/party`→`/royal-banquet-hall`, `/banquet`→`/royal-banquet-hall`, `/hookah`→`/lounge`, `/events`→`/private-events`. All 301.

---

## 6. Internal linking (put CTAs "in their faces")

- Every page: header Order button, sticky mobile bar, footer links.
- Home → every main page. Menu ↔ Buffet ↔ Order. Banquet ↔ Lounge ↔ Private Events ↔ Catering ↔ each event-type page. Landing pages → Menu + Order + Buffet + Contact.
- Use descriptive anchor text ("Indian lunch buffet", "Royal Banquet Hall"), not "click here".
- Each dish on the menu has an id so other pages can deep-link.

---

## 7. SEO (technical + on-page)

- `src/app/sitemap.ts`: all pages with real `lastModified` (build time is OK), remove fake "daily" frequencies.
- `robots.txt`: keep AI crawlers allowed; disallow `/studio/` and `/api/`.
- **Schema (JSON-LD), generated from `site.ts`:**
  - Site-wide `Restaurant` (@id `https://pureindiacuisine.com/#restaurant`): name, url, logo, image[], telephone, email, address (PostalAddress), geo, `openingHoursSpecification` 11:00–22:00 daily, `servesCuisine` ["Indian","North Indian","Indo-Chinese","Mediterranean","Halal"], priceRange "$$", `acceptsReservations` true, `hasMenu` → /menu, `sameAs` [Instagram, Facebook, TikTok, Google Maps URL, Yelp (TODO)], `amenityFeature` (Free Wi-Fi, Free parking, Full bar, Wheelchair accessible/elevator, Airport view). **No aggregateRating.**
  - `/menu`: `Menu` with sections/items/prices.
  - Banquet: `EventVenue`. Lounge: `BarOrPub` or `NightClub`? → use `LocalBusiness` subtype `BarOrPub` with address Suite 200 — on `/lounge` only.
  - `FAQPage` on `/faq`, `/buffet`, banquet, event pages (questions visible on page).
  - `BreadcrumbList` everywhere except home. `WebSite` + `Organization` on home.
- Titles/H1s include the money phrases naturally: "Indian restaurant Las Vegas", "Indian lunch buffet Las Vegas", "halal", "near Las Vegas airport", "banquet hall Las Vegas", "Indian catering Las Vegas", "Mediterranean".
- Images: compress (target < 250 KB hero, < 120 KB cards), WebP/AVIF via `next/image`, explicit sizes, descriptive alt text (what's in the photo + place), hero `priority`.
- Core Web Vitals targets (mobile): LCP < 2.5 s, CLS < 0.1, INP < 200 ms. Lighthouse mobile ≥ 90 on Performance, Accessibility, Best Practices, SEO.
- OG images: generate a branded 1200×630 OG image per page (Next `opengraph-image.tsx`) with page title + gold arch.
- Remove meta `keywords`; fix duplicate brand name in titles; `metadataBase` stays `https://pureindiacuisine.com`. Pick one host (non-www) and make sure Vercel redirects www → non-www.

---

## 8. Forms & integrations

- One reusable `<InquiryForm type="event|catering|reservation|contact" />` → server action → Resend email to `infopureindiancuisine@gmail.com` (subject prefix by type), reply-to = guest. Fields:
  - event: name, phone, email, event type, date, guest count, space (Banquet Hall / Restaurant / Lounge / Not sure), message.
  - catering: name, phone, email, date, guests, pickup or delivery, address, message.
  - reservation: name, phone, date, time, party size, notes.
- Spam: honeypot field + simple rate limit; validate with zod. Show success state + "We'll call you within one business day" (`TODO(Sharan)` confirm wording).
- Newsletter signup: Resend Audiences (`RESEND_AUDIENCE_ID` env) — add contact; if env missing, email the address to the inbox instead.
- Env vars to document in `.env.example`: `RESEND_API_KEY`, `RESEND_FROM`, `RESEND_AUDIENCE_ID`, `NEXT_PUBLIC_GA_ID`.

## 9. Analytics & tracking

- GA4 via `@next/third-parties/google` (`NEXT_PUBLIC_GA_ID`, `TODO(Sharan)`), plus `@vercel/analytics`.
- Events: `click_order_direct`, `click_order_doordash/ubereats/grubhub`, `click_call`, `click_directions`, `submit_event_inquiry`, `submit_catering`, `submit_reservation`, `newsletter_signup`. Add `data-track` attributes and one small helper.
- UTM on all outbound order links.

## 10. AEO — so ChatGPT, Gemini, Perplexity & Google AI recommend us

1. **`/llms.txt`** (route handler, generated from `site.ts`): one-line description, what makes us different (runway + Strip view, halal, Indian + Mediterranean, lunch buffet price/hours, banquet hall 470 guests / 10,000 sq ft, private lounge 70, full bar, catering), address, hours, phone, links to key pages. **No "hookah" in llms.txt.**
2. **Answer-first copy**: every page starts with a 1–2 sentence factual summary (who/what/where/price/hours) before any flowery text.
3. **Visible FAQs** on key pages + FAQPage schema (questions people actually ask: "Is it halal?", "How much is the buffet?", "Can I watch planes land?", "How many guests does the banquet hall hold?").
4. **Consistent facts** everywhere (site, schema, llms.txt, Google, Yelp, Apple Maps, delivery apps) — that's why everything reads from `site.ts`.
5. **Entity links**: `sameAs` to all real profiles; About page states ownership and history plainly.
6. Allow AI crawlers in robots.txt (already done) and keep pages server-rendered (no content hidden behind client-only JS).

## 11. Content voice

Warm, confident, specific, short sentences. Royal but not stuffy. Always concrete facts (prices, hours, capacities). Example hero copy:
- "Indian & Mediterranean dining with front-row runway views."
- "Watch planes take off across the street while the Strip lights up — and dig into butter chicken, tandoori and fresh naan."
- Buffet: "Lunch Buffet, every day 11–3. $17.99. Kids 5–12 $9.99. Under 5 eat free."
- Banquet: "The Royal Banquet Hall: 10,000 sq ft, up to 470 guests, a stage, backstage rooms, full sound and lighting, and its own full bar."
- Lounge (non-lounge pages): "Planning something smaller? The Royal Lounge hosts private parties of up to 70 with Strip views, TVs and full sound & lighting."

## 12. QA checklist before Sharan reviews the preview

- [ ] `npm run build` passes; `npm run lint` clean; no console errors.
- [ ] Search the repo/build output: no "3 AM", "late night", "dinner buffet", "9pm", "8pm", "11 AM - 3 PM & 6 PM", "4.8", "Verified Diner", "unsplash", "vindaloo", "Est. 2024", "Coming Soon".
- [ ] "hookah" appears only in `/lounge` files.
- [ ] Every page: 1 H1, title, description, canonical, OG image, breadcrumb schema; Rich Results Test passes for home, menu, banquet, faq.
- [ ] Phone links are `tel:+17028975555`; every Order button goes to Clover with UTM.
- [ ] Sticky mobile bar works on iPhone + Android widths (375, 390, 414); no horizontal scroll.
- [ ] Lighthouse mobile ≥ 90 (Perf/A11y/BP/SEO) on home, menu, banquet.
- [ ] All redirects return 301. `sitemap.xml` and `llms.txt` load.
- [ ] Forms send test emails successfully (or show a clear error).
- [ ] List every remaining `TODO(Sharan)` in a final message so Sharan can fill them.

## 13. Open items for Sharan (fill in `site.ts`)

Google Maps share link · Google review link · Google Maps embed src · Grubhub link · Royal Lounge hours + age policy · Restaurant buyout capacity · catering delivery/setup yes/no · 3 favorite real Google reviews (quote, first name, date) · Resend domain verification · GA4 ID · Yelp URL (once claimed) · drop final photos/videos into the Asset Manifest folders (§1b) with the exact file names.

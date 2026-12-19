import { site } from "@/config/site";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    "Indian restaurant in Las Vegas with runway views directly across from Harry Reid International Airport, and the Strip skyline beyond.",
    "",
    "## What makes us different",
    "- Floor-to-ceiling dining room windows facing the runway and the Strip",
    `- ${site.halalNote}`,
    "- Indian menu (curries, tandoori, biryani, Indo-Chinese)",
    `- Daily lunch buffet, ${site.lunchBuffet.time}: $${site.lunchBuffet.adultPrice} adults, $${site.lunchBuffet.kidsPrice} kids ${site.lunchBuffet.kidsAges}, under 5 free`,
    `- Royal Banquet Hall: ${site.spaces.royalBanquetHall.size}, up to ${site.spaces.royalBanquetHall.capacity} guests`,
    `- Private lounge for parties up to ${site.spaces.royalLounge.capacity} guests`,
    "- Full bar",
    "- Custom catering for weddings, offices and parties",
    "",
    "## Facts",
    `Address: ${site.legalAddress} (${site.floor})`,
    `Hours: ${site.hours.label}`,
    `Takeout/Delivery: ${site.takeoutDeliveryHours.label}`,
    `Phone: ${site.phoneMain}`,
    `Events & Catering: ${site.phoneEvents}`,
    `Email: ${site.email}`,
    "",
    "## Key pages",
    `${site.url}/ — Home`,
    `${site.url}/menu — Full menu`,
    `${site.url}/buffet — Lunch buffet`,
    `${site.url}/royal-banquet-hall — Banquet hall (470 guests)`,
    `${site.url}/private-events — Private events`,
    `${site.url}/catering — Catering`,
    `${site.url}/order — Order online`,
    `${site.url}/about — Our story`,
    `${site.url}/faq — FAQ`,
    `${site.url}/gallery — Photo & video gallery`,
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

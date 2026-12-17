import { site } from "@/config/site";

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

// Build a breadcrumb trail. Pass the trailing crumbs after Home;
// e.g. buildBreadcrumbs([{ name: "Menu", path: "/menu" }])
export function buildBreadcrumbs(trail: { name: string; path: string }[]) {
  return [
    { name: "Home", url: site.url },
    ...trail.map((t) => ({ name: t.name, url: `${site.url}${t.path}` })),
  ];
}

// Plain helper (no "use client") — safe to call from Server Components.
export function orderUrlWithUtm(baseUrl: string, page: string) {
  const url = new URL(baseUrl);
  url.searchParams.set("utm_source", "website");
  url.searchParams.set("utm_medium", "button");
  url.searchParams.set("utm_campaign", page);
  return url.toString();
}

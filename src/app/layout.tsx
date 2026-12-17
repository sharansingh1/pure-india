import type { Metadata } from "next";
import { Cinzel, Montserrat, Cormorant_Garamond } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import NavbarWrapper from "@/components/NavbarWrapper";
import Footer from "@/components/Footer";
import { site } from "@/config/site";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  style: ["italic"],
  weight: ["400", "500"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Pure Indian Cuisine | Indian & Mediterranean Dining Las Vegas",
    template: "%s | Pure Indian Cuisine",
  },
  description:
    "Indian & Mediterranean dining with runway views across from Harry Reid Airport. Halal, vegetarian & vegan options, daily lunch buffet, full bar, and the Royal Banquet Hall for up to 470 guests.",
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.jpg", sizes: "any" },
      { url: "/icon.jpg", type: "image/jpeg" },
    ],
    apple: [{ url: "/icon.jpg", sizes: "180x180" }],
    shortcut: "/icon.jpg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Pure Indian Cuisine | Indian & Mediterranean Dining Las Vegas",
    description:
      "Indian & Mediterranean dining with runway views across from Harry Reid Airport. Halal, daily lunch buffet, full bar, and a 470-guest banquet hall.",
    images: [
      { url: "/images/hero-background.jpg", width: 1200, height: 630, alt: `${site.name} dining room` },
      { url: "/icon.jpg", width: 512, height: 512, alt: `${site.name} logo` },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pure Indian Cuisine | Indian & Mediterranean Dining Las Vegas",
    description:
      "Indian & Mediterranean dining with runway views across from Harry Reid Airport.",
    images: ["/images/hero-background.jpg"],
    creator: "@pureindiancuisinevegas",
    site: "@pureindiancuisinevegas",
  },
  alternates: {
    canonical: site.url,
  },
  verification: {
    google: "7eenxrb-UaXIQ4DLnFxcxULAkx959LSRrOj2nN5tX3o",
  },
  category: "Restaurant",
  other: {
    "geo.region": "US-NV",
    "geo.placename": "Las Vegas",
    "geo.position": `${site.geo.lat};${site.geo.lng}`,
    ICBM: `${site.geo.lat}, ${site.geo.lng}`,
  },
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cinzel.variable} ${cormorant.variable} ${montserrat.variable} antialiased bg-ink text-ivory`}
      >
        <NavbarWrapper />
        {children}
        <Footer />
        <Analytics />
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}

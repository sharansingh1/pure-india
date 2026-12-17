"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import AnnouncementBar from "./AnnouncementBar";
import StickyMobileBar from "./StickyMobileBar";

export default function NavbarWrapper() {
  const pathname = usePathname();

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <StickyMobileBar />
    </>
  );
}

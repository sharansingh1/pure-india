"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Navbar, { NAVBAR_HEIGHT } from "./Navbar";
import AnnouncementBar, { ANNOUNCEMENT_HEIGHT } from "./AnnouncementBar";
import StickyMobileBar from "./StickyMobileBar";

// The announcement bar and navbar are both fixed, stacked on top of each
// other with known, constant heights. This component is the single source
// of truth for the combined header height: it renders a spacer of exactly
// that height (so page content never starts underneath either fixed bar)
// and publishes the same number as --header-height on <html>, so any
// sticky element further down the tree (e.g. the menu/gallery category
// bars) can stick right below the header without hardcoding a guess.
export default function NavbarWrapper() {
  const pathname = usePathname();
  const [announcementVisible, setAnnouncementVisible] = useState(true);

  const announcementHeight = announcementVisible ? ANNOUNCEMENT_HEIGHT : 0;
  const totalHeaderHeight = NAVBAR_HEIGHT + announcementHeight;

  useEffect(() => {
    document.documentElement.style.setProperty("--header-height", `${totalHeaderHeight}px`);
  }, [totalHeaderHeight]);

  if (pathname?.startsWith("/studio")) {
    return null;
  }

  return (
    <>
      {announcementVisible && (
        <AnnouncementBar onDismiss={() => setAnnouncementVisible(false)} />
      )}
      <Navbar topOffset={announcementHeight} />
      <div style={{ height: totalHeaderHeight }} aria-hidden="true" />
      <StickyMobileBar />
    </>
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Phone } from "lucide-react";
import { site } from "@/config/site";
import { track } from "@/lib/track";
import { orderUrlWithUtm } from "@/lib/url";

const eventLinks = [
  { name: "Royal Banquet Hall", href: "/royal-banquet-hall" },
  { name: "Private Events", href: "/private-events" },
  { name: "The Royal Lounge", href: "/lounge" },
  { name: "Catering", href: "/catering" },
];

const navLinks = [
  { name: "Menu", href: "/menu" },
  { name: "Lunch Buffet", href: "/buffet" },
  { name: "Events", href: "/private-events", dropdown: eventLinks },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

function NavLink({ name, href, active }: { name: string; href: string; active: boolean }) {
  return (
    <Link
      href={href}
      className={`relative font-montserrat text-xs tracking-[0.2em] uppercase whitespace-nowrap transition-colors duration-300 hover:text-gold pb-1 ${
        active ? "text-gold" : "text-muted"
      }`}
    >
      {name}
      {active && (
        <span className="absolute -bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-1">
          <span className="h-px w-3 bg-gold" />
          <span className="w-1 h-1 rotate-45 bg-gold" />
          <span className="h-px w-3 bg-gold" />
        </span>
      )}
    </Link>
  );
}

// Fixed height at every breakpoint and scroll state — only the background,
// blur and shadow change on scroll, never the height. That keeps the
// combined fixed-header height (this + the announcement bar) a known,
// constant number that NavbarWrapper can reserve space for, so page
// content never starts underneath the fixed header.
export const NAVBAR_HEIGHT = 80; // px — matches h-20 below

export default function Navbar({ topOffset = 0 }: { topOffset?: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        style={{ top: topOffset }}
        className={`fixed left-0 w-full z-50 h-20 py-5 transition-[background-color,box-shadow,border-color] duration-300 border-b ${
          scrolled
            ? "bg-black/80 backdrop-blur-md border-gold/25 shadow-[0_4px_30px_-10px_rgba(201,162,77,0.35)]"
            : "bg-gradient-to-b from-black/40 to-transparent border-transparent"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center h-full gap-4">
          <Link
            href="/"
            aria-label="Pure Indian Cuisine — home"
            className={`relative z-50 group shrink-0 transition-opacity duration-300 ${
              isOpen ? "opacity-0 lg:opacity-100" : "opacity-100"
            }`}
          >
            <span className="font-cinzel text-base sm:text-xl md:text-2xl font-bold tracking-widest whitespace-nowrap">
              <span className="text-ivory group-hover:text-gold-bright transition-colors duration-300">PURE </span>
              <span className="gold-metal-text">INDIAN CUISINE</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) =>
              link.dropdown ? (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => setEventsOpen(true)}
                  onMouseLeave={() => setEventsOpen(false)}
                >
                  <Link
                    href={link.href}
                    className="font-montserrat text-xs tracking-[0.2em] uppercase text-muted hover:text-gold transition-colors flex items-center gap-1 whitespace-nowrap"
                  >
                    {link.name}
                    <ChevronDown size={12} />
                  </Link>
                  <AnimatePresence>
                    {eventsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className="absolute top-full left-0 pt-3 w-56"
                      >
                        <div className="bg-ink-2 border border-gold/25 rounded-sm shadow-2xl py-2">
                          {link.dropdown.map((d) => (
                            <Link
                              key={d.href}
                              href={d.href}
                              className="block px-4 py-2 text-xs tracking-wide text-ivory hover:text-gold hover:bg-ink transition-colors whitespace-nowrap"
                            >
                              {d.name}
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <NavLink key={link.name} name={link.name} href={link.href} active={pathname === link.href} />
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={`tel:${site.phoneMainTel}`}
              onClick={() => track("click_call", { page: pathname || "/" })}
              aria-label="Call Pure Indian Cuisine"
              className="text-muted hover:text-gold transition-colors"
            >
              <Phone size={18} />
            </a>
            <a
              href={orderUrlWithUtm(site.orderDirectUrl, pathname || "/")}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("click_order_direct", { page: pathname || "/" })}
              className="btn-gold px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] whitespace-nowrap"
            >
              Order Online
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="lg:hidden relative z-50 text-gold hover:text-ivory transition-colors"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-ink/98 backdrop-blur-xl flex flex-col items-center justify-center z-40 overflow-y-auto py-24"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.07 }}
                  className="flex flex-col items-center gap-3"
                >
                  <Link
                    href={link.href}
                    className={`font-cinzel text-2xl text-ivory hover:text-gold transition-colors ${
                      pathname === link.href ? "gold-metal-text" : ""
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </Link>
                  {link.dropdown && (
                    <div className="flex flex-col items-center gap-2">
                      {link.dropdown.map((d) => (
                        <Link
                          key={d.href}
                          href={d.href}
                          className="font-montserrat text-sm text-muted hover:text-gold"
                          onClick={() => setIsOpen(false)}
                        >
                          {d.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: navLinks.length * 0.07 }}
                className="pt-4"
              >
                <a
                  href={orderUrlWithUtm(site.orderDirectUrl, pathname || "/")}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    track("click_order_direct", { page: pathname || "/" });
                    setIsOpen(false);
                  }}
                  className="btn-gold px-12 py-4 rounded-full font-cinzel font-bold text-lg uppercase tracking-widest"
                >
                  Order Online
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

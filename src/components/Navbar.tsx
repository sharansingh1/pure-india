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
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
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
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ink/90 backdrop-blur-md py-3 shadow-lg border-b border-line h-16"
            : "bg-transparent py-5 h-20"
        }`}
      >
        <div className="container mx-auto px-4 flex justify-between items-center h-full">
          <Link
            href="/"
            aria-label="Pure Indian Cuisine — home"
            className={`relative z-50 group transition-opacity duration-300 ${
              isOpen ? "opacity-0 lg:opacity-100" : "opacity-100"
            }`}
          >
            <span className="font-cinzel text-xl md:text-2xl font-bold text-ivory tracking-widest group-hover:text-gold transition-colors duration-300">
              PURE <span className="text-gold-gradient">INDIAN CUISINE</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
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
                    className="font-montserrat text-xs tracking-[0.2em] uppercase text-muted hover:text-gold transition-colors flex items-center gap-1"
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
                        <div className="bg-ink-2 border border-line rounded-sm shadow-xl py-2">
                          {link.dropdown.map((d) => (
                            <Link
                              key={d.href}
                              href={d.href}
                              className="block px-4 py-2 text-xs tracking-wide text-ivory hover:text-gold hover:bg-ink transition-colors"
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
                <Link
                  key={link.name}
                  href={link.href}
                  className={`font-montserrat text-xs tracking-[0.2em] uppercase transition-colors duration-300 hover:text-gold ${
                    pathname === link.href ? "text-gold font-medium" : "text-muted"
                  }`}
                >
                  {link.name}
                </Link>
              )
            )}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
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
              className="px-6 py-2.5 bg-gold hover:bg-gold-bright text-ink text-[10px] font-black uppercase tracking-[0.2em] rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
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
                      pathname === link.href ? "text-gold" : ""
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
                  className="px-12 py-4 bg-gold text-ink font-cinzel font-bold text-lg uppercase tracking-widest rounded-full"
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

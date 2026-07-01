"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const LINKS = [
  { label: "Design", href: "#exterior" },
  { label: "Interior", href: "#interior" },
  { label: "Technology", href: "#technology" },
  { label: "Specs", href: "#specifications" },
  { label: "Configure", href: "#configurator" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.4, duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5 transition-colors duration-500 ${
        scrolled ? "bg-void/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <a href="#top" className="font-display text-2xl tracking-wide text-chrome">
        LUMEN
      </a>

      <nav className="hidden md:flex items-center gap-8">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hud-label text-chrome/70 hover:text-led transition-colors"
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="#booking"
        className="hud-label border border-amber/60 text-amber px-4 py-2 hover:bg-amber hover:text-void transition-colors"
      >
        Test Drive
      </a>
    </motion.header>
  );
}

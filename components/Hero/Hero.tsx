"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { useCarStore } from "@/store/useCarStore";

export default function Hero() {
  const setLightsOn = useCarStore((s) => s.setLightsOn);

  useEffect(() => {
    const timer = setTimeout(() => setLightsOn(true), 900);
    return () => clearTimeout(timer);
  }, [setLightsOn]);

  return (
    <section
      id="top"
      className="relative h-screen w-full overflow-hidden bg-void flex flex-col items-center justify-center"
    >
      {/* Smoke / atmosphere */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.35, 0.15] }}
        transition={{ duration: 3.5, times: [0, 0.5, 1], ease: "easeOut" }}
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 65%, rgba(199,203,209,0.18), transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      {/* Headlight ignition dots */}
      <div className="relative flex gap-24 md:gap-40 mb-10">
        {[0, 1].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 + i * 0.15, duration: 0.6, ease: "easeOut" }}
            className="relative h-3 w-3 md:h-4 md:w-4 rounded-full bg-amber"
            style={{ boxShadow: "0 0 40px 12px rgba(242,166,90,0.65)" }}
          />
        ))}
      </div>

      {/* Logo */}
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.9, ease: "easeOut" }}
        className="font-display text-6xl md:text-8xl tracking-wide text-chrome"
      >
        LUMEN
      </motion.h1>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 0.9 }}
        className="hud-label mt-4 text-chrome/70"
      >
        Light in Motion
      </motion.p>

      {/* Explore CTA */}
      <motion.a
        href="#reveal"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.8, duration: 0.8 }}
        className="mt-12 hud-label border border-chrome/30 px-6 py-3 text-chrome/80 hover:border-amber hover:text-amber transition-colors"
      >
        Scroll to Explore
      </motion.a>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0], y: [0, 8, 0] }}
        transition={{ delay: 3.4, duration: 1.8, repeat: Infinity }}
        className="absolute bottom-8 h-8 w-px bg-chrome/40"
      />
    </section>
  );
}

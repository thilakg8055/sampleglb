"use client";

import { motion } from "framer-motion";
import { useCarStore } from "@/store/useCarStore";

const FEATURES = [
  "Ambient lighting",
  "Digital instrument cluster",
  "Heated & ventilated seats",
  "Panoramic roof",
  "Yoke steering wheel",
];

export default function Interior() {
  const doorsOpen = useCarStore((s) => s.doorsOpen);
  const toggleDoors = useCarStore((s) => s.toggleDoors);

  return (
    <section id="interior" className="relative bg-graphite py-32">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <span className="hud-label text-led">Interior</span>
        <h2 className="font-display text-4xl md:text-6xl text-chrome mt-3 mb-10">
          Step inside.
        </h2>

        <button
          onClick={toggleDoors}
          className="hud-label border border-amber/60 text-amber px-6 py-3 hover:bg-amber hover:text-void transition-colors mb-16"
        >
          {doorsOpen ? "Close Doors" : "Open Doors"}
        </button>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-left">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="border-t border-chrome/15 pt-4"
            >
              <span className="text-sm text-chrome/70">{f}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-10 text-chrome/40 text-sm">
          Door-open animation needs a model with separate door meshes — swap
          in one that has them and this toggle will drive it automatically.
        </p>
      </div>
    </section>
  );
}

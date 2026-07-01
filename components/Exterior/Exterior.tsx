"use client";

import { motion } from "framer-motion";

const DETAILS = [
  { label: "LED DRL", copy: "Signature daytime running lights, sculpted as a single continuous light bar." },
  { label: "Alloy Wheels", copy: "21-inch forged alloys, milled to reduce unsprung weight without losing presence." },
  { label: "Panoramic Sunroof", copy: "Edge-to-edge glass that floods the cabin with light on every drive." },
  { label: "Active Grille", copy: "Shutters open and close automatically to balance cooling and aerodynamics." },
  { label: "Sequential Tail Lamps", copy: "A full-width light signature that sweeps on with every lock and unlock." },
];

export default function Exterior() {
  return (
    <section id="exterior" className="relative bg-void py-32">
      <div className="mx-auto max-w-4xl px-6">
        <span className="hud-label text-led">Exterior</span>
        <h2 className="font-display text-4xl md:text-6xl text-chrome mt-3 mb-20">
          Every surface, considered.
        </h2>

        <div className="flex flex-col divide-y divide-chrome/10">
          {DETAILS.map((d, i) => (
            <motion.div
              key={d.label}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15%" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-4 md:gap-12 py-8"
            >
              <span className="font-display text-2xl md:text-3xl text-amber whitespace-nowrap">
                {d.label}
              </span>
              <p className="text-chrome/60 max-w-md">{d.copy}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

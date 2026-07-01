"use client";

import { motion } from "framer-motion";

const SPECS: [string, string][] = [
  ["Engine", "2.0L Turbo"],
  ["Transmission", "8-Speed Automatic"],
  ["Power", "265 HP"],
  ["Torque", "370 Nm"],
  ["Mileage", "18 km/l"],
  ["Drivetrain", "All-Wheel Drive"],
];

export default function Specs() {
  return (
    <section id="specifications" className="relative bg-graphite py-32">
      <div className="mx-auto max-w-3xl px-6">
        <span className="hud-label text-led">Specifications</span>
        <h2 className="font-display text-4xl md:text-6xl text-chrome mt-3 mb-16">
          By the numbers.
        </h2>

        <div className="font-mono">
          {SPECS.map(([label, value], i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-baseline justify-between border-b border-chrome/10 py-4"
            >
              <span className="text-chrome/50 text-sm uppercase tracking-widest">{label}</span>
              <span className="text-chrome text-lg">{value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

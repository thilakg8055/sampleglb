"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate } from "framer-motion";

type Stat = {
  label: string;
  value: number;
  suffix: string;
  decimals?: number;
};

const STATS: Stat[] = [
  { label: "0–100 km/h", value: 3.8, suffix: "sec", decimals: 1 },
  { label: "Horsepower", value: 450, suffix: "HP" },
  { label: "Top Speed", value: 275, suffix: "km/h" },
];

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v),
    });
    return () => controls.stop();
  }, [inView, stat.value]);

  return (
    <span ref={ref} className="font-display text-6xl md:text-8xl text-chrome tabular-nums">
      {display.toFixed(stat.decimals ?? 0)}
      <span className="hud-label text-led ml-2 align-top text-lg md:text-xl">{stat.suffix}</span>
    </span>
  );
}

export default function Performance() {
  return (
    <section className="relative bg-void py-32 md:py-48">
      <div className="mx-auto max-w-5xl px-6 grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
          >
            <Counter stat={stat} />
            <div className="hud-label mt-4 text-chrome/60">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

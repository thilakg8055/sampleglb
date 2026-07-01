"use client";

import dynamic from "next/dynamic";
import { useCarStore, PAINT_COLORS } from "@/store/useCarStore";

const ConfiguratorCanvas = dynamic(() => import("./ConfiguratorCanvas"), {
  ssr: false,
});

export default function Configurator() {
  const activeColor = useCarStore((s) => s.activeColor);
  const setActiveColor = useCarStore((s) => s.setActiveColor);

  return (
    <section id="configurator" className="relative bg-void py-32">
      <div className="mx-auto max-w-5xl px-6">
        <span className="hud-label text-led">Configure</span>
        <h2 className="font-display text-4xl md:text-6xl text-chrome mt-3 mb-16">
          Make it yours.
        </h2>

        <div className="h-[50vh] md:h-[60vh] rounded-sm overflow-hidden border border-chrome/10">
          <ConfiguratorCanvas />
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          {PAINT_COLORS.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveColor(c)}
              aria-label={c.label}
              aria-pressed={activeColor.id === c.id}
              className={`h-10 w-10 rounded-full border-2 transition-all ${
                activeColor.id === c.id
                  ? "border-amber scale-110"
                  : "border-chrome/20 hover:border-chrome/50"
              }`}
              style={{ backgroundColor: c.hex }}
            />
          ))}
          <span className="hud-label text-chrome/60 ml-2">{activeColor.label}</span>
        </div>
      </div>
    </section>
  );
}

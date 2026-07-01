"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { useCarStore } from "@/store/useCarStore";
import { CAMERA_STAGES } from "./CameraRig";

const CarCanvas = dynamic(() => import("./CarCanvas"), { ssr: false });

export default function CarReveal() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const trigger = ScrollTrigger.create({
      trigger: wrapperRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        useCarStore.getState().setScrollProgress(self.progress);
        const idx = Math.round(self.progress * (CAMERA_STAGES.length - 1));
        setStageIndex(idx);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  return (
    <section
      id="reveal"
      ref={wrapperRef}
      className="relative"
      style={{ height: `${CAMERA_STAGES.length * 100}vh` }}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <CarCanvas />

        {/* Stage label overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-16 flex flex-col items-center gap-3">
          <span className="hud-label text-led">
            {String(stageIndex + 1).padStart(2, "0")} / {String(CAMERA_STAGES.length).padStart(2, "0")}
          </span>
          <span
            key={stageIndex}
            className="font-display text-3xl md:text-5xl tracking-wide text-chrome animate-[fadeIn_0.6s_ease]"
          >
            {CAMERA_STAGES[stageIndex].label}
          </span>
          <div className="hairline w-24" />
        </div>
      </div>
    </section>
  );
}

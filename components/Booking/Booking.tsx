"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CITIES = ["Chennai", "Bengaluru", "Mumbai", "Delhi NCR", "Hyderabad"];
const STEPS = ["City", "Dealer", "Date & Time", "Confirm"];

export default function Booking() {
  const [step, setStep] = useState(0);
  const [city, setCity] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  return (
    <section id="booking" className="relative bg-void py-32">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <span className="hud-label text-led">Test Drive</span>
        <h2 className="font-display text-4xl md:text-6xl text-chrome mt-3 mb-16">
          Feel it for yourself.
        </h2>

        <div className="flex justify-center gap-3 mb-12">
          {STEPS.map((s, i) => (
            <div
              key={s}
              className={`hud-label px-3 py-1 border ${
                i === step ? "border-amber text-amber" : "border-chrome/15 text-chrome/40"
              }`}
            >
              {s}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!confirmed ? (
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="min-h-[160px] flex flex-col items-center justify-center gap-6"
            >
              {step === 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {CITIES.map((c) => (
                    <button
                      key={c}
                      onClick={() => {
                        setCity(c);
                        setStep(1);
                      }}
                      className="hud-label border border-chrome/20 px-5 py-3 hover:border-led hover:text-led transition-colors"
                    >
                      {c}
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="flex flex-col items-center gap-4">
                  <p className="text-chrome/60 text-sm">
                    Nearest LUMEN studio in {city}
                  </p>
                  <button
                    onClick={() => setStep(2)}
                    className="hud-label border border-chrome/20 px-6 py-3 hover:border-led hover:text-led transition-colors"
                  >
                    LUMEN Studio — {city} Central
                  </button>
                </div>
              )}

              {step === 2 && (
                <div className="flex flex-col items-center gap-4">
                  <p className="text-chrome/60 text-sm">Pick a date and time</p>
                  <div className="flex gap-3">
                    <input
                      type="date"
                      className="bg-transparent border border-chrome/20 px-4 py-2 text-chrome hud-label"
                    />
                    <input
                      type="time"
                      className="bg-transparent border border-chrome/20 px-4 py-2 text-chrome hud-label"
                    />
                  </div>
                  <button
                    onClick={() => setStep(3)}
                    className="hud-label border border-amber/60 text-amber px-6 py-3 hover:bg-amber hover:text-void transition-colors mt-2"
                  >
                    Continue
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="flex flex-col items-center gap-4">
                  <p className="text-chrome/70">
                    Confirm your test drive in {city}?
                  </p>
                  <button
                    onClick={() => setConfirmed(true)}
                    className="hud-label border border-amber/60 text-amber px-8 py-3 hover:bg-amber hover:text-void transition-colors"
                  >
                    Confirm Booking
                  </button>
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="confirmed"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="min-h-[160px] flex flex-col items-center justify-center gap-3"
            >
              <span className="font-display text-3xl text-amber">Booked.</span>
              <p className="text-chrome/60 text-sm">
                We&apos;ll see you in {city}. A confirmation has been sent.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

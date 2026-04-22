import React from "react";
import { motion } from "framer-motion";
import { Car } from "lucide-react";

const PUNS = [
  "Where podcasts are completed.",
  "Distance, but in playlists.",
  "Left home at 5. Reached at… let's not talk about it.",
  "Signal meditation — 3 rounds a day.",
  "ETA: 15 mins. Reality: 1 audiobook.",
  "Silk Board = a personality trait.",
];

export default function Traffic() {
  return (
    <section
      id="traffic"
      data-testid="traffic-section"
      className="relative py-28 md:py-40 bg-[#F7F5F0] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#2E5C31]">
            Chapter 06 · the infamous traffic
          </span>
          <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight text-[#121413]">
            We don't move fast.
            <br />
            <span className="italic text-[#2E5C31]">We move often.</span>
          </h2>
          <p className="mt-6 text-lg text-[#5C5E5C] max-w-xl leading-relaxed">
            A city so rich in conversation, even our jams come with playlists.
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative border-y border-[#E3DED1] py-8 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {[...PUNS, ...PUNS].map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-10 px-10 font-[Outfit] text-3xl md:text-5xl font-medium text-[#121413]"
            >
              <span>{p}</span>
              <span className="text-[#B6FF60]">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* Second (reverse-ish) row with image */}
      <div className="relative mt-8 border-b border-[#E3DED1] py-8 overflow-hidden bg-[#0E100F]">
        <div className="flex animate-marquee whitespace-nowrap" style={{ animationDirection: "reverse", animationDuration: "55s" }}>
          {[...PUNS, ...PUNS].map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-10 px-10 font-[Outfit] text-2xl md:text-4xl font-medium text-white/90"
            >
              <Car className="w-6 h-6 text-[#B6FF60]" strokeWidth={1.5} />
              <span>{p}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-3 gap-6"
        >
          {[
            { k: "4 km", v: "in 45 mins. Normal." },
            { k: "1 signal", v: "= 1 good song." },
            { k: "ORR", v: "a state of mind." },
          ].map((b, i) => (
            <div
              key={i}
              data-testid={`traffic-stat-${i}`}
              className="p-8 rounded-2xl border border-[#E3DED1] bg-white hover:border-[#2E5C31] transition-colors"
            >
              <div className="font-[Outfit] text-4xl font-bold text-[#2E5C31] mb-3">
                {b.k}
              </div>
              <div className="text-[#5C5E5C]">{b.v}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

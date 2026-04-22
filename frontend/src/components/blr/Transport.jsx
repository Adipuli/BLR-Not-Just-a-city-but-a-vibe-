import React from "react";
import { motion } from "framer-motion";
import { Train, Bus, Car, Footprints } from "lucide-react";

const METRO_IMG =
  "https://images.unsplash.com/photo-1563291074-2bf8677ac0e5?auto=format&fit=crop&w=2000&q=85";

const LINES = [
  { name: "Purple Line", color: "#7B5FBF", route: "Whitefield ↔ Challaghatta" },
  { name: "Green Line", color: "#2E9E5B", route: "Madavara ↔ Silk Institute" },
  { name: "Yellow Line", color: "#EAC54F", route: "RV Road ↔ Bommasandra" },
];

const MODES = [
  { icon: Train, label: "Namma Metro", note: "2 lines. Expanding fast.", v: "96 km+" },
  { icon: Car, label: "Autos", note: "Meter or mood, your choice.", v: "2L+" },
  { icon: Bus, label: "BMTC Buses", note: "The OG red-and-white.", v: "6,400" },
  { icon: Footprints, label: "By foot", note: "Church St., Cubbon, MG.", v: "Free" },
];

export default function Transport() {
  return (
    <section
      id="transport"
      data-testid="transport-section"
      className="relative py-24 md:py-32 bg-[#F2EFE6] border-y border-[#E3DED1] overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-end mb-14">
          <div className="md:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#2E5C31]">
              Chapter 05 · metro & transport
            </span>
            <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight text-[#121413]">
              <span className="italic text-[#2E5C31]">Namma Metro</span>
              <br />
              and many ways home.
            </h2>
          </div>
          <p className="md:col-span-5 text-[#5C5E5C] text-lg leading-relaxed">
            Above ground, underground, on two wheels or three — getting around
            Bangalore is half the story. (The other half is finding parking.)
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-6">
          {/* Image card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 relative aspect-[16/10] overflow-hidden rounded-3xl border border-[#E3DED1] group"
          >
            <img
              src={METRO_IMG}
              alt="Namma Metro"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#2E5C31]/60 via-transparent to-transparent" />
            <div className="absolute top-6 left-6 right-6 flex items-center gap-3">
              {LINES.map((l) => (
                <div
                  key={l.name}
                  data-testid={`metro-line-${l.name.toLowerCase().split(" ")[0]}`}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/90 backdrop-blur-sm text-xs font-medium text-[#121413]"
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: l.color }}
                  />
                  {l.name}
                </div>
              ))}
            </div>
            <div className="absolute bottom-6 left-6 text-white">
              <div className="font-script text-3xl text-[#B6FF60]">namma metro</div>
              <div className="text-sm uppercase tracking-widest opacity-90">
                "our" metro · since 2011
              </div>
            </div>
          </motion.div>

          {/* Modes grid */}
          <div className="md:col-span-5 grid grid-cols-2 gap-4">
            {MODES.map((m, i) => {
              const Icon = m.icon;
              return (
                <motion.div
                  key={m.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  data-testid={`transport-mode-${m.label.toLowerCase().replace(/\s+/g, "-")}`}
                  className="p-6 rounded-2xl border border-[#E3DED1] bg-white hover:border-[#2E5C31] hover:-translate-y-1 transition-all"
                >
                  <Icon className="w-6 h-6 text-[#2E5C31] mb-4" strokeWidth={1.5} />
                  <div className="font-[Outfit] text-3xl font-bold text-[#121413]">
                    {m.v}
                  </div>
                  <div className="text-sm font-medium text-[#121413] mt-2">
                    {m.label}
                  </div>
                  <div className="text-xs text-[#5C5E5C] mt-1">{m.note}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="mt-10 rounded-2xl bg-[#2E5C31] p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-4 justify-between">
          <div>
            <div className="font-script text-3xl text-[#B6FF60]">"boss, meter pe chalo"</div>
            <div className="text-white/80 mt-1">
              A sentence that opens every honest auto ride in town.
            </div>
          </div>
          <div className="flex gap-3 text-xs text-white/70">
            <span className="px-3 py-1.5 rounded-full border border-white/20">₹30 minimum</span>
            <span className="px-3 py-1.5 rounded-full border border-white/20">1.5x after 10pm</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Moon, Martini, Music, Sparkles } from "lucide-react";

const NIGHT_IMG =
  "https://images.unsplash.com/photo-1543007631-283050bb3e8c?auto=format&fit=crop&w=2000&q=85";

export default function Nightlife() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  return (
    <section
      id="nightlife"
      ref={ref}
      data-testid="nightlife-section"
      className="relative py-24 md:py-32 bg-[#0E100F] text-white overflow-hidden"
    >
      {/* ambient glows */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#B6FF60]/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#2E5C31]/30 blur-[120px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-center">
          {/* Big image */}
          <motion.div
            className="md:col-span-6 relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10"
            style={{ y: imgY }}
          >
            <motion.div
              style={{
                scale: imgScale,
                backgroundImage: `url(${NIGHT_IMG})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className="absolute inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-sm">
              <span className="font-script text-2xl text-[#B6FF60]">after dark</span>
              <span className="uppercase tracking-widest text-white/60 text-xs">
                22:47 · somewhere in indiranagar
              </span>
            </div>
          </motion.div>

          {/* Text */}
          <div className="md:col-span-6">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#B6FF60]">
              Chapter 03 · nightlife
            </span>
            <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight">
              The city that
              <br />
              <span className="italic text-[#B6FF60]">never quite</span> sleeps.
            </h2>
            <p className="mt-8 text-lg text-white/80 leading-relaxed max-w-lg">
              Rooftops on 12th Main. Craft beer on 100 Feet Road. Open-mic
              confessions, stand-up comedy, jazz Sundays, and a biryani at 2am
              to hold it all together.
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4 max-w-md">
              {[
                { icon: Martini, label: "Craft breweries", v: "50+" },
                { icon: Music, label: "Live music spots", v: "30+" },
                { icon: Sparkles, label: "Rooftop bars", v: "20+" },
                { icon: Moon, label: "2am biryani joints", v: "∞" },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <div
                    key={s.label}
                    data-testid={`nightlife-stat-${s.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-[#B6FF60]/40 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-[#B6FF60] mb-3" strokeWidth={1.5} />
                    <div className="font-[Outfit] text-3xl font-semibold">{s.v}</div>
                    <div className="text-xs text-white/60 mt-1">{s.label}</div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 flex flex-wrap gap-2 text-xs text-white/50">
              {["Toit", "Arbor", "Church St. Social", "Byg Brewski", "Windmills", "Skyye", "1131", "Humming Tree"].map(
                (s) => (
                  <span
                    key={s}
                    className="px-3 py-1.5 rounded-full border border-white/10 hover:text-[#B6FF60] hover:border-[#B6FF60]/50 transition-colors"
                  >
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

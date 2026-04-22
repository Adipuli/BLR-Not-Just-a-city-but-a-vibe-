import React from "react";
import { motion } from "framer-motion";
import { Rocket, Code2, Coffee, Lightbulb, TrendingUp, Cpu } from "lucide-react";

const CARDS = [
  { icon: Rocket, title: "Unicorns", stat: "45+", sub: "born in this city" },
  { icon: Code2, title: "Devs", stat: "1.5M", sub: "caffeinated daily" },
  { icon: Coffee, title: "Standups", stat: "04:00PM", sub: "over filter kaapi" },
  { icon: TrendingUp, title: "Funding", stat: "$24B+", sub: "raised & counting" },
  { icon: Cpu, title: "Tech Parks", stat: "60+", sub: "across the city" },
  { icon: Lightbulb, title: "Ideas/day", stat: "∞", sub: "most on napkins" },
];

export default function StartupHub() {
  return (
    <section
      id="startups"
      data-testid="startups-section"
      className="relative py-28 md:py-40 bg-[#0E100F] text-white overflow-hidden"
    >
      {/* Ambient neon blobs */}
      <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#B6FF60]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-[#2E5C31]/30 blur-[100px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-12 gap-10 items-end mb-20">
          <div className="md:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#B6FF60]">
              Chapter 04 · silicon valley of india
            </span>
            <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight">
              Ideas don't
              <br />
              sleep here.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="text-lg text-white/70 leading-relaxed">
              India's Silicon Valley — where{" "}
              <span className="text-[#B6FF60]">code</span> meets{" "}
              <span className="text-[#B6FF60]">coffee</span>, and a chai break
              turns into a seed round.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARDS.map((c, i) => {
            const Icon = c.icon;
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: "easeOut" }}
                whileHover={{ y: -6 }}
                data-testid={`startup-card-${c.title.toLowerCase()}`}
                className="group relative p-8 rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-[#B6FF60]/40 hover:bg-white/[0.05] transition-all duration-500"
              >
                <div className="flex items-start justify-between mb-10">
                  <Icon
                    className="w-6 h-6 text-[#B6FF60] group-hover:scale-110 transition-transform"
                    strokeWidth={1.5}
                  />
                  <span className="text-[10px] uppercase tracking-widest text-white/40">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="font-[Outfit] text-5xl font-bold mb-2 text-white">
                  {c.stat}
                </div>
                <div className="text-sm text-white/60">{c.sub}</div>
                <div className="mt-6 text-xs uppercase tracking-[0.2em] text-white/40">
                  {c.title}
                </div>
                <div className="absolute bottom-0 left-0 h-px w-0 bg-[#B6FF60] group-hover:w-full transition-all duration-700" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-20 flex flex-wrap gap-3 text-sm text-white/50">
          {["Flipkart", "Ola", "Swiggy", "Razorpay", "Zerodha", "Byju's", "Meesho", "Dunzo", "Cred", "Practo"].map(
            (b) => (
              <span
                key={b}
                className="px-4 py-2 rounded-full border border-white/10 hover:border-[#B6FF60]/50 hover:text-[#B6FF60] transition-colors"
              >
                {b}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Cloud, CloudDrizzle, Sun, Wind } from "lucide-react";

export default function Weather() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section
      id="weather"
      ref={ref}
      data-testid="weather-section"
      className="relative pt-16 md:pt-20 pb-28 md:pb-40 overflow-hidden"
    >
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -z-10 opacity-[0.15]"
      >
        <img
          src="https://images.unsplash.com/photo-1702218126435-27ca87e24ee2?crop=entropy&cs=srgb&fm=jpg&w=2000&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="grid md:grid-cols-12 gap-10 items-center"
        >
          <div className="md:col-span-4 flex md:flex-col gap-6 items-start">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#2E5C31]">
              Chapter 01 · weather
            </span>
            <div className="flex gap-3 text-[#2E5C31]">
              <Sun className="w-5 h-5" strokeWidth={1.5} />
              <CloudDrizzle className="w-5 h-5" strokeWidth={1.5} />
              <Cloud className="w-5 h-5" strokeWidth={1.5} />
              <Wind className="w-5 h-5" strokeWidth={1.5} />
            </div>
          </div>

          <div className="md:col-span-8">
            <h2 className="font-[Outfit] text-5xl sm:text-6xl lg:text-8xl font-semibold leading-[0.95] tracking-tight text-[#121413]">
              Not too hot.
              <br />
              Not too cold.
              <br />
              <span className="italic text-[#2E5C31]">Just right.</span>
            </h2>
            <p className="mt-10 text-lg md:text-xl text-[#5C5E5C] max-w-xl leading-relaxed">
              Bangalore weather doesn't change moods — it{" "}
              <span className="text-[#121413] font-medium">fixes</span> them. A
              drizzle at 4pm, a cool breeze by 9, and balconies that double as
              therapy rooms.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { label: "Summer", value: "22–33°" },
                { label: "Monsoon", value: "19–28°" },
                { label: "Winter", value: "14–26°" },
              ].map((w) => (
                <motion.div
                  key={w.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                  data-testid={`weather-stat-${w.label.toLowerCase()}`}
                  className="border-t border-[#E3DED1] pt-4"
                >
                  <div className="font-[Outfit] text-2xl font-semibold text-[#121413]">
                    {w.value}
                  </div>
                  <div className="text-xs uppercase tracking-wider text-[#5C5E5C] mt-1">
                    {w.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

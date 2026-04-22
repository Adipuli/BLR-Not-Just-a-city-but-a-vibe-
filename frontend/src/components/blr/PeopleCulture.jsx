import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const IMG_CAFE =
  "https://images.pexels.com/photos/37174216/pexels-photo-37174216.jpeg";
const IMG_STREET =
  "https://images.unsplash.com/photo-1567653418876-5bb0e566e1c2?auto=format&fit=crop&w=1400&q=80";

export default function PeopleCulture() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const img1Y = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section
      id="people"
      ref={ref}
      data-testid="people-section"
      className="relative py-28 md:py-40 bg-[#F2EFE6] border-y border-[#E3DED1]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          {/* Left text */}
          <div className="md:col-span-6 md:sticky md:top-32">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#2E5C31]">
              Chapter 02 · people & culture
            </span>
            <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight text-[#121413]">
              From every corner of India,{" "}
              <span className="italic text-[#2E5C31]">one city.</span>
            </h2>
            <p className="mt-8 text-lg text-[#5C5E5C] leading-relaxed max-w-md">
              You don't just live here — you belong here. Kannada greetings,
              Hindi banter, Tamil jokes, and English emails all before lunch.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              {["Kannada", "Hindi", "English", "Tamil", "Telugu", "Malayalam", "Marathi"].map((t) => (
                <span
                  key={t}
                  data-testid={`culture-tag-${t.toLowerCase()}`}
                  className="px-4 py-2 rounded-full border border-[#2E5C31]/30 text-sm text-[#2E5C31] bg-white/60 backdrop-blur-sm hover:bg-[#2E5C31] hover:text-white transition-colors cursor-default"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right images — asymmetric */}
          <div className="md:col-span-6 grid grid-cols-6 gap-4 min-h-[600px]">
            <motion.div
              style={{ y: img1Y }}
              className="col-span-4 row-span-2 overflow-hidden rounded-2xl border border-[#E3DED1] group"
            >
              <img
                src={IMG_CAFE}
                alt="Bangalore cafe"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
            <motion.div
              style={{ y: img2Y }}
              className="col-span-2 overflow-hidden rounded-2xl border border-[#E3DED1] group"
            >
              <img
                src={IMG_STREET}
                alt="Street life"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </motion.div>
            <div className="col-span-2 bg-[#2E5C31] rounded-2xl p-6 flex flex-col justify-between text-white">
              <span className="font-script text-3xl text-[#B6FF60]">namma ooru</span>
              <span className="text-xs uppercase tracking-wider opacity-80">our city</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const IMG_DOSA =
  "https://images.pexels.com/photos/9619560/pexels-photo-9619560.jpeg";

const HOMELY = [
  { name: "Indiranagar", note: "cafes with slow playlists" },
  { name: "Jayanagar", note: "4th block mornings" },
  { name: "Malleshwaram", note: "temples & tiffin rooms" },
  { name: "Basavanagudi", note: "dosas older than you" },
  { name: "VV Puram", note: "food street, long walks" },
  { name: "Koramangala", note: "Sunday brunches forever" },
];

export default function Homely() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const imgY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      id="homely"
      ref={ref}
      data-testid="homely-section"
      className="relative py-28 md:py-40 bg-[#2E5C31] text-white overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-7">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#B6FF60]">
              Chapter 08 · home, actually
            </span>
            <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight">
              Some places don't feel
              <br />
              like locations.
              <br />
              <span className="font-script italic text-[#B6FF60] text-6xl md:text-8xl font-normal">
                they feel like home.
              </span>
            </h2>
            <p className="mt-8 text-lg text-white/80 max-w-md leading-relaxed">
              The filter coffee that knows your name. The dosa uncle who remembers
              your order. The street that gets quieter the longer you stay.
            </p>
          </div>

          <motion.div
            style={{ y: imgY }}
            className="md:col-span-5 relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10"
          >
            <motion.img
              style={{ scale: imgScale }}
              src={IMG_DOSA}
              alt="Dosa and filter coffee"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/70 to-transparent">
              <div className="font-script text-2xl text-[#B6FF60]">
                "one by two, please"
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
          {HOMELY.map((h, i) => (
            <motion.div
              key={h.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              data-testid={`homely-place-${h.name.toLowerCase()}`}
              className="bg-[#2E5C31] p-6 hover:bg-[#254a27] transition-colors cursor-default"
            >
              <div className="text-xs uppercase tracking-widest text-[#B6FF60] mb-2">
                0{i + 1}
              </div>
              <div className="font-[Outfit] text-xl font-semibold">
                {h.name}
              </div>
              <div className="text-sm text-white/70 mt-1 font-script text-lg">
                {h.note}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

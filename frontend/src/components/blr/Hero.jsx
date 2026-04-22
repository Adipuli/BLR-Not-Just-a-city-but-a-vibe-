import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Peaceful Cubbon Park / lake at golden hour — peaceful, continuous.
const HERO_IMG =
  "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?auto=format&fit=crop&w=2400&q=85";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Faster split flow (hero height = 200vh → ~100vh of scroll distance):
  //  0.00 – 0.05 : hero copy visible, image intact (tiny breathing room)
  //  0.05 – 0.25 : SNAPPY split — halves part completely & quickly
  //  0.25 – 0.40 : reveal text eases in
  //  0.40 – 0.90 : prologue pinned, FULLY visible the entire time
  //  0.90 – 1.00 : section releases into next chapter
  const leftX = useTransform(scrollYProgress, [0.05, 0.25], ["0vw", "-60vw"]);
  const rightX = useTransform(scrollYProgress, [0.05, 0.25], ["0vw", "60vw"]);
  const imgScale = useTransform(scrollYProgress, [0, 0.25], [1.02, 1.1]);
  const textOpacity = useTransform(scrollYProgress, [0.03, 0.18], [1, 0]);
  const textY = useTransform(scrollYProgress, [0.03, 0.2], [0, -60]);
  const revealOpacity = useTransform(
    scrollYProgress,
    [0.25, 0.4, 0.9, 0.97],
    [0, 1, 1, 0],
  );
  const revealY = useTransform(scrollYProgress, [0.25, 0.42], [40, 0]);
  const revealScale = useTransform(scrollYProgress, [0.25, 0.42], [0.96, 1]);

  return (
    <section
      id="top"
      ref={ref}
      data-testid="hero-section"
      className="relative"
      style={{ height: "200vh" }}
    >
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        {/* Revealed layer BENEATH the split - a deeper, readable sage backdrop */}
        <div className="absolute inset-0 z-0 flex items-center justify-center bg-[#1A2420]">
          {/* Subtle texture */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 30% 40%, rgba(182,255,96,0.08), transparent 55%), radial-gradient(circle at 70% 60%, rgba(46,92,49,0.3), transparent 50%)",
            }}
          />
          <motion.div
            style={{ opacity: revealOpacity, y: revealY, scale: revealScale }}
            className="relative text-center max-w-3xl px-6"
            data-testid="hero-reveal"
          >
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#B6FF60]">
              Chapter 00 · prologue
            </span>
            <h2 className="mt-6 font-[Outfit] text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] tracking-tight text-white">
              Some cities you visit.
              <br />
              <span className="italic text-[#B6FF60]">This one</span> you feel.
            </h2>
            <p className="mt-6 text-lg text-white/80 leading-relaxed">
              A soft breeze, a sharp idea, a strong filter coffee.
              <br className="hidden md:block" /> Keep scrolling — the story is just getting started.
            </p>
          </motion.div>
        </div>

        {/* Left half — shows LEFT half of image */}
        <motion.div
          style={{ x: leftX, width: "50vw" }}
          data-testid="hero-left-half"
          className="absolute inset-y-0 left-0 z-20 overflow-hidden"
        >
          <motion.div
            style={{
              width: "100vw",
              height: "100%",
              position: "absolute",
              left: 0,
              top: 0,
              transformOrigin: "left center",
              scale: imgScale,
              backgroundImage: `url(${HERO_IMG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-black/10 to-transparent pointer-events-none" />
        </motion.div>

        {/* Right half — shows RIGHT half of image */}
        <motion.div
          style={{ x: rightX, width: "50vw", left: "50vw" }}
          data-testid="hero-right-half"
          className="absolute inset-y-0 z-20 overflow-hidden"
        >
          <motion.div
            style={{
              width: "100vw",
              height: "100%",
              position: "absolute",
              left: "-50vw",
              top: 0,
              transformOrigin: "right center",
              scale: imgScale,
              backgroundImage: `url(${HERO_IMG})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black/20 via-black/10 to-transparent pointer-events-none" />
        </motion.div>

        {/* Foreground hero copy — above both halves */}
        <motion.div
          style={{ opacity: textOpacity, y: textY }}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
        >
          <span className="text-[11px] md:text-xs uppercase tracking-[0.35em] text-white mb-6 font-semibold drop-shadow">
            A journey through · Bengaluru · 12.97°N
          </span>
          <h1 className="font-[Outfit] text-white text-5xl sm:text-7xl lg:text-[8.5rem] font-bold leading-[0.95] tracking-tight drop-shadow-[0_4px_30px_rgba(0,0,0,0.45)]">
            Bangalore
            <span className="block font-script text-[#B6FF60] text-4xl sm:text-6xl lg:text-7xl font-normal italic mt-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.35)]">
              where ideas grow
            </span>
          </h1>
          <p className="mt-8 max-w-xl text-white text-base md:text-lg leading-relaxed drop-shadow">
            Not just a city. A vibe.
          </p>
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white text-xs uppercase tracking-[0.3em]">
            <span>scroll the story</span>
            <motion.span
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity }}
              className="w-px h-10 bg-gradient-to-b from-white to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

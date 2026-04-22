import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      data-testid="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-md bg-[#F7F5F0]/70 border-b border-[#E3DED1]" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto flex items-center justify-between px-6 md:px-12 lg:px-16 py-5">
        <a href="#top" data-testid="nav-logo" className="flex items-center gap-2 group">
          <span className="w-2.5 h-2.5 rounded-full bg-[#2E5C31] group-hover:bg-[#B6FF60] transition-colors" />
          <span className="font-[Outfit] text-lg tracking-tight font-semibold text-[#121413]">
            BLR<span className="text-[#2E5C31]">.</span>
          </span>
          <span className="font-script text-xl text-[#2E5C31] leading-none -mt-1">a vibe</span>
        </a>
        <nav className="hidden md:flex items-center gap-6 text-sm text-[#5C5E5C] font-medium">
          <a href="#weather" data-testid="nav-weather" className="hover:text-[#2E5C31] transition-colors">Weather</a>
          <a href="#people" data-testid="nav-people" className="hover:text-[#2E5C31] transition-colors">People</a>
          <a href="#nightlife" data-testid="nav-nightlife" className="hover:text-[#2E5C31] transition-colors">Nightlife</a>
          <a href="#startups" data-testid="nav-startups" className="hover:text-[#2E5C31] transition-colors">Startups</a>
          <a href="#traffic" data-testid="nav-traffic" className="hover:text-[#2E5C31] transition-colors">Traffic</a>
          <a href="#transport" data-testid="nav-transport" className="hover:text-[#2E5C31] transition-colors">Metro</a>
          <a href="#places" data-testid="nav-places" className="hover:text-[#2E5C31] transition-colors">Places</a>
          <a href="#homely" data-testid="nav-homely" className="hover:text-[#2E5C31] transition-colors">Home</a>
        </nav>
        <a
          href="#homely"
          data-testid="nav-cta"
          className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#121413] text-white text-sm font-medium hover:bg-[#2E5C31] hover:scale-[1.03] transition-all"
        >
          Begin the journey
          <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
        </a>
      </div>
    </motion.header>
  );
}

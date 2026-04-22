import React from "react";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer
      data-testid="site-footer"
      className="relative bg-[#0E100F] text-white py-20 md:py-28 overflow-hidden"
    >
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-[#2E5C31]/40 blur-[140px] pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h3 className="font-[Outfit] text-5xl md:text-7xl lg:text-8xl font-semibold leading-[0.95] tracking-tight">
            Come for a visit.
            <br />
            <span className="italic text-[#B6FF60]">Stay for a lifetime.</span>
          </h3>
          <p className="mt-6 text-white/60 max-w-xl mx-auto text-lg">
            Or just stay for a dosa. Both are acceptable.
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 pt-10 border-t border-white/10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#B6FF60]" />
              <span className="font-[Outfit] text-lg font-semibold">
                BLR<span className="text-[#B6FF60]">.</span>
              </span>
              <span className="font-script text-xl text-[#B6FF60] -mt-1">a vibe</span>
            </div>
            <p className="text-sm text-white/50 max-w-sm leading-relaxed">
              A love letter to Bangalore — scrolls included, traffic not.
            </p>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-white/60">
            {["Weather", "People", "Startups", "Traffic", "Places", "Home"].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                data-testid={`footer-link-${l.toLowerCase()}`}
                className="hover:text-[#B6FF60] transition-colors"
              >
                {l}
              </a>
            ))}
          </div>

          <a
            href="#top"
            data-testid="back-to-top"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/20 text-sm hover:bg-[#B6FF60] hover:text-black hover:border-[#B6FF60] transition-all"
          >
            Back to top <ArrowUp className="w-4 h-4" strokeWidth={1.8} />
          </a>
        </div>

        <div className="mt-14 text-xs text-white/30 text-center uppercase tracking-[0.3em]">
          © {new Date().getFullYear()} · made with filter coffee
        </div>
      </div>
    </footer>
  );
}

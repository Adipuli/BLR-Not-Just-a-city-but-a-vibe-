import React from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const PLACES = [
  {
    name: "Cubbon Park",
    tag: "the city's green lung",
    img: "https://images.pexels.com/photos/31633780/pexels-photo-31633780.jpeg?auto=compress&cs=tinysrgb&w=1600",
    span: "md:col-span-6 md:row-span-2",
  },
  {
    name: "Lalbagh",
    tag: "glass house & botanical poetry",
    img: "https://images.unsplash.com/photo-1580294672433-ce6de77c28d4?auto=format&fit=crop&w=1400&q=85",
    span: "md:col-span-3",
  },
  {
    name: "Nandi Hills",
    tag: "sunrise above the clouds",
    img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85",
    span: "md:col-span-3",
  },
  {
    name: "MG Road",
    tag: "where the city exhales",
    img: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?auto=format&fit=crop&w=1400&q=85",
    span: "md:col-span-4",
  },
  {
    name: "UB City",
    tag: "skyline with a side of espresso",
    img: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1400&q=85",
    span: "md:col-span-4",
  },
  {
    name: "Church Street",
    tag: "bookshops, bands & biryani",
    img: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1400&q=85",
    span: "md:col-span-4",
  },
];

export default function Places() {
  return (
    <section
      id="places"
      data-testid="places-section"
      className="relative py-28 md:py-40 bg-[#F7F5F0]"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#2E5C31]">
              Chapter 07 · places to visit
            </span>
            <h2 className="mt-6 font-[Outfit] text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[0.95] tracking-tight text-[#121413]">
              Pockets of
              <br />
              <span className="italic text-[#2E5C31]">pure Bangalore.</span>
            </h2>
          </div>
          <p className="text-[#5C5E5C] max-w-sm leading-relaxed">
            Six places. Six different moods. Every one of them worth the traffic.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[220px] gap-4">
          {PLACES.map((p, i) => (
            <motion.a
              href="#"
              key={p.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.07 }}
              data-testid={`place-card-${p.name.toLowerCase().replace(/\s+/g, "-")}`}
              className={`group relative overflow-hidden rounded-2xl border border-[#E3DED1] ${p.span}`}
            >
              <img
                src={p.img}
                alt={p.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-between p-6 text-white">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] opacity-80">
                  <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                  0{i + 1}
                </div>
                <div>
                  <div className="font-[Outfit] text-3xl md:text-4xl font-semibold leading-tight">
                    {p.name}
                  </div>
                  <div className="font-script text-xl text-[#B6FF60] mt-1">
                    {p.tag}
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

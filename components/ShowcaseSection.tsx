"use client";

import { motion } from "framer-motion";
import { showcaseImages } from "@/lib/data";

// Each showcase item renders a crafted SVG placeholder
function ShowcasePlaceholder({
  id,
  label,
  tall,
}: {
  id: number;
  label: string;
  tall: boolean;
}) {
  const palettes: string[][] = [
    ["#6B2D0D", "#D4AF37"],
    ["#1a1028", "#9B59B6"],
    ["#0d1a2e", "#2980B9"],
    ["#111111", "#D4AF37"],
    ["#1a0a16", "#C0392B"],
    ["#0f1a12", "#27AE60"],
    ["#1A0A00", "#F5D67B"],
    ["#0a0814", "#D4AF37"],
  ];
  const [bg, accent] = palettes[(id - 1) % palettes.length];

  return (
    <div
      className={`relative overflow-hidden rounded-xl ${
        tall ? "h-72 sm:h-80" : "h-44 sm:h-52"
      }`}
      style={{ background: `linear-gradient(160deg, ${bg}, #080808)` }}
    >
      {/* SVG decorative motif */}
      <svg
        className="absolute inset-0 w-full h-full opacity-30"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="42" fill="none" stroke={accent} strokeWidth="0.5" strokeDasharray="4 8" />
        <circle cx="50" cy="50" r="28" fill="none" stroke={accent} strokeWidth="0.4" strokeDasharray="2 5" />
        <circle cx="50" cy="50" r="12" fill={accent} fillOpacity="0.15" />
        <line x1="8" y1="50" x2="92" y2="50" stroke={accent} strokeWidth="0.3" opacity="0.4" />
        <line x1="50" y1="8" x2="50" y2="92" stroke={accent} strokeWidth="0.3" opacity="0.4" />
      </svg>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

      {/* Label */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="font-crest text-[10px] tracking-widest text-gold/70 uppercase">{label}</p>
      </div>

      {/* Gold corner accent */}
      <div
        className="absolute top-3 right-3 w-5 h-5 border-t border-r border-gold/40"
      />
      <div
        className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-gold/40"
      />
    </div>
  );
}

function ShowcaseItem({
  item,
  index,
}: {
  item: (typeof showcaseImages)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        delay: (index % 4) * 0.08,
        duration: 0.65,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ scale: 1.02, transition: { duration: 0.35 } }}
      className="group cursor-pointer"
    >
      <div className="overflow-hidden rounded-xl border border-gold/10 hover:border-gold/30 transition-colors duration-300 shadow-lg hover:shadow-xl hover:shadow-gold/8">
        <motion.div
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
        >
          <ShowcasePlaceholder id={item.id} label={item.label} tall={item.tall} />
        </motion.div>
      </div>
    </motion.div>
  );
}

export default function ShowcaseSection() {
  return (
    <section aria-label="Fashion Showcase" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-eyebrow mb-4"
          >
            The Gallery
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl"
          >
            Fashion <span className="gold-text">Showcase</span>
          </motion.h2>
        </div>

        {/* Masonry-style grid — 4-col with mixed row spans */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {showcaseImages.map((item, i) => (
            <div key={item.id} className="break-inside-avoid">
              <ShowcaseItem item={item} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

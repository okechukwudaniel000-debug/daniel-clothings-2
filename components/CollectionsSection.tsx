"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { collections, type Collection } from "@/lib/data";

// Rendered SVG placeholder per pattern — color-coded fabric swatches
function CollectionVisual({ pattern }: { pattern: Collection["pattern"] }) {
  const configs: Record<
    Collection["pattern"],
    { bg: string; accent: string; shape: React.ReactNode }
  > = {
    ankara: {
      bg: "from-[#6B2D0D] to-[#1A0A00]",
      accent: "#E8762E",
      shape: (
        <>
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={8 + i * 22}
              y={i % 2 === 0 ? 20 : 35}
              width={18}
              height={i % 2 === 0 ? 60 : 45}
              rx="2"
              fill="#E8762E"
              opacity={0.35 - i * 0.06}
            />
          ))}
          <circle cx="120" cy="70" r="30" fill="#D4AF37" opacity="0.12" />
        </>
      ),
    },
    agbada: {
      bg: "from-[#1a1028] to-[#0a0814]",
      accent: "#9B59B6",
      shape: (
        <>
          <ellipse cx="80" cy="60" rx="50" ry="40" fill="#7B2D8B" opacity="0.25" />
          <ellipse cx="80" cy="60" rx="30" ry="55" fill="#D4AF37" opacity="0.15" />
          <line x1="80" y1="10" x2="80" y2="110" stroke="#D4AF37" strokeWidth="1" opacity="0.4" />
        </>
      ),
    },
    senator: {
      bg: "from-[#0d1a2e] to-[#070d18]",
      accent: "#2980B9",
      shape: (
        <>
          <rect x="50" y="20" width="60" height="80" rx="4" fill="#1A5276" opacity="0.35" />
          <rect x="60" y="28" width="40" height="10" rx="2" fill="#D4AF37" opacity="0.25" />
          <rect x="60" y="45" width="40" height="2" fill="#D4AF37" opacity="0.15" />
          <rect x="60" y="52" width="40" height="2" fill="#D4AF37" opacity="0.15" />
        </>
      ),
    },
    corporate: {
      bg: "from-[#111111] to-[#0a0a0a]",
      accent: "#D4AF37",
      shape: (
        <>
          <rect x="40" y="15" width="80" height="90" rx="3" fill="#1A1A1A" opacity="0.7" />
          <rect x="52" y="22" width="56" height="4" rx="1" fill="#D4AF37" opacity="0.25" />
          <rect x="52" y="32" width="40" height="2" rx="1" fill="#FFFFFF" opacity="0.1" />
          <rect x="52" y="38" width="48" height="2" rx="1" fill="#FFFFFF" opacity="0.08" />
          <rect x="52" y="44" width="44" height="2" rx="1" fill="#FFFFFF" opacity="0.06" />
        </>
      ),
    },
    luxury: {
      bg: "from-[#1a0a16] to-[#0d0609]",
      accent: "#C0392B",
      shape: (
        <>
          <ellipse cx="80" cy="70" rx="45" ry="55" fill="#7B0E2E" opacity="0.22" />
          <ellipse cx="80" cy="70" rx="28" ry="40" fill="#D4AF37" opacity="0.12" />
          <circle cx="80" cy="30" r="12" fill="#D4AF37" opacity="0.18" />
        </>
      ),
    },
    casual: {
      bg: "from-[#0f1a12] to-[#080d09]",
      accent: "#27AE60",
      shape: (
        <>
          <circle cx="80" cy="65" r="42" fill="#1D5228" opacity="0.22" />
          <circle cx="80" cy="65" r="26" fill="#D4AF37" opacity="0.10" />
          <circle cx="80" cy="65" r="10" fill="#D4AF37" opacity="0.18" />
        </>
      ),
    },
  };

  const { bg, shape } = configs[pattern];

  return (
    <div
      className={`w-full h-56 bg-gradient-to-br ${bg} flex items-center justify-center relative overflow-hidden`}
    >
      <svg
        viewBox="0 0 160 120"
        className="w-48 h-36 absolute"
        aria-hidden="true"
      >
        {shape}
      </svg>
      {/* Gold shimmer overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
    </div>
  );
}

function CollectionCard({
  collection,
  index,
}: {
  collection: Collection;
  index: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        delay: (index % 3) * 0.1,
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="shine-card group rounded-xl overflow-hidden border border-gold/15 hover:border-gold/40 bg-surface transition-all duration-300 hover:shadow-xl hover:shadow-gold/8 flex flex-col"
    >
      {/* Image area with zoom */}
      <div className="overflow-hidden">
        <motion.div
          whileHover={{ scale: 1.06 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <CollectionVisual pattern={collection.pattern} />
        </motion.div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1 gap-2">
        <p className="section-eyebrow text-[9px]">{collection.id.toUpperCase()}</p>
        <h3 className="font-display font-semibold text-xl text-ink group-hover:text-gold transition-colors duration-300">
          {collection.name}
        </h3>
        <p className="font-body text-sm text-ink/60 leading-relaxed flex-1">
          {collection.description}
        </p>

        {/* Explore button */}
        <motion.a
          href="#contact"
          whileHover={{ x: 3 }}
          className="mt-3 inline-flex items-center gap-1.5 text-gold font-accent text-xs tracking-widest uppercase hover:gap-3 transition-all duration-200 group/btn"
        >
          Explore
          <ArrowUpRight
            size={13}
            className="group-hover/btn:rotate-45 transition-transform duration-200"
          />
        </motion.a>
      </div>
    </motion.article>
  );
}

export default function CollectionsSection() {
  return (
    <section id="collections" aria-label="Featured Collections" className="py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-eyebrow mb-4"
          >
            Featured Collections
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display font-bold text-4xl sm:text-5xl"
          >
            Dress Every <span className="gold-text">Chapter</span>
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-5 mx-auto w-20 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent"
          />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {collections.map((col, i) => (
            <CollectionCard key={col.id} collection={col} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

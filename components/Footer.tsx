"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 overflow-hidden" aria-label="Site footer">
      {/* Top gold rule */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 120% at 50% 100%, rgba(212,175,55,0.04), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto flex flex-col items-center text-center gap-5 relative z-10">
        {/* Brand mark */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-2"
        >
          {/* Decorative crown ornament */}
          <svg
            width="40"
            height="30"
            viewBox="0 0 40 30"
            fill="none"
            aria-hidden="true"
            className="mb-1 opacity-60"
          >
            <polygon
              points="20,4 28,16 36,8 32,24 8,24 4,8 12,16"
              stroke="#D4AF37"
              strokeWidth="0.8"
              fill="none"
            />
            <circle cx="20" cy="4" r="2" fill="#D4AF37" fillOpacity="0.5" />
            <circle cx="36" cy="8" r="1.5" fill="#D4AF37" fillOpacity="0.4" />
            <circle cx="4" cy="8" r="1.5" fill="#D4AF37" fillOpacity="0.4" />
          </svg>

          <h2 className="font-crest text-xl sm:text-2xl tracking-widest gold-text">
            DANIEL CLOTHINGS
          </h2>
          <p className="font-serif italic text-ink/40 text-sm">
            Where Tradition Meets Modern Elegance
          </p>
        </motion.div>

        {/* Divider */}
        <div className="w-20 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

        {/* Quick nav */}
        <motion.nav
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {["home", "collections", "reviews", "about", "contact"].map((item) => (
            <a
              key={item}
              href={`#${item}`}
              className="font-accent text-[11px] tracking-widest uppercase text-ink/35 hover:text-gold/70 transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </motion.nav>

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="font-body text-xs text-ink/25"
        >
          &copy; 2026 Daniel Clothings. All Rights Reserved.
        </motion.p>
      </div>
    </footer>
  );
}

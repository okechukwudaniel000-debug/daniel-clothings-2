"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { morphingPhrases } from "@/lib/data";

const DURATION = 3000;

export default function MorphingText() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setIndex((i) => (i + 1) % morphingPhrases.length),
      DURATION
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative h-9 sm:h-10 overflow-hidden flex items-center justify-center">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ opacity: 0, filter: "blur(12px)", y: 12 }}
          animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
          exit={{ opacity: 0, filter: "blur(12px)", y: -12 }}
          transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="absolute font-serif italic text-lg sm:text-xl text-gold/90 font-light tracking-wide"
        >
          {morphingPhrases[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

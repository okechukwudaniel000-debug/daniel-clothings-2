"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun, X } from "lucide-react";
import { navItems } from "@/lib/data";
import { useTheme } from "@/hooks/useTheme";

interface NavProps {
  menuOpen: boolean;
  setMenuOpen: (v: boolean) => void;
}

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden: { opacity: 0, scale: 0.92, y: -20 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 28, staggerChildren: 0.06 },
  },
  exit: { opacity: 0, scale: 0.92, y: -10, transition: { duration: 0.22 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } },
};

export default function Navigation({ menuOpen, setMenuOpen }: NavProps) {
  const { theme, toggleTheme } = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setMenuOpen(false), [setMenuOpen]);

  // ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [close]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      {/* Floating hamburger button */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        className="fixed top-6 left-6 z-[200] h-12 w-12 rounded-full glass flex items-center justify-center border border-gold/50 shadow-lg shadow-gold/10 hover:border-gold transition-all duration-300 group focus-visible:outline-gold"
      >
        <AnimatePresence mode="wait" initial={false}>
          {menuOpen ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X size={20} className="text-gold" />
            </motion.span>
          ) : (
            <motion.span
              key="bars"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-[5px] items-center"
            >
              <span className="block h-[1.5px] w-5 bg-gold transition-all group-hover:w-4" />
              <span className="block h-[1.5px] w-4 bg-gold transition-all group-hover:w-5" />
              <span className="block h-[1.5px] w-5 bg-gold" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      {/* Brand badge — top center */}
      <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[199] pointer-events-none select-none hidden sm:block">
        <span className="font-crest text-[11px] tracking-crest text-gold/70 uppercase">
          Daniel Clothings
        </span>
      </div>

      {/* Overlay + menu panel */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="overlay"
              variants={overlayVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              transition={{ duration: 0.28 }}
              className="fixed inset-0 z-[190] backdrop-blur-md bg-bg/70"
              onClick={close}
            />

            {/* Menu panel */}
            <motion.div
              key="panel"
              ref={menuRef}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="fixed top-24 left-6 z-[195] w-72 rounded-2xl glass border border-gold/30 shadow-2xl shadow-gold/10 p-8 flex flex-col gap-2"
            >
              {/* Decorative top rule */}
              <div className="flex items-center gap-3 mb-5">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-gold/60 to-transparent" />
                <span className="section-eyebrow">Menu</span>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-gold/60 to-transparent" />
              </div>

              {navItems.map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  variants={itemVariants}
                  onClick={close}
                  className="group flex items-center gap-3 py-3 px-2 rounded-lg hover:bg-gold/5 transition-colors duration-200 font-display text-xl font-medium text-ink hover:text-gold relative"
                >
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-0 w-[2px] bg-gold rounded-full group-hover:h-8 transition-all duration-300" />
                  <span className="ml-2">{item.label}</span>
                </motion.a>
              ))}

              {/* Divider */}
              <motion.div
                variants={itemVariants}
                className="my-2 h-[1px] bg-gold/10"
              />

              {/* Theme toggle */}
              <motion.button
                variants={itemVariants}
                onClick={toggleTheme}
                className="flex items-center gap-3 py-3 px-4 rounded-lg hover:bg-gold/5 transition-colors duration-200 font-accent text-sm text-gold group"
              >
                <span className="h-8 w-8 rounded-full border border-gold/30 flex items-center justify-center group-hover:border-gold transition-colors">
                  {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
                </span>
                {theme === "dark" ? "Light Mode" : "Dark Mode"}
              </motion.button>

              {/* Footer */}
              <motion.p
                variants={itemVariants}
                className="mt-4 text-[10px] font-crest tracking-widest text-gold/30 uppercase"
              >
                Where Tradition Meets Modern Elegance
              </motion.p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

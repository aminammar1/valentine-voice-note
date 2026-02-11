"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ENTRANCE_TEXTS } from "@/constants";
import { randomStars } from "@/utils";

export default function Entrance({ onNext }: { onNext: () => void }) {
  const stars = useMemo(() => randomStars(60), []);
  const [textIdx, setTextIdx] = useState(0);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    if (textIdx < ENTRANCE_TEXTS.length - 1) {
      const t = setTimeout(() => setTextIdx((i) => i + 1), 2800);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => setShowBtn(true), 1600);
      return () => clearTimeout(t);
    }
  }, [textIdx]);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1f0a24] via-[#2a0f2e] to-[#1a0a1e] flex flex-col items-center justify-center overflow-hidden">
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{ left: `${star.x}%`, top: `${star.y}%`, width: star.s, height: star.s }}
          animate={{ opacity: [0.15, 0.9, 0.15], scale: [1, 1.4, 1] }}
          transition={{ duration: 2.5 + star.d, repeat: Infinity, ease: "easeInOut", delay: star.d }}
        />
      ))}

      <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-pink-500/10 blur-[120px] animate-blob" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-rose-500/10 blur-[120px] animate-blob animation-delay-2000" />

      <motion.div
        animate={{ scale: [1, 1.2, 1, 1.2, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="text-7xl sm:text-8xl mb-12 select-none drop-shadow-[0_0_30px_rgba(236,72,153,0.5)]"
      >
        💖
      </motion.div>

      <div className="h-24 flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={textIdx}
            initial={{ opacity: 0, y: 25, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -25, filter: "blur(8px)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-white/90 text-2xl sm:text-3xl font-light text-center px-6 tracking-wide"
          >
            {ENTRANCE_TEXTS[textIdx]}
          </motion.p>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {showBtn && (
          <motion.button
            initial={{ opacity: 0, y: 30, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            onClick={onNext}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            className="mt-14 relative px-12 py-4 rounded-full bg-gradient-to-r from-pink-500 via-rose-500 to-pink-400 text-white text-lg font-semibold tracking-widest uppercase shadow-[0_0_40px_rgba(236,72,153,0.4)] hover:shadow-[0_0_60px_rgba(236,72,153,0.6)] transition-shadow duration-300 cursor-pointer"
          >
            <motion.span
              className="absolute inset-0 rounded-full border-2 border-pink-400/50"
              animate={{ scale: [1, 1.3], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
            Let&apos;s Go ♥
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ALPHABET } from "@/constants";
import { spawnConfetti } from "@/utils";

interface Props {
  name: string;
  onNext: () => void;
}

export default function NameSlot({ name, onNext }: Props) {
  const letters = name.toUpperCase().split("");
  const [spinning, setSpinning] = useState(false);
  const [revealed, setRevealed] = useState<boolean[]>(letters.map(() => false));
  const [current, setCurrent] = useState<string[]>(letters.map(() => "?"));
  const [allDone, setAllDone] = useState(false);
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number; color: string; ry: number; rx: number; rr: number; rd: number }[]>([]);
  const intervals = useRef<ReturnType<typeof setInterval>[]>([]);

  const spin = () => {
    setSpinning(true);
    setAllDone(false);
    setConfetti([]);
    setRevealed(letters.map(() => false));
    intervals.current.forEach(clearInterval);
    intervals.current = [];

    letters.forEach((_, i) => {
      const iv = setInterval(() => {
        setCurrent((prev) => {
          const next = [...prev];
          next[i] = ALPHABET[Math.floor(Math.random() * 26)];
          return next;
        });
      }, 55);
      intervals.current.push(iv);

      setTimeout(() => {
        clearInterval(iv);
        setCurrent((prev) => {
          const next = [...prev];
          next[i] = letters[i];
          return next;
        });
        setRevealed((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });

        if (i === letters.length - 1) {
          setTimeout(() => {
            setAllDone(true);
            setSpinning(false);
            setConfetti(spawnConfetti(30));
          }, 400);
        }
      }, 900 + i * 600);
    });
  };

  useEffect(() => {
    return () => intervals.current.forEach(clearInterval);
  }, []);

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1a0a1e] via-[#250f28] to-[#1a0a1e] flex flex-col items-center justify-center overflow-hidden px-4">
      <div className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full bg-pink-500/8 blur-[100px]" />
      <div className="absolute bottom-1/3 right-1/3 w-60 h-60 rounded-full bg-rose-500/8 blur-[80px]" />

      {confetti.map((c) => (
        <motion.div
          key={c.id}
          className="absolute w-2 h-2 rounded-full"
          style={{ left: `${c.x}%`, top: `${c.y}%`, backgroundColor: c.color }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            y: [0, -(100 + c.ry * 200)],
            x: [-80 + c.rx * 160],
            scale: [0, 1.5, 0],
            opacity: [1, 1, 0],
            rotate: [0, 360 + c.rr * 360],
          }}
          transition={{ duration: 1.5 + c.rd, ease: "easeOut" }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <p className="text-white/50 text-sm tracking-widest uppercase mb-2">Challenge 1</p>
        <h2 className="text-white/90 text-2xl sm:text-3xl font-light tracking-wide">
          Do you know my name? 💝
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/[0.08] rounded-[28px] p-6 sm:p-8 shadow-[0_0_80px_rgba(236,72,153,0.12)]"
      >
        <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />

        <div className="flex gap-2.5 sm:gap-3 mb-7">
          {letters.map((_, i) => (
            <div
              key={i}
              className={`
                relative w-12 h-16 sm:w-16 sm:h-20 rounded-2xl overflow-hidden
                flex items-center justify-center border transition-all duration-500
                ${revealed[i]
                  ? "bg-gradient-to-b from-pink-500/20 to-rose-500/20 border-pink-400/40 shadow-[0_0_20px_rgba(236,72,153,0.3)]"
                  : "bg-white/[0.06] border-white/[0.1]"
                }
              `}
            >
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.08] to-transparent" />
              <motion.span
                key={current[i]}
                initial={spinning && !revealed[i] ? { y: -15, opacity: 0.4 } : false}
                animate={{ y: 0, opacity: 1, scale: revealed[i] ? [1, 1.3, 1] : 1 }}
                transition={{ duration: revealed[i] ? 0.5 : 0.04, ease: "easeOut" }}
                className={`text-2xl sm:text-3xl font-bold transition-colors duration-300 ${revealed[i]
                  ? "text-transparent bg-clip-text bg-gradient-to-b from-pink-300 to-pink-500"
                  : "text-white/80"
                  }`}
              >
                {current[i]}
              </motion.span>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!allDone ? (
            <motion.button
              key="spin"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.92 }}
              onClick={spin}
              disabled={spinning}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold text-lg tracking-wide shadow-[0_4px_20px_rgba(236,72,153,0.3)] disabled:opacity-30 disabled:cursor-not-allowed transition-opacity cursor-pointer"
            >
              {spinning ? "Revealing..." : "🎰 SPIN"}
            </motion.button>
          ) : (
            <motion.div
              key="done"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-center"
            >
              <p className="text-pink-400 text-lg font-medium mb-4">That&apos;s me! 🎉</p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.92 }}
                onClick={onNext}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold text-lg tracking-wide shadow-[0_4px_20px_rgba(236,72,153,0.3)] cursor-pointer"
              >
                Next Challenge →
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

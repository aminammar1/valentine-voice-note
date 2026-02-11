"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SPORTS, FIRST_SPIN_RESULTS } from "@/constants";
import { spawnConfetti } from "@/utils";

export default function LoveSlot({ onNext }: { onNext: () => void }) {
  const [spinning, setSpinning] = useState(false);
  const [reels, setReels] = useState([0, 1, 2]);
  const [revealed, setRevealed] = useState([false, false, false]);
  const [won, setWon] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [confetti, setConfetti] = useState<{ id: number; x: number; y: number; color: string; ry: number; rx: number; rr: number; rd: number }[]>([]);
  const intervals = useRef<ReturnType<typeof setInterval>[]>([]);

  const getTargets = useCallback((): number[] => {
    if (attempt === 0) {
      return FIRST_SPIN_RESULTS[Math.floor(Math.random() * FIRST_SPIN_RESULTS.length)];
    }
    return [0, 0, 0];
  }, [attempt]);

  const spin = useCallback(() => {
    setSpinning(true);
    setWon(false);
    setConfetti([]);
    setRevealed([false, false, false]);
    const targets = getTargets();
    intervals.current.forEach(clearInterval);
    intervals.current = [];

    [0, 1, 2].forEach((i) => {
      const iv = setInterval(() => {
        setReels((prev) => {
          const next = [...prev];
          next[i] = Math.floor(Math.random() * 3);
          return next;
        });
      }, 70);
      intervals.current.push(iv);

      setTimeout(() => {
        clearInterval(iv);
        setReels((prev) => {
          const next = [...prev];
          next[i] = targets[i];
          return next;
        });
        setRevealed((prev) => {
          const next = [...prev];
          next[i] = true;
          return next;
        });

        if (i === 2) {
          setTimeout(() => {
            setSpinning(false);
            setAttempt((a) => a + 1);
            if (targets.every((t) => t === 0)) {
              setWon(true);
              setConfetti(spawnConfetti(40, { x: 30, y: 25, spread: 40 }));
            }
          }, 400);
        }
      }, 800 + i * 700);
    });
  }, [getTargets]);

  useEffect(() => {
    return () => intervals.current.forEach(clearInterval);
  }, []);

  const isNearMiss = !won && attempt > 0 && !spinning;

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1a0a1e] via-[#220d26] to-[#1a0a1e] flex flex-col items-center justify-center overflow-hidden px-4">
      <div className="absolute top-1/4 right-1/4 w-80 h-80 rounded-full bg-pink-500/8 blur-[100px] animate-blob" />
      <div className="absolute bottom-1/4 left-1/4 w-60 h-60 rounded-full bg-rose-500/6 blur-[80px] animate-blob animation-delay-4000" />

      {confetti.map((c) => (
        <motion.div
          key={c.id}
          className="absolute w-2.5 h-2.5 rounded-full"
          style={{ left: `${c.x}%`, top: `${c.y}%`, backgroundColor: c.color }}
          initial={{ scale: 0, opacity: 1 }}
          animate={{
            y: [0, -(120 + c.ry * 250)],
            x: [-100 + c.rx * 200],
            scale: [0, 1.8, 0],
            opacity: [1, 1, 0],
            rotate: [0, 400 + c.rr * 400],
          }}
          transition={{ duration: 1.8 + c.rd, ease: "easeOut" }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-center mb-8"
      >
        <p className="text-white/50 text-sm tracking-widest uppercase mb-2">Challenge 2</p>
        <h2 className="text-white/90 text-2xl sm:text-3xl font-light tracking-wide">
          What do I love the most? 🎯
        </h2>
        <p className="text-white/30 text-sm mt-2">Get 3 chess pieces to win</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/[0.08] rounded-[28px] p-6 sm:p-8 shadow-[0_0_80px_rgba(236,72,153,0.12)]"
      >
        <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-pink-400/30 to-transparent" />

        <div className="flex gap-3 sm:gap-4 mb-7 justify-center">
          {[0, 1, 2].map((reel) => {
            const sport = SPORTS[reels[reel]];
            const isRevealed = revealed[reel];
            const isChess = sport.emoji === "♟️" && isRevealed;

            return (
              <div
                key={reel}
                className={`
                  relative w-24 h-28 sm:w-28 sm:h-32 rounded-2xl overflow-hidden
                  flex flex-col items-center justify-center gap-1 border transition-all duration-500
                  ${isChess
                    ? "bg-gradient-to-b from-amber-500/15 to-amber-700/15 border-amber-400/40 shadow-[0_0_25px_rgba(245,158,11,0.3)]"
                    : isRevealed
                      ? "bg-gradient-to-b from-white/[0.06] to-white/[0.03] border-white/[0.15]"
                      : "bg-white/[0.04] border-white/[0.08]"
                  }
                `}
              >
                <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/[0.06] to-transparent" />
                <motion.span
                  key={`${reel}-${reels[reel]}`}
                  initial={spinning && !isRevealed ? { y: -10, opacity: 0.5 } : false}
                  animate={{ y: 0, opacity: 1, scale: isRevealed ? [1, 1.25, 1] : 1 }}
                  transition={{ duration: isRevealed ? 0.5 : 0.05, ease: "easeOut" }}
                  className="text-4xl sm:text-5xl select-none relative z-10"
                >
                  {sport.emoji}
                </motion.span>
                <span className="text-white/40 text-[10px] sm:text-xs font-medium tracking-wide relative z-10">
                  {sport.label}
                </span>
              </div>
            );
          })}
        </div>

        <AnimatePresence>
          {isNearMiss && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center text-rose-400/80 text-sm mb-4 font-medium"
            >
              So close! Try again 💫
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {!won ? (
            <motion.button
              key="spin"
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.92 }}
              onClick={spin}
              disabled={spinning}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold text-lg tracking-wide shadow-[0_4px_20px_rgba(236,72,153,0.3)] disabled:opacity-30 disabled:cursor-not-allowed transition-opacity cursor-pointer"
            >
              {spinning ? "Spinning..." : "🎰 SPIN"}
            </motion.button>
          ) : (
            <motion.div
              key="won"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-center"
            >
              <motion.p
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-amber-400 text-xl font-semibold mb-1"
              >
                🏆 JACKPOT! 🏆
              </motion.p>
              <p className="text-white/50 text-sm mb-5">You know me so well ♥</p>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.92 }}
                onClick={onNext}
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold text-lg tracking-wide shadow-[0_4px_20px_rgba(236,72,153,0.3)] cursor-pointer"
              >
                See Your Surprise 🎁
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

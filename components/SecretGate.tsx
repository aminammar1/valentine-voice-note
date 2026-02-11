"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SECRET_HASH } from "@/constants";
import { sha256 } from "@/utils";

export default function SecretGate({ onNext }: { onNext: () => void }) {
  const [value, setValue] = useState("");
  const [shake, setShake] = useState(false);
  const [wrongCount, setWrongCount] = useState(0);
  const [checking, setChecking] = useState(false);
  const [hint, setHint] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 800);
    return () => clearTimeout(t);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!value.trim() || checking) return;

    setChecking(true);
    const hash = await sha256(value.trim().toLowerCase());

    if (hash === SECRET_HASH) {
      onNext();
    } else {
      setShake(true);
      setWrongCount((c) => c + 1);
      setTimeout(() => setShake(false), 600);
      if (wrongCount >= 2) setHint(true);
    }
    setChecking(false);
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1a0a1e] via-[#220d24] to-[#1a0a1e] flex flex-col items-center justify-center overflow-hidden px-4">
      <div className="absolute top-1/3 left-1/3 w-80 h-80 rounded-full bg-rose-500/8 blur-[120px] animate-blob" />
      <div className="absolute bottom-1/4 right-1/3 w-60 h-60 rounded-full bg-pink-500/6 blur-[80px] animate-blob animation-delay-2000" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-8 text-center"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="text-6xl mb-4 drop-shadow-[0_0_30px_rgba(236,72,153,0.4)]"
        >
          🔐
        </motion.div>
        <p className="text-white/50 text-sm tracking-widest uppercase mb-2">Final Challenge</p>
        <h2 className="text-white/90 text-2xl sm:text-3xl font-light tracking-wide mb-2">
          This is only for her 💕
        </h2>
        <p className="text-white/30 text-sm">If you&apos;re really mine, you know this...</p>
      </motion.div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative bg-white/[0.04] backdrop-blur-2xl border border-white/[0.08] rounded-[28px] p-6 sm:p-8 w-full max-w-sm shadow-[0_0_80px_rgba(236,72,153,0.1)]"
      >
        <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-rose-400/30 to-transparent" />

        <label className="block text-white/60 text-sm font-medium mb-3 text-center">
          What&apos;s your name, beautiful? 🌹
        </label>

        <motion.div
          animate={shake ? { x: [-12, 12, -8, 8, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <input
            ref={inputRef}
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Type your name..."
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            className="w-full px-5 py-4 rounded-2xl bg-white/[0.06] border border-white/[0.12] text-white text-center text-lg font-light tracking-widest placeholder:text-white/20 focus:outline-none focus:border-pink-500/40 focus:shadow-[0_0_20px_rgba(236,72,153,0.15)] transition-all duration-300"
          />
        </motion.div>

        <AnimatePresence>
          {wrongCount > 0 && !checking && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-rose-400/70 text-xs text-center mt-3"
            >
              {wrongCount === 1 && "Hmm, that's not it 💔"}
              {wrongCount === 2 && "Try again... think carefully 🤔"}
              {wrongCount >= 3 && "One more try, you got this! 💫"}
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {hint && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-amber-400/50 text-[11px] text-center mt-2"
            >
              💡 Hint: it&apos;s 5 letters and it&apos;s the most beautiful name I know
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          type="submit"
          disabled={!value.trim() || checking}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.95 }}
          className="w-full mt-5 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-lg tracking-wide shadow-[0_4px_20px_rgba(236,72,153,0.3)] disabled:opacity-30 disabled:cursor-not-allowed transition-opacity cursor-pointer"
        >
          {checking ? "..." : "Unlock ♥"}
        </motion.button>
      </motion.form>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="text-white/15 text-[10px] mt-8 text-center tracking-wider"
      >
        this page is protected because what&apos;s inside is only for one person ♥
      </motion.p>
    </div>
  );
}

"use client";

import { useState, useRef, useCallback, useEffect } from "react";

interface SlotConfig {
  reelCount: number;
  symbols: string[];
  cycleSpeed: number;
  staggerDelay: number;
  baseDelay: number;
}

export function useSlotMachine(config: SlotConfig) {
  const { reelCount, symbols, cycleSpeed, staggerDelay, baseDelay } = config;
  const [spinning, setSpinning] = useState(false);
  const [reels, setReels] = useState<number[]>(Array.from({ length: reelCount }, (_, i) => i % symbols.length));
  const [revealed, setRevealed] = useState<boolean[]>(Array(reelCount).fill(false));
  const [done, setDone] = useState(false);
  const intervals = useRef<ReturnType<typeof setInterval>[]>([]);

  const spin = useCallback((targets: number[], onComplete?: () => void) => {
    setSpinning(true);
    setDone(false);
    setRevealed(Array(reelCount).fill(false));

    intervals.current.forEach(clearInterval);
    intervals.current = [];

    Array.from({ length: reelCount }).forEach((_, i) => {
      const iv = setInterval(() => {
        setReels((prev) => {
          const next = [...prev];
          next[i] = Math.floor(Math.random() * symbols.length);
          return next;
        });
      }, cycleSpeed);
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

        if (i === reelCount - 1) {
          setTimeout(() => {
            setDone(true);
            setSpinning(false);
            onComplete?.();
          }, 400);
        }
      }, baseDelay + i * staggerDelay);
    });
  }, [reelCount, symbols.length, cycleSpeed, staggerDelay, baseDelay]);

  useEffect(() => {
    return () => intervals.current.forEach(clearInterval);
  }, []);

  return { spinning, reels, revealed, done, spin };
}

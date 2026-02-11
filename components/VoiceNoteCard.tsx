"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BAR_COUNT, PLACEHOLDER_GRADIENTS } from "@/constants";
import { generateWaveform, formatTime } from "@/utils";
import { useAudioPlayer } from "@/hooks/useAudioPlayer";

interface Props {
  images: string[];
  audioSrc: string;
}

export default function VoiceNoteCard({ images, audioSrc }: Props) {
  const waveform = useMemo(() => generateWaveform(BAR_COUNT), []);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [showCard, setShowCard] = useState(false);

  const {
    isPlaying, progress, duration, currentTime,
    currentPhoto, setCurrentPhoto,
    audioRef, togglePlay, handleEnded, seek, onLoadedMetadata,
  } = useAudioPlayer(audioSrc, images.length);

  useEffect(() => {
    const t = setTimeout(() => setShowCard(true), 300);
    return () => clearTimeout(t);
  }, []);

  const activeBar = Math.floor(progress * BAR_COUNT);

  const handleImgError = (idx: number) => {
    setImageErrors((prev) => new Set(prev).add(idx));
  };

  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#1a0a1e] via-[#220d24] to-[#1a0a1e] flex flex-col items-center justify-center overflow-hidden px-4">
      <audio
        ref={audioRef}
        src={audioSrc}
        onEnded={handleEnded}
        preload="auto"
        onLoadedMetadata={onLoadedMetadata}
      />

      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-pink-500/8 blur-[150px] animate-blob" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-rose-500/6 blur-[120px] animate-blob animation-delay-2000" />

      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[200px]"
        animate={{
          backgroundColor: isPlaying ? "rgba(236,72,153,0.12)" : "rgba(236,72,153,0.04)",
          scale: isPlaying ? [1, 1.1, 1] : 1,
        }}
        transition={{ duration: 3, repeat: isPlaying ? Infinity : 0, ease: "easeInOut" }}
      />

      <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[400px]"
          >
            <div className="relative bg-white/[0.05] backdrop-blur-2xl border border-white/[0.08] rounded-[32px] overflow-hidden shadow-[0_0_100px_rgba(236,72,153,0.15)]">
              <div className="h-1 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 opacity-60" />

              <div className="relative mx-4 sm:mx-5 mt-4 sm:mt-5 aspect-square rounded-[20px] overflow-hidden bg-white/[0.03]">
                <div className="absolute bottom-3 left-0 right-0 z-30 flex justify-center gap-1.5">
                  {images.map((_, idx) => (
                    <motion.div
                      key={idx}
                      className="w-1.5 h-1.5 rounded-full"
                      animate={{
                        backgroundColor: idx === currentPhoto ? "rgba(236,72,153,1)" : "rgba(255,255,255,0.3)",
                        scale: idx === currentPhoto ? 1.4 : 1,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  ))}
                </div>

                <AnimatePresence mode="sync">
                  <motion.div
                    key={currentPhoto}
                    initial={{ opacity: 0, scale: 1.08 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="absolute inset-0"
                  >
                    {imageErrors.has(currentPhoto) ? (
                      <div className={`w-full h-full bg-gradient-to-br ${PLACEHOLDER_GRADIENTS[currentPhoto % PLACEHOLDER_GRADIENTS.length]} flex flex-col items-center justify-center gap-3`}>
                        <span className="text-5xl opacity-60">💕</span>
                        <span className="text-white/50 text-sm font-light">Photo {currentPhoto + 1}</span>
                      </div>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={images[currentPhoto]}
                        alt={`Memory ${currentPhoto + 1}`}
                        className="w-full h-full object-cover"
                        onError={() => handleImgError(currentPhoto)}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/10 pointer-events-none z-20" />

                {isPlaying && (
                  <motion.div
                    className="absolute inset-0 z-20 pointer-events-none"
                    animate={{
                      background: [
                        "linear-gradient(45deg, transparent 40%, rgba(255,255,255,0.05) 50%, transparent 60%)",
                        "linear-gradient(45deg, transparent 60%, rgba(255,255,255,0.05) 70%, transparent 80%)",
                      ],
                    }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                )}
              </div>

              <div className="text-center pt-4 pb-2 px-5">
                <motion.p
                  animate={isPlaying ? { opacity: [0.7, 1, 0.7] } : { opacity: 0.7 }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  className="text-white/70 text-lg font-light tracking-wide"
                >
                  💌 A voice note for you
                </motion.p>
              </div>

              <div className="px-4 sm:px-5 pb-1">
                <div
                  className="relative h-12 flex items-center cursor-pointer rounded-xl px-2 py-2 bg-white/[0.03]"
                  onClick={seek}
                >
                  <div className="flex items-end justify-between w-full h-full gap-[1.5px]">
                    {waveform.map((h, i) => {
                      const isActive = i <= activeBar;
                      const isCurrent = i === activeBar;
                      return (
                        <motion.div
                          key={i}
                          className="rounded-full flex-1 max-w-[5px] origin-bottom"
                          style={{ height: `${h * 100}%`, minHeight: 3 }}
                          animate={{
                            backgroundColor: isActive ? "#ec4899" : "rgba(255,255,255,0.15)",
                            boxShadow: isActive ? "0 0 6px rgba(236,72,153,0.5)" : "none",
                            scaleY: isCurrent && isPlaying ? [1, 1.4, 1] : 1,
                          }}
                          transition={{
                            duration: isCurrent && isPlaying ? 0.4 : 0.12,
                            repeat: isCurrent && isPlaying ? Infinity : 0,
                            ease: "easeInOut",
                          }}
                        />
                      );
                    })}
                  </div>

                  <motion.div
                    className="absolute top-1 bottom-1 w-[2px] rounded-full z-10"
                    style={{ background: "linear-gradient(to bottom, transparent 0%, #ec4899 20%, #ec4899 80%, transparent 100%)" }}
                    animate={{ left: `calc(${Math.min(progress * 100, 99)}% + 8px)` }}
                    transition={{ type: "tween", duration: 0.05, ease: "linear" }}
                  />

                  <motion.div
                    className="absolute z-20 w-2.5 h-2.5 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]"
                    style={{ top: "50%", marginTop: -5 }}
                    animate={{ left: `calc(${Math.min(progress * 100, 99)}% + 5px)` }}
                    transition={{ type: "tween", duration: 0.05, ease: "linear" }}
                  />
                </div>

                <div className="flex justify-between text-[10px] text-white/30 font-mono mt-1 px-1">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              <div className="px-5 pb-5 sm:pb-6 pt-2 flex items-center justify-center gap-5">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentPhoto((p) => (p - 1 + images.length) % images.length)}
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white/50 hover:text-white/80 active:text-white/80 transition-colors cursor-pointer"
                >
                  ‹
                </motion.button>

                <motion.button
                  onClick={togglePlay}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.9 }}
                  className="relative w-16 h-16 rounded-full flex items-center justify-center text-white bg-gradient-to-br from-pink-500 via-rose-500 to-pink-400 shadow-[0_4px_30px_rgba(236,72,153,0.4)] hover:shadow-[0_4px_40px_rgba(236,72,153,0.6)] transition-shadow cursor-pointer"
                >
                  {isPlaying && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-pink-400/50"
                      animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  {isPlaying ? (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                      <rect x="4" y="3" width="4.5" height="14" rx="1.5" />
                      <rect x="11.5" y="3" width="4.5" height="14" rx="1.5" />
                    </svg>
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" className="ml-1">
                      <polygon points="5,2 18,10 5,18" />
                    </svg>
                  )}
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setCurrentPhoto((p) => (p + 1) % images.length)}
                  className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/[0.1] flex items-center justify-center text-white/50 hover:text-white/80 active:text-white/80 transition-colors cursor-pointer"
                >
                  ›
                </motion.button>
              </div>

              <div className="h-1 bg-gradient-to-r from-pink-500 via-rose-400 to-pink-500 opacity-40" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="text-center text-white/20 text-[11px] mt-4 font-light tracking-[0.2em] uppercase"
            >
              forever yours ♥
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

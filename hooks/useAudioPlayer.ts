"use client";

import { useState, useRef, useEffect } from "react";

interface AudioPlayerState {
  isPlaying: boolean;
  progress: number;
  duration: number;
  currentTime: number;
}

export function useAudioPlayer(audioSrc: string, imageCount: number) {
  const [state, setState] = useState<AudioPlayerState>({
    isPlaying: false,
    progress: 0,
    duration: 0,
    currentTime: 0,
  });
  const [currentPhoto, setCurrentPhoto] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);
  const rafRef = useRef<number>(0);
  const tickRef = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    tickRef.current = () => {
      const a = audioRef.current;
      if (a && a.duration) {
        const p = a.currentTime / a.duration;
        setState((s) => ({ ...s, progress: p, currentTime: a.currentTime, duration: a.duration }));
        if (imageCount > 0) {
          setCurrentPhoto(Math.min(Math.floor(p * imageCount), imageCount - 1));
        }
      }
      rafRef.current = requestAnimationFrame(() => tickRef.current?.());
    };
  }, [imageCount]);

  useEffect(() => {
    if (state.isPlaying) rafRef.current = requestAnimationFrame(() => tickRef.current?.());
    return () => cancelAnimationFrame(rafRef.current);
  }, [state.isPlaying]);

  const togglePlay = () => {
    const a = audioRef.current;
    if (!a) return;
    if (state.isPlaying) {
      a.pause();
      setState((s) => ({ ...s, isPlaying: false }));
    } else {
      a.play().catch(() => { });
      setState((s) => ({ ...s, isPlaying: true }));
    }
  };

  const handleEnded = () => {
    setState((s) => ({ ...s, isPlaying: false, progress: 0, currentTime: 0 }));
    setCurrentPhoto(0);
    if (audioRef.current) audioRef.current.currentTime = 0;
  };

  const seek = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    a.currentTime = ratio * a.duration;
    setState((s) => ({ ...s, progress: ratio, currentTime: a.currentTime }));
  };

  const onLoadedMetadata = () => {
    if (audioRef.current) setState((s) => ({ ...s, duration: audioRef.current!.duration }));
  };

  return {
    ...state,
    currentPhoto,
    setCurrentPhoto,
    audioRef,
    togglePlay,
    handleEnded,
    seek,
    onLoadedMetadata,
  };
}

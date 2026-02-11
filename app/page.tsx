"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Entrance from "@/components/Entrance";
import NameSlot from "@/components/NameSlot";
import LoveSlot from "@/components/LoveSlot";
import SecretGate from "@/components/SecretGate";
import VoiceNoteCard from "@/components/VoiceNoteCard";
import { YOUR_NAME, GALLERY_IMAGES, AUDIO_SRC } from "@/constants";

type Stage = "entrance" | "name" | "love" | "secret" | "voicenote";

const transition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
  transition: { duration: 0.5, ease: "easeInOut" as const },
};

export default function Home() {
  const [stage, setStage] = useState<Stage>("entrance");

  return (
    <main className="min-h-screen bg-[#1a0a1e] overflow-hidden">
      <AnimatePresence mode="wait">
        {stage === "entrance" && (
          <motion.div key="entrance" {...transition}>
            <Entrance onNext={() => setStage("name")} />
          </motion.div>
        )}

        {stage === "name" && (
          <motion.div key="name" {...transition}>
            <NameSlot name={YOUR_NAME} onNext={() => setStage("love")} />
          </motion.div>
        )}

        {stage === "love" && (
          <motion.div key="love" {...transition}>
            <LoveSlot onNext={() => setStage("secret")} />
          </motion.div>
        )}

        {stage === "secret" && (
          <motion.div key="secret" {...transition}>
            <SecretGate onNext={() => setStage("voicenote")} />
          </motion.div>
        )}

        {stage === "voicenote" && (
          <motion.div key="voicenote" {...transition}>
            <VoiceNoteCard images={GALLERY_IMAGES} audioSrc={AUDIO_SRC} />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

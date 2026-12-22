"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import { OpeningScreen } from "@/components/OpeningScreen";
import { WorldMapScrolly } from "@/components/WorldMapScrolly";
import { EnvelopeLetterSection } from "@/components/EnvelopeLetterSection";
import { CinemaTicketSection } from "@/components/CinemaTicketSection";
import { soundscape } from "@/lib/soundscape";

export default function Home() {
  const [isOpened, setIsOpened] = useState(false);
  const [isLetterOpened, setIsLetterOpened] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    if (!isOpened) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpened]);

  const handleOpen = () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setIsOpened(true);
  };

  const handleToggleAudio = () => {
    setIsMuted(soundscape.toggleMute());
  };

  return (
    <MotionConfig reducedMotion="user">
      <main className="relative min-h-screen bg-[#EAE6DC] text-[#1D231E]">
        {isOpened && (
          <button
            type="button"
            onClick={handleToggleAudio}
            aria-label={isMuted ? "Activer le son" : "Couper le son"}
            className="no-print fixed top-14 right-4 z-40 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#1D231E]/15 bg-[#F7F5F0]/88 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[#435245] backdrop-blur-sm shadow-sm transition-[background-color,transform] duration-150 ease-out hover:bg-[#F7F5F0] active:scale-[0.96] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] sm:top-16 sm:right-8"
          >
            {isMuted ? (
              <VolumeX className="h-3.5 w-3.5 text-[#5F7A63]" />
            ) : (
              <Volume2 className="h-3.5 w-3.5 text-[#5F7A63]" />
            )}
            <span>{isMuted ? "Son coupé" : "Lo-fi"}</span>
          </button>
        )}
        <OpeningScreen isOpen={isOpened} onOpen={handleOpen} />
        <WorldMapScrolly isRevealed={isOpened} />
        <EnvelopeLetterSection onOpen={() => setIsLetterOpened(true)} />
        <AnimatePresence>
          {isLetterOpened && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            >
              <CinemaTicketSection />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}

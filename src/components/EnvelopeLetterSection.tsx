"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { LETTER_CONTENT } from "@/data/story";
import { soundscape } from "@/lib/soundscape";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

interface EnvelopeLetterSectionProps {
  onOpen?: () => void;
}

export function EnvelopeLetterSection({ onOpen }: EnvelopeLetterSectionProps) {
  const [isOpening, setIsOpening] = useState(false);
  const [isOpened, setIsOpened] = useState(false);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (openTimerRef.current) clearTimeout(openTimerRef.current);
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (isOpening || isOpened) return;
    soundscape.playEnvelopeOpen();
    setIsOpening(true);
    openTimerRef.current = setTimeout(() => {
      setIsOpened(true);
      onOpen?.();
    }, 680);
  };

  return (
    <section
      id="envelope"
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#F3EFE6] px-6 py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-2xl text-center">
        <p className="mb-3 text-xs font-semibold tracking-[0.22em] uppercase text-[#5F7A63]">
          Arrivée à Athis-Mons
        </p>
        <h2 className="font-serif text-3xl font-semibold text-[#1D231E] sm:text-5xl">
          {isOpened ? "Pour toi, Sarah" : "Une lettre t'attend sur le siège"}
        </h2>
      </div>

      {/* Interactive Envelope + Sliding Letter */}
      <div className="relative mt-12 w-full max-w-xl">
        <AnimatePresence mode="wait">
          {!isOpened ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={handleOpenEnvelope}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={!isOpening ? { y: -4, scale: 1.01 } : undefined}
              whileTap={!isOpening ? { scale: 0.985 } : undefined}
              exit={{ opacity: 0, y: 12, scale: 0.97, transition: { duration: 0.22, ease: EASE_OUT } }}
              className="group relative mx-auto block w-full max-w-md cursor-pointer rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6]"
              style={{ perspective: 900 }}
              aria-label="Ouvrir l'enveloppe"
            >
              {/* Envelope Body */}
              <div className="relative aspect-[1.5/1] w-full overflow-hidden rounded-xl border border-[#8FA893]/50 bg-[#E6E2D6] shadow-[0_24px_60px_-15px_rgba(29,35,30,0.2)]">
                {/* Inner sage lining hint */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#DCE6DD]/50 to-transparent" />

                {/* Left, Right & Bottom flaps */}
                <svg
                  viewBox="0 0 300 200"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                >
                  <polygon
                    points="0,0 150,110 0,200"
                    fill="#DFDBD0"
                    stroke="#C8C3B6"
                    strokeWidth="1"
                  />
                  <polygon
                    points="300,0 150,110 300,200"
                    fill="#DFDBD0"
                    stroke="#C8C3B6"
                    strokeWidth="1"
                  />
                  {/* Bottom flap */}
                  <polygon
                    points="0,200 150,95 300,200"
                    fill="#EAE6DC"
                    stroke="#C8C3B6"
                    strokeWidth="1"
                  />
                </svg>

                {/* Animated Top Flap (flips open in 3D on click) */}
                <motion.svg
                  viewBox="0 0 300 200"
                  preserveAspectRatio="none"
                  animate={{ rotateX: isOpening ? -175 : 0 }}
                  transition={{ duration: 0.72, ease: EASE_OUT }}
                  style={{ transformOrigin: "top center" }}
                  className="pointer-events-none absolute inset-0 z-10 h-full w-full"
                >
                  <polygon
                    points="0,0 150,118 300,0"
                    fill="#EFECE4"
                    stroke="#BDB7A8"
                    strokeWidth="1.2"
                  />
                </motion.svg>

                {/* Decorative Postal Stamp & Postmark */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3.5 right-3.5 z-20 flex items-center gap-1.5 opacity-85 sm:top-4 sm:right-4"
                >
                  <div className="hidden h-10 w-10 items-center justify-center rounded-full border border-dashed border-[#5F7A63]/55 text-center font-mono text-[6px] leading-tight font-semibold tracking-tighter text-[#5F7A63]/80 -rotate-12 sm:flex">
                    SOURDUN
                    <br />
                    25•12
                  </div>
                  <div className="flex h-12 w-10 flex-col items-center justify-between rounded-[2px] border-2 border-dotted border-[#8FA893] bg-[#FCFBF7]/90 p-1 shadow-xs sm:h-14 sm:w-12">
                    <span className="text-[7px] font-bold tracking-widest uppercase text-[#5F7A63]">
                      NOËL
                    </span>
                    <span className="font-serif text-sm leading-none text-[#C84B31]">
                      ♥
                    </span>
                    <span className="font-mono text-[7px] font-semibold text-[#435245]">
                      2026
                    </span>
                  </div>
                </div>

                {/* Wax Seal */}
                <motion.div
                  animate={
                    isOpening
                      ? { scale: 0.75, opacity: 0, y: -12 }
                      : { scale: 1, opacity: 1, y: 0 }
                  }
                  transition={{ duration: 0.42, ease: EASE_OUT }}
                  className="absolute top-[52%] left-1/2 z-20 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#4A634E] bg-[#5F7A63] font-serif text-xl font-semibold text-[#F7F5F0] shadow-md transition-transform duration-300 group-hover:scale-110"
                >
                  {LETTER_CONTENT.sealText}
                </motion.div>

                {/* Handwritten addressee */}
                <div className="absolute bottom-4 inset-x-0 text-center font-serif text-lg italic text-[#435245]">
                  Pour {LETTER_CONTENT.to} — Cliquer pour ouvrir
                </div>
              </div>
            </motion.button>
          ) : (
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto rounded-2xl border border-[#1D231E]/15 bg-[#FCFBF7] p-8 shadow-[0_28px_70px_-20px_rgba(29,35,30,0.2)] sm:p-12"
            >
              {/* Decorative top envelope flap echo */}
              <div className="mb-6 flex items-center justify-between border-b border-[#8FA893]/30 pb-4 text-xs font-medium tracking-widest uppercase text-[#5F7A63]">
                <span>De : {LETTER_CONTENT.from}</span>
                <span>Athis-Mons</span>
              </div>

              <div className="space-y-5 font-serif text-xl leading-relaxed text-[#252D26] sm:text-2xl">
                {LETTER_CONTENT.paragraphs.map((p, idx) => (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.12 + idx * 0.1 }}
                  >
                    {p}
                  </motion.p>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.75 }}
                className="mt-8 border-t border-[#8FA893]/25 pt-5 font-serif text-2xl italic text-[#5F7A63]"
              >
                {LETTER_CONTENT.signature}
              </motion.p>

              <motion.a
                href="#ticket-gift"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.95 }}
                className="group mt-8 inline-flex items-center gap-2 rounded-sm text-xs font-semibold tracking-widest uppercase text-[#1D231E]/75 transition-colors hover:text-[#5F7A63] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5F7A63] focus-visible:ring-offset-4"
              >
                <span>Scrolle encore pour voir ton cadeau</span>
                <ChevronDown className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-y-0.5" />
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

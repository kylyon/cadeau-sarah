"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Gift } from "lucide-react";
import { OPENING_CONTENT } from "@/data/story";
import { soundscape } from "@/lib/soundscape";

interface OpeningScreenProps {
  isOpen: boolean;
  onOpen: () => void;
}

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_RIBBON = [0.65, 0, 0.35, 1] as const;

export function OpeningScreen({ isOpen, onOpen }: OpeningScreenProps) {
  const [isUnwrapping, setIsUnwrapping] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleTriggerOpen = () => {
    if (isUnwrapping || isOpen) return;
    soundscape.playRibbonUnwrap();
    soundscape.startLofiMusic();
    if (prefersReducedMotion) {
      onOpen();
      return;
    }
    setIsUnwrapping(true);
    timerRef.current = setTimeout(() => {
      onOpen();
    }, 1100);
  };

  return (
    <AnimatePresence>
      {!isOpen && (
        <motion.div
          key="opening-screen"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.95, ease: EASE_OUT },
          }}
          className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-[#F3EFE6] px-6 text-center text-[#1D231E]"
        >
          {/* Sage sumi-e bamboo decoration */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: EASE_OUT }}
            className="pointer-events-none absolute bottom-0 left-0 z-0 h-[56dvh] w-auto select-none sm:h-[70dvh]"
          >
            <motion.img
              src="/images/opening-bamboo.png"
              alt=""
              animate={{ rotate: [-0.8, 0.8, -0.8] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "bottom left" }}
              className="h-full w-auto object-contain opacity-50 mix-blend-multiply [mask-image:linear-gradient(to_top_right,black_60%,transparent_98%)] sm:opacity-65"
            />
          </motion.div>

          {/* Off-center Golden Satin Gift Ribbons (top-right luxury wrap) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[5] overflow-hidden select-none"
          >
            {/* Vertical ribbon — top segment (above intersection at 18% from top) */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={
                isUnwrapping
                  ? { y: "-120%", opacity: 0.25 }
                  : { scaleY: 1, y: "0%", opacity: 1 }
              }
              transition={
                isUnwrapping
                  ? { duration: 1.15, ease: EASE_RIBBON, delay: 0.18 }
                  : { duration: 0.9, ease: EASE_OUT, delay: 0.15 }
              }
              style={{ transformOrigin: "top center" }}
              className="absolute top-0 right-[16%] h-[18%] w-4 bg-gradient-to-r from-[#B8903D] via-[#EBD18A] to-[#B8903D] opacity-90 shadow-[0_0_16px_rgba(200,164,93,0.32)] sm:right-[14%] sm:w-5"
            >
              <div className="absolute inset-y-0 left-1 w-px bg-[#FFF7D6]/60" />
              <div className="absolute inset-y-0 right-1 w-px bg-[#8A6823]/30" />
            </motion.div>

            {/* Vertical ribbon — bottom segment (below intersection) */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={
                isUnwrapping
                  ? { y: "105%", opacity: 0.2 }
                  : { scaleY: 1, y: "0%", opacity: 1 }
              }
              transition={
                isUnwrapping
                  ? { duration: 1.15, ease: EASE_RIBBON, delay: 0.18 }
                  : { duration: 0.9, ease: EASE_OUT, delay: 0.15 }
              }
              style={{ transformOrigin: "bottom center" }}
              className="absolute top-[18%] bottom-0 right-[16%] w-4 bg-gradient-to-r from-[#B8903D] via-[#EBD18A] to-[#B8903D] opacity-90 shadow-[0_0_16px_rgba(200,164,93,0.32)] sm:right-[14%] sm:w-5"
            >
              <div className="absolute inset-y-0 left-1 w-px bg-[#FFF7D6]/60" />
              <div className="absolute inset-y-0 right-1 w-px bg-[#8A6823]/30" />
            </motion.div>

            {/* Horizontal ribbon — left segment */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={
                isUnwrapping
                  ? { x: "-105%", opacity: 0.2 }
                  : { scaleX: 1, x: "0%", opacity: 1 }
              }
              transition={
                isUnwrapping
                  ? { duration: 1.15, ease: EASE_RIBBON, delay: 0.12 }
                  : { duration: 0.9, ease: EASE_OUT, delay: 0.22 }
              }
              style={{ transformOrigin: "left center" }}
              className="absolute top-[18%] left-0 right-[16%] h-4 -translate-y-1/2 bg-gradient-to-b from-[#B8903D] via-[#EBD18A] to-[#B8903D] opacity-90 shadow-[0_4px_16px_rgba(200,164,93,0.28)] sm:right-[14%] sm:h-5"
            >
              <div className="absolute inset-x-0 top-1 h-px bg-[#FFF7D6]/60" />
              <div className="absolute inset-x-0 bottom-1 h-px bg-[#8A6823]/30" />
            </motion.div>

            {/* Horizontal ribbon — right segment */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={
                isUnwrapping
                  ? { x: "120%", opacity: 0.2 }
                  : { scaleX: 1, x: "0%", opacity: 1 }
              }
              transition={
                isUnwrapping
                  ? { duration: 1.15, ease: EASE_RIBBON, delay: 0.12 }
                  : { duration: 0.9, ease: EASE_OUT, delay: 0.22 }
              }
              style={{ transformOrigin: "right center" }}
              className="absolute top-[18%] right-0 h-4 w-[16%] -translate-y-1/2 bg-gradient-to-b from-[#B8903D] via-[#EBD18A] to-[#B8903D] opacity-90 shadow-[0_4px_16px_rgba(200,164,93,0.28)] sm:h-5 sm:w-[14%]"
            >
              <div className="absolute inset-x-0 top-1 h-px bg-[#FFF7D6]/60" />
              <div className="absolute inset-x-0 bottom-1 h-px bg-[#8A6823]/30" />
            </motion.div>

            {/* Golden Satin Bow at the off-center intersection */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={
                isUnwrapping
                  ? { opacity: 0, scale: 1.28, rotate: 12 }
                  : { opacity: 1, scale: 1, rotate: 0 }
              }
              transition={{ duration: 0.65, ease: EASE_OUT }}
              className="absolute top-[18%] right-[16%] translate-x-[calc(50%-0.5rem)] -translate-y-1/2 sm:right-[14%] sm:translate-x-[calc(50%-0.625rem)]"
            >
              <svg width="84" height="52" viewBox="0 0 84 52" fill="none">
                <defs>
                  <linearGradient id="gold-bow" x1="0" y1="0" x2="84" y2="52" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#B8903D" />
                    <stop offset="50%" stopColor="#F0D890" />
                    <stop offset="100%" stopColor="#B08735" />
                  </linearGradient>
                </defs>
                {/* Left loop */}
                <path
                  d="M40 24 C26 6, 6 9, 9 24 C11 36, 30 31, 40 24 Z"
                  fill="url(#gold-bow)"
                  stroke="#8A6823"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Right loop */}
                <path
                  d="M44 24 C58 6, 78 9, 75 24 C73 36, 54 31, 44 24 Z"
                  fill="url(#gold-bow)"
                  stroke="#8A6823"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                {/* Ribbon tails */}
                <path
                  d="M38 27 L23 48 L31 45 L40 29 Z"
                  fill="url(#gold-bow)"
                  stroke="#8A6823"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
                <path
                  d="M46 27 L61 48 L53 45 L44 29 Z"
                  fill="url(#gold-bow)"
                  stroke="#8A6823"
                  strokeOpacity="0.4"
                  strokeWidth="1"
                />
                {/* Center knot */}
                <rect
                  x="36"
                  y="17"
                  width="12"
                  height="13"
                  rx="4.5"
                  fill="#EBD18A"
                  stroke="#8A6823"
                  strokeOpacity="0.55"
                  strokeWidth="1.2"
                />
              </svg>
            </motion.div>
          </div>

          {/* Direct editorial typography (no card) */}
          <div className="relative z-10 flex w-full max-w-sm flex-col items-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.08 }}
              className="text-xs font-medium tracking-[0.25em] uppercase text-[#5F7A63]"
            >
              {OPENING_CONTENT.subtitle}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.16 }}
              className="mt-4 font-serif text-5xl font-semibold tracking-tight text-[#1D231E] sm:text-6xl"
            >
              {OPENING_CONTENT.title}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.24 }}
              className="my-8 h-px w-20 origin-center bg-gradient-to-r from-transparent via-[#C8A45D] to-transparent"
            />

            {/* Beautified Gift CTA Button */}
            <motion.button
              type="button"
              onClick={handleTriggerOpen}
              disabled={isUnwrapping}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.3 }}
              whileHover={!isUnwrapping ? { y: -1.5, scale: 1.02 } : undefined}
              whileTap={!isUnwrapping ? { scale: 0.96 } : undefined}
              className="group relative inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#C8A45D]/70 bg-gradient-to-b from-[#6A886F] to-[#4E6953] px-9 py-3.5 text-sm font-semibold tracking-[0.08em] uppercase text-[#FCFBF7] shadow-[0_12px_28px_-8px_rgba(78,105,83,0.5),0_2px_10px_rgba(200,164,93,0.28)] transition-[box-shadow,filter] duration-200 ease-out hover:shadow-[0_16px_32px_-8px_rgba(78,105,83,0.55),0_4px_14px_rgba(200,164,93,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C8A45D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3EFE6] disabled:cursor-default"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#FFF7D6]/25 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
              />
              <Gift className="h-4 w-4 text-[#F0D890] transition-transform duration-200 ease-out group-hover:-rotate-6 group-hover:scale-110" />
              <span>{OPENING_CONTENT.cta}</span>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

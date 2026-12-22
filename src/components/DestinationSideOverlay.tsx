"use client";

import { AnimatePresence, motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function DestinationSideOverlay({
  stopId,
  isRevealed = true,
  isVisible = true,
}: {
  stopId: string;
  isRevealed?: boolean;
  isVisible?: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, x: 28 }}
      animate={isRevealed ? { opacity: 1, x: 0 } : { opacity: 0, x: 28 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.5 }}
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden select-none"
    >
      <AnimatePresence mode="popLayout" initial={false}>
        {isVisible && (
          <motion.div
            key={stopId}
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.94 }}
            transition={{ duration: 0.45, ease: EASE_OUT }}
            className="absolute right-3 bottom-[205px] h-28 w-28 sm:right-8 sm:bottom-10 sm:h-40 sm:w-40"
          >
            <motion.div
              animate={{ y: [0, -5, 0], rotate: [-1.5, 1.5, -1.5] }}
              transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
              className="h-full w-full overflow-hidden rounded-full border-2 border-[#8FA893]/55 bg-[#F7F5F0] p-1 shadow-[0_14px_30px_-8px_rgba(29,35,30,0.22)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/stamps/${stopId}.png`}
                alt=""
                className="h-full w-full rounded-full object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

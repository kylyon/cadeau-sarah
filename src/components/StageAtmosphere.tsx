"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

interface ParticleConfig {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
}

const PARTICLES: ParticleConfig[] = [
  { id: 1, left: "8%", size: 8, duration: 7.5, delay: 0.2, driftX: 28 },
  { id: 2, left: "18%", size: 6, duration: 8.8, delay: 1.4, driftX: -22 },
  { id: 3, left: "29%", size: 9, duration: 7.0, delay: 0.7, driftX: 34 },
  { id: 4, left: "41%", size: 7, duration: 9.2, delay: 2.1, driftX: -18 },
  { id: 5, left: "54%", size: 8, duration: 8.0, delay: 0.4, driftX: 26 },
  { id: 6, left: "66%", size: 6, duration: 7.6, delay: 1.8, driftX: -28 },
  { id: 7, left: "77%", size: 9, duration: 8.5, delay: 0.9, driftX: 20 },
  { id: 8, left: "88%", size: 7, duration: 7.2, delay: 2.6, driftX: -24 },
  { id: 9, left: "94%", size: 6, duration: 9.0, delay: 1.1, driftX: -16 },
];

type AtmosphereKind = "sakura" | "snow" | "sun" | "fireflies" | "mist";

function getAtmosphereForStop(stopId: string): AtmosphereKind {
  switch (stopId) {
    case "japan":
      return "sakura";
    case "athis-mons":
      return "snow";
    case "australia":
    case "toulouse":
      return "sun";
    case "thailand":
      return "fireflies";
    default:
      return "mist";
  }
}

export function StageAtmosphere({ stopId }: { stopId: string }) {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  const kind = getAtmosphereForStop(stopId);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden select-none"
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={kind}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="relative h-full w-full"
        >
          {PARTICLES.map((p) => {
            if (kind === "sakura") {
              return (
                <motion.span
                  key={p.id}
                  style={{
                    left: p.left,
                    width: p.size + 2,
                    height: p.size * 0.7,
                  }}
                  initial={{ y: "-8vh", x: 0, rotate: 0, opacity: 0 }}
                  animate={{
                    y: "108vh",
                    x: [0, p.driftX, -p.driftX * 0.5, p.driftX * 0.6],
                    rotate: [0, 140, 260, 360],
                    opacity: [0, 0.75, 0.75, 0],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute top-0 rounded-[70%_30%_70%_30%] bg-[#E9A6A6]/80 shadow-[0_2px_6px_rgba(200,75,49,0.18)]"
                />
              );
            }

            if (kind === "snow") {
              return (
                <motion.span
                  key={p.id}
                  style={{ left: p.left, width: p.size, height: p.size }}
                  initial={{ y: "-6vh", x: 0, opacity: 0 }}
                  animate={{
                    y: "106vh",
                    x: [0, p.driftX * 0.6, -p.driftX * 0.4, 0],
                    opacity: [0, 0.85, 0.85, 0],
                  }}
                  transition={{
                    duration: p.duration + 1.5,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute top-0 rounded-full bg-white/85 shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                />
              );
            }

            if (kind === "fireflies") {
              return (
                <motion.span
                  key={p.id}
                  style={{
                    left: p.left,
                    bottom: "12%",
                    width: p.size - 1,
                    height: p.size - 1,
                  }}
                  animate={{
                    y: [0, -140 - p.id * 18, -260],
                    x: [0, p.driftX * 0.5, -p.driftX * 0.3],
                    opacity: [0, 0.85, 0.25, 0.8, 0],
                    scale: [0.7, 1.15, 0.85, 1.1, 0.6],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute rounded-full bg-[#F2D17B] shadow-[0_0_12px_rgba(242,209,123,0.9)]"
                />
              );
            }

            if (kind === "sun") {
              return (
                <motion.span
                  key={p.id}
                  style={{
                    left: p.left,
                    top: `${15 + (p.id * 8) % 60}%`,
                    width: p.size + 4,
                    height: p.size + 4,
                  }}
                  animate={{
                    y: [0, -24, 0],
                    x: [0, p.driftX * 0.4, 0],
                    opacity: [0.15, 0.55, 0.15],
                    scale: [0.9, 1.25, 0.9],
                  }}
                  transition={{
                    duration: p.duration,
                    delay: p.delay,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute rounded-full bg-[#EBD18A]/70 blur-[1px]"
                />
              );
            }

            // "mist" — gentle atmospheric light motes
            return (
              <motion.span
                key={p.id}
                style={{
                  left: p.left,
                  top: `${18 + (p.id * 9) % 58}%`,
                  width: p.size,
                  height: p.size,
                }}
                animate={{
                  y: [0, -18, 0],
                  opacity: [0.12, 0.42, 0.12],
                }}
                transition={{
                  duration: p.duration + 1,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute rounded-full bg-[#F7F5F0]/80"
              />
            );
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

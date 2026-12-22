"use client";

import { memo, useMemo, useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import worldAtlas from "world-atlas/countries-110m.json";
import { Camera } from "lucide-react";
import { MAP_STOPS } from "@/data/story";
import { DestinationSideOverlay } from "@/components/DestinationSideOverlay";
import { MapVehicleMarker } from "@/components/MapVehicleMarker";
import { StageAtmosphere } from "@/components/StageAtmosphere";

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 620;

const LABEL_OFFSETS: Record<
  string,
  { dx: number; dy: number; anchor: "start" | "middle" | "end" }
> = {
  "provins-sourdun": { dx: 10, dy: 4, anchor: "start" },
  "paris-pickup": { dx: -8, dy: -10, anchor: "end" },
  normandie: { dx: -10, dy: 4, anchor: "end" },
  "athis-mons": { dx: 0, dy: 18, anchor: "middle" },
};

function PolaroidFrame({
  src,
  caption,
}: {
  src: string;
  caption: string;
}) {
  const [hasError, setHasError] = useState(false);

  const fileName = src.split("/").pop() ?? src;

  return (
    <div className="w-24 shrink-0 rotate-[-2.5deg] rounded-sm border border-[#1D231E]/15 bg-[#FCFBF7] p-1.5 pb-2.5 shadow-[0_10px_24px_-8px_rgba(29,35,30,0.28)] sm:w-32 sm:p-2 sm:pb-3.5">
      <div className="relative aspect-square w-full overflow-hidden bg-[#E6E2D6]">
        {!hasError ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={caption}
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-1.5 text-center text-[#5F7A63]">
            <Camera className="h-5 w-5 opacity-70" />
            <span className="mt-1 break-all font-mono text-[8px] leading-tight text-[#435245]/80 sm:text-[9px]">
              {fileName}
            </span>
          </div>
        )}
      </div>
      <p className="mt-1.5 truncate text-center font-serif text-[11px] font-medium italic text-[#1D231E] sm:text-xs">
        {caption}
      </p>
    </div>
  );
}

const CountriesLayer = memo(function CountriesLayer({
  countries,
}: {
  countries: { id: string | number; d: string }[];
}) {
  return (
    <g>
      {countries.map((c) => (
        <path
          key={c.id}
          d={c.d}
          fill="#F5F2EA"
          stroke="#C5CEC4"
          strokeWidth={0.55}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </g>
  );
});

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export function WorldMapScrolly({ isRevealed = true }: { isRevealed?: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.0005,
  });

  const [progress, setProgress] = useState(0);

  useEffect(() => {
    return smoothProgress.on("change", (v) => setProgress(v));
  }, [smoothProgress]);

  const { countries, projectedStops, segments, fullPathD } = useMemo(() => {
    const projection = geoNaturalEarth1()
      .scale(215)
      .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2 + 25]);

    const pathGenerator = geoPath(projection);
    const topology = worldAtlas as unknown as Topology<{
      countries: GeometryCollection;
    }>;
    const geojson = feature(topology, topology.objects.countries);

    const countryPaths = geojson.features.map((f, i) => ({
      id: f.id ?? i,
      d: pathGenerator(f) ?? "",
    }));

    const stops = MAP_STOPS.map((stop) => {
      const pt = projection(stop.coords) ?? [MAP_WIDTH / 2, MAP_HEIGHT / 2];
      return {
        ...stop,
        x: pt[0],
        y: pt[1],
      };
    });

    const segs: {
      from: { x: number; y: number };
      ctrl: { x: number; y: number };
      to: { x: number; y: number };
      d: string;
    }[] = [];

    let d = "";
    stops.forEach((pt, idx) => {
      if (idx === 0) {
        d += `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      } else {
        const prev = stops[idx - 1];
        const dx = pt.x - prev.x;
        const dy = pt.y - prev.y;
        const dist = Math.hypot(dx, dy);
        const isFlightSegment = idx <= 4;
        const arcLift = isFlightSegment
          ? Math.min(90, dist * 0.25)
          : dist * 0.12;
        const cx = (prev.x + pt.x) / 2;
        const cy = (prev.y + pt.y) / 2 - arcLift;

        const segD = `M ${prev.x.toFixed(1)} ${prev.y.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
        segs.push({
          from: { x: prev.x, y: prev.y },
          ctrl: { x: cx, y: cy },
          to: { x: pt.x, y: pt.y },
          d: segD,
        });
        d += ` Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
      }
    });

    return {
      countries: countryPaths,
      projectedStops: stops,
      segments: segs,
      fullPathD: d,
    };
  }, []);

  const totalStops = projectedStops.length;
  const exactIndex = Math.max(
    0,
    Math.min(totalStops - 1, progress * (totalStops - 1))
  );
  const lowIdx = Math.min(totalStops - 2, Math.floor(exactIndex));
  const highIdx = lowIdx + 1;
  const localT = exactIndex - lowIdx;
  const easedT = localT * localT * (3 - 2 * localT);

  const fromStop = projectedStops[lowIdx];
  const toStop = projectedStops[highIdx];
  const currentSeg = segments[lowIdx];

  const camX = fromStop.x + (toStop.x - fromStop.x) * easedT;
  const camY = fromStop.y + (toStop.y - fromStop.y) * easedT;
  const camZoom = fromStop.zoom + (toStop.zoom - fromStop.zoom) * easedT;

  const activeIndex = Math.min(
    totalStops - 1,
    Math.max(0, Math.round(exactIndex))
  );
  const activeStop = projectedStops[activeIndex];
  const isAtStop = Math.abs(exactIndex - activeIndex) < 0.14;

  // Vehicle position along quadratic bezier curve
  const invT = 1 - easedT;
  const vehicleX =
    invT * invT * currentSeg.from.x +
    2 * invT * easedT * currentSeg.ctrl.x +
    easedT * easedT * currentSeg.to.x;
  const vehicleY =
    invT * invT * currentSeg.from.y +
    2 * invT * easedT * currentSeg.ctrl.y +
    easedT * easedT * currentSeg.to.y;

  // De Casteljau exact partial curve for the active segment (zero lag!)
  const partialCtrlX =
    currentSeg.from.x + (currentSeg.ctrl.x - currentSeg.from.x) * easedT;
  const partialCtrlY =
    currentSeg.from.y + (currentSeg.ctrl.y - currentSeg.from.y) * easedT;
  const activeSegmentPathD = `M ${currentSeg.from.x.toFixed(1)} ${currentSeg.from.y.toFixed(1)} Q ${partialCtrlX.toFixed(1)} ${partialCtrlY.toFixed(1)} ${vehicleX.toFixed(1)} ${vehicleY.toFixed(1)}`;

  // Tangent direction along the curve
  const tanT = Math.min(0.98, Math.max(0.02, easedT));
  const invTanT = 1 - tanT;
  const tanX =
    2 * invTanT * (currentSeg.ctrl.x - currentSeg.from.x) +
    2 * tanT * (currentSeg.to.x - currentSeg.ctrl.x);
  const tanY =
    2 * invTanT * (currentSeg.ctrl.y - currentSeg.from.y) +
    2 * tanT * (currentSeg.to.y - currentSeg.ctrl.y);
  const angleDeg = (Math.atan2(tanY, tanX) * 180) / Math.PI;

  const isPlaneLeg = !isAtStop && lowIdx <= 3;
  const isCarLeg = !isAtStop && lowIdx >= 4;
  const carFacesLeft = tanX < 0;

  const svgTransform = `translate(${MAP_WIDTH / 2}px, ${
    MAP_HEIGHT / 2
  }px) scale(${camZoom}) translate(${-camX}px, ${-camY}px)`;

  return (
    <section
      ref={containerRef}
      className="relative h-[620dvh] bg-[#EAE6DC]"
      aria-label="Carte du voyage de Sarah"
    >
      {/* Scroll-snap targets aligned 1:1 with each stop's scrollYProgress */}
      {projectedStops.map((stop, idx) => (
        <div
          key={`snap-${stop.id}`}
          aria-hidden="true"
          style={{
            top: `calc(${idx / (totalStops - 1)} * (100% - 100dvh))`,
          }}
          className="pointer-events-none absolute inset-x-0 h-[100dvh] snap-start snap-always"
        />
      ))}
      <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
        {/* Top bar */}
        <div className="pointer-events-none absolute top-0 inset-x-0 z-20 flex items-center justify-between px-4 py-4 sm:px-8 sm:py-5">
          <motion.span
            initial={{ opacity: 0, x: -16, y: -12 }}
            animate={
              isRevealed
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: -16, y: -12 }
            }
            transition={{ duration: 0.65, ease: EASE_OUT, delay: 0.8 }}
            className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#435245] sm:text-xs"
          >
            De Sourdun à Athis-Mons
          </motion.span>

          <motion.div
            initial={{ opacity: 0, x: 16, y: -12 }}
            animate={
              isRevealed
                ? { opacity: 1, x: 0, y: 0 }
                : { opacity: 0, x: 16, y: -12 }
            }
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.45 }}
            className="flex items-center gap-1 rounded-full border border-[#1D231E]/10 bg-[#F7F5F0]/85 px-2.5 py-1.5 backdrop-blur-sm"
          >
            {projectedStops.map((s, i) => (
              <span
                key={s.id}
                title={s.title}
                className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${
                  i === activeIndex
                    ? "w-4 bg-[#5F7A63]"
                    : i < activeIndex
                    ? "w-1.5 bg-[#8FA893]"
                    : "w-1.5 bg-[#1D231E]/20"
                }`}
              />
            ))}
          </motion.div>
        </div>

        {/* Fullscreen Vector World Map */}
        <motion.svg
          viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
          preserveAspectRatio="xMidYMid slice"
          initial={{ opacity: 0, scale: 1.04 }}
          animate={
            isRevealed
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 1.04 }
          }
          transition={{ duration: 0.9, ease: EASE_OUT, delay: 0.15 }}
          className="relative z-0 h-full w-full bg-[#E3E7E1]"
        >
          <g
            style={{
              transform: svgTransform,
              transformOrigin: "0 0",
            }}
          >
            {/* Countries (memoized so scroll frames don't re-render 177 paths) */}
            <CountriesLayer countries={countries} />

            {/* Full faint planned route */}
            <path
              d={fullPathD}
              fill="none"
              stroke="#8FA893"
              strokeOpacity={0.32}
              strokeWidth={2 / Math.sqrt(camZoom)}
              strokeDasharray={`${4 / Math.sqrt(camZoom)} ${4 / Math.sqrt(camZoom)}`}
            />

            {/* Completed segments (100% synced) */}
            {segments.slice(0, lowIdx).map((seg, i) => (
              <path
                key={i}
                d={seg.d}
                fill="none"
                stroke="#5F7A63"
                strokeWidth={2.5 / Math.sqrt(camZoom)}
                strokeLinecap="round"
              />
            ))}

            {/* Current active segment ending right under the vehicle */}
            <path
              d={activeSegmentPathD}
              fill="none"
              stroke="#5F7A63"
              strokeWidth={2.5 / Math.sqrt(camZoom)}
              strokeLinecap="round"
            />

            {/* City / Country Markers */}
            {projectedStops.map((stop, idx) => {
              const isReached = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              const invScale = 1 / Math.sqrt(camZoom);
              const offset = LABEL_OFFSETS[stop.id];

              return (
                <g
                  key={stop.id}
                  transform={`translate(${stop.x}, ${stop.y}) scale(${invScale})`}
                >
                  {isCurrent && (
                    <circle r={9} fill="#8FA893" fillOpacity={0.25} />
                  )}
                  <circle
                    r={isCurrent ? 4.5 : 3.2}
                    fill={isReached ? "#5F7A63" : "#F5F2EA"}
                    stroke="#1D231E"
                    strokeWidth={1.3}
                  />
                  {isReached && (
                    <text
                      x={offset?.dx ?? 0}
                      y={offset?.dy ?? -9}
                      textAnchor={offset?.anchor ?? "middle"}
                      fill="#1D231E"
                      fontSize={isCurrent ? 10.5 : 8.5}
                      fontWeight={isCurrent ? 700 : 500}
                      opacity={isCurrent ? 1 : 0.72}
                      style={{
                        fontFamily: "var(--font-sans)",
                        paintOrder: "stroke",
                        stroke: "#F5F2EA",
                        strokeWidth: 3.5,
                        strokeLinejoin: "round",
                      }}
                    >
                      {stop.title}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Moving 3D Vehicle / Animated Pin */}
            <MapVehicleMarker
              x={vehicleX}
              y={vehicleY}
              invScale={1 / Math.sqrt(camZoom)}
              angleDeg={angleDeg}
              isPlaneLeg={isPlaneLeg}
              isCarLeg={isCarLeg}
              carFacesLeft={carFacesLeft}
            />
          </g>
        </motion.svg>

        {/* Per-stage ambient particles (sakura, snow, fireflies, sun motes) */}
        {isRevealed && <StageAtmosphere stopId={activeStop.id} />}

        {/* Side Landmark Overlay (between map z-0 and bottom description z-20) */}
        <DestinationSideOverlay
          stopId={activeStop.id}
          isRevealed={isRevealed}
          isVisible={isAtStop}
        />

        {/* Bottom Narrative Card + Polaroid (only visible when at a stop) */}
        <div className="pointer-events-none absolute bottom-4 inset-x-4 z-20 mx-auto max-w-5xl sm:bottom-8 sm:inset-x-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={
              isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }
            }
            transition={{ duration: 0.75, ease: EASE_OUT, delay: 1.1 }}
          >
            <AnimatePresence mode="popLayout" initial={false}>
              {isAtStop && (
                <motion.div
                  key={activeStop.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.23, 1, 0.32, 1] }}
                  className="pointer-events-auto flex w-full max-w-lg items-end gap-3.5 rounded-xl border border-[#1D231E]/15 bg-[#F7F5F0]/94 p-3.5 backdrop-blur-md shadow-sm sm:gap-5 sm:p-5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-semibold tracking-wider uppercase text-[#5F7A63] sm:text-[11px]">
                      {activeStop.subtitle}
                    </p>
                    <h2 className="mt-0.5 font-serif text-xl font-semibold text-[#1D231E] sm:text-2xl">
                      {activeStop.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#435245] sm:text-sm">
                      {activeStop.description}
                    </p>
                  </div>

                  <PolaroidFrame
                    key={activeStop.image}
                    src={activeStop.image}
                    caption={activeStop.polaroidCaption}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {progress < 0.04 && (
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={
                isRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
              }
              transition={{ duration: 0.6, ease: EASE_OUT, delay: 1.85 }}
              className="mt-2.5 text-[11px] font-medium tracking-widest uppercase text-[#435245]/80"
            >
              ↓ Scrolle doucement pour avancer
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";

interface MapVehicleMarkerProps {
  x: number;
  y: number;
  invScale: number;
  angleDeg: number;
  isPlaneLeg: boolean;
  isCarLeg: boolean;
  carFacesLeft: boolean;
}

export function MapVehicleMarker({
  x,
  y,
  invScale,
  angleDeg,
  isPlaneLeg,
  isCarLeg,
  carFacesLeft,
}: MapVehicleMarkerProps) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${invScale})`}>
      <defs>
        {/* 3D Green Pushpin Gradients */}
        <radialGradient id="pin-green-sphere" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#A9C4AD" />
          <stop offset="48%" stopColor="#5F7A63" />
          <stop offset="100%" stopColor="#3B513E" />
        </radialGradient>
        <linearGradient id="pin-silver-shaft" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A7ADB0" />
          <stop offset="40%" stopColor="#E6E9EB" />
          <stop offset="100%" stopColor="#7C8387" />
        </linearGradient>

        {/* 3D Airplane Gradients */}
        <linearGradient id="plane-fuselage" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#E9ECE9" />
          <stop offset="100%" stopColor="#AEB6B0" />
        </linearGradient>
        <linearGradient id="plane-wing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5F7F5" />
          <stop offset="100%" stopColor="#BFC7C1" />
        </linearGradient>

        {/* 3D Toyota Aygo Gradients */}
        <linearGradient id="aygo-body" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A5BCA8" />
          <stop offset="52%" stopColor="#5F7A63" />
          <stop offset="100%" stopColor="#3E5441" />
        </linearGradient>
        <linearGradient id="aygo-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#4A5D66" />
          <stop offset="55%" stopColor="#26333A" />
          <stop offset="100%" stopColor="#161E22" />
        </linearGradient>
      </defs>

      {isPlaneLeg ? (
        <g transform={`rotate(${angleDeg})`}>
          {/* Soft ground/cloud shadow */}
          <g transform="translate(2, 6)" opacity="0.22">
            <path
              d="M15 0 C11 -2.2 4 -2.6 -1 -2.6 L-9 -13.5 L-12.5 -13.5 L-7 -2.4 L-12 -2.2 L-15.5 -6.2 L-17.5 -6.2 L-15.2 0 L-17.5 6.2 L-15.5 6.2 L-12 2.2 L-7 2.4 L-12.5 13.5 L-9 13.5 L-1 2.6 C4 2.6 11 2.2 15 0 Z"
              fill="#1D231E"
            />
          </g>

          {/* Engines (tucked flush under swept wing leading edge) */}
          <rect x="-1.8" y="-6.2" width="3.2" height="1.5" rx="0.7" fill="#7D8680" />
          <rect x="-5.4" y="-10.2" width="2.8" height="1.4" rx="0.6" fill="#7D8680" />
          <rect x="-1.8" y="4.7" width="3.2" height="1.5" rx="0.7" fill="#7D8680" />
          <rect x="-5.4" y="8.8" width="2.8" height="1.4" rx="0.6" fill="#7D8680" />

          {/* Swept Wings with sage-green leading edge */}
          <path
            d="M3 -2.2 L-7.5 -14.5 L-11.5 -14.5 L-5.5 -2.2 Z"
            fill="url(#plane-wing)"
            stroke="#5F7A63"
            strokeWidth="0.6"
          />
          <path
            d="M3 -2.2 L-7.5 -14.5 L-9 -14.5 L1 -2.2 Z"
            fill="#5F7A63"
          />
          <path
            d="M3 2.2 L-7.5 14.5 L-11.5 14.5 L-5.5 2.2 Z"
            fill="url(#plane-wing)"
            stroke="#5F7A63"
            strokeWidth="0.6"
          />
          <path
            d="M3 2.2 L-7.5 14.5 L-9 14.5 L1 2.2 Z"
            fill="#5F7A63"
          />

          {/* Tail stabilizers */}
          <path d="M-10 -1.5 L-15.5 -6.5 L-17.5 -6.5 L-14.2 -1.2 Z" fill="url(#plane-wing)" />
          <path d="M-10 1.5 L-15.5 6.5 L-17.5 6.5 L-14.2 1.2 Z" fill="url(#plane-wing)" />
          <path d="M-11 -1.2 L-15.5 -6.5 L-16.5 -6.5 L-12.5 -1.2 Z" fill="#5F7A63" />
          <path d="M-11 1.2 L-15.5 6.5 L-16.5 6.5 L-12.5 1.2 Z" fill="#5F7A63" />

          {/* 3D Fuselage */}
          <path
            d="M15.5 0 C15.5 -1.8 10 -2.8 2 -2.8 L-12 -2.1 C-15 -1.7 -17 -0.8 -17 0 C-17 0.8 -15 1.7 -12 2.1 L2 2.8 C10 2.8 15.5 1.8 15.5 0 Z"
            fill="url(#plane-fuselage)"
            stroke="#8B948E"
            strokeWidth="0.45"
          />
          {/* Cockpit glass */}
          <path
            d="M13 0 C13 -0.9 11.4 -1.4 10 -1.4 L9.3 -0.5 L10.8 0 L9.3 0.5 L10 1.4 C11.4 1.4 13 0.9 13 0 Z"
            fill="#3B513E"
          />
          {/* Vertical tail fin */}
          <path d="M-9.5 0 L-16.8 0" stroke="#5F7A63" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ) : isCarLeg ? (
        /* 3D Compact Toyota Aygo Hatchback */
        <g transform={`scale(${carFacesLeft ? -1 : 1}, 1) translate(-14, -10)`}>
          {/* Ground shadow */}
          <ellipse cx="14" cy="17.2" rx="12.5" ry="2.2" fill="#1D231E" opacity="0.24" />

          {/* Main 3D rounded hatchback body */}
          <path
            d="M3 13.5 C3 10.5 3.8 8.2 5.4 7.2 L8.8 3.2 C9.6 2.5 10.8 2.2 12.8 2.2 H16.5 C18.6 2.2 20.5 4.2 22.2 6.8 L25 8.5 C26 9.1 26.5 10.2 26.5 12 V13.8 C26.5 14.5 25.8 15 24.8 15 H4.2 C3.4 15 3 14.4 3 13.5 Z"
            fill="url(#aygo-body)"
            stroke="#243026"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />

          {/* Roof highlight */}
          <path
            d="M10.2 3.1 H16.6"
            stroke="#DCE6DD"
            strokeOpacity="0.7"
            strokeWidth="1"
            strokeLinecap="round"
          />

          {/* Windows (front & rear side glass) */}
          <path
            d="M6.8 7.5 L9.5 3.8 H13.5 V7.5 Z"
            fill="url(#aygo-glass)"
          />
          <path
            d="M14.7 3.8 H16.6 C18.1 3.8 19.6 5.4 20.8 7.5 H14.7 Z"
            fill="url(#aygo-glass)"
          />

          {/* Aygo X-front bumper accent & headlight */}
          <path
            d="M24.2 9.2 L26.1 10.1 L25.6 11.4 L23.9 10.6 Z"
            fill="#FFF7D6"
          />
          <rect x="3.1" y="9.2" width="1.4" height="2.2" rx="0.5" fill="#C84B31" />

          {/* 3D Alloy Wheels */}
          <circle cx="8" cy="14.8" r="2.9" fill="#1D231E" />
          <circle cx="8" cy="14.8" r="1.4" fill="#D5DBD6" />
          <circle cx="21" cy="14.8" r="2.9" fill="#1D231E" />
          <circle cx="21" cy="14.8" r="1.4" fill="#D5DBD6" />
        </g>
      ) : (
        /* 3D Animated Green Location Pushpin (matching reference image) */
        <g>
          {/* Animated ground shadow */}
          <motion.ellipse
            cx="0"
            cy="1.5"
            rx="4.8"
            ry="1.7"
            fill="#1D231E"
            animate={{ scale: [1, 0.78, 1], opacity: [0.28, 0.16, 0.28] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Bouncing 3D pin */}
          <motion.g
            animate={{ y: [0, -3.5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            {/* Tapered silver shaft */}
            <path
              d="M-1.8 -12.5 L1.8 -12.5 L1.1 0.2 C1.1 1.1 -1.1 1.1 -1.1 0.2 Z"
              fill="url(#pin-silver-shaft)"
              stroke="#5E6568"
              strokeWidth="0.4"
            />
            {/* Shaft highlight */}
            <line
              x1="-0.55"
              y1="-11.5"
              x2="-0.35"
              y2="-1.2"
              stroke="#FFFFFF"
              strokeOpacity="0.65"
              strokeWidth="0.6"
              strokeLinecap="round"
            />
            {/* 3D glossy green sphere head */}
            <circle
              cx="0"
              cy="-19"
              r="7.8"
              fill="url(#pin-green-sphere)"
              stroke="#344937"
              strokeWidth="0.5"
            />
            {/* Glossy specular arc */}
            <path
              d="M-4.8 -21.2 A5.4 5.4 0 0 1 0.2 -24.6"
              fill="none"
              stroke="#DCE6DD"
              strokeOpacity="0.82"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </motion.g>
        </g>
      )}
    </g>
  );
}

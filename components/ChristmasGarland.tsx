"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

interface BulbConfig {
  color: string;
  core: string;
  glow: string;
  softGlow: string;
  cordLength: number;
  swayDeg: number;
  swaySec: number;
  twinkleSec: number;
  delaySec: number;
  desktopOnly?: boolean;
}

const BULBS: BulbConfig[] = [
  { color: "#FFB703", core: "#FFF8D6", glow: "rgba(255, 195, 40, 0.95)", softGlow: "rgba(255, 183, 3, 0.5)", cordLength: 10, swayDeg: 5, swaySec: 2.8, twinkleSec: 1.9, delaySec: 0 },
  { color: "#E63946", core: "#FFD6DA", glow: "rgba(230, 57, 70, 0.9)", softGlow: "rgba(230, 57, 70, 0.45)", cordLength: 14, swayDeg: 6, swaySec: 3.2, twinkleSec: 2.3, delaySec: 0.35, desktopOnly: true },
  { color: "#FFD166", core: "#FFFBEB", glow: "rgba(255, 209, 102, 0.95)", softGlow: "rgba(255, 209, 102, 0.55)", cordLength: 9, swayDeg: 4.5, swaySec: 2.6, twinkleSec: 1.7, delaySec: 0.7 },
  { color: "#2A9D8F", core: "#D8F8F4", glow: "rgba(42, 157, 143, 0.9)", softGlow: "rgba(42, 157, 143, 0.45)", cordLength: 15, swayDeg: 6.5, swaySec: 3.4, twinkleSec: 2.2, delaySec: 0.2, desktopOnly: true },
  { color: "#E63946", core: "#FFD6DA", glow: "rgba(230, 57, 70, 0.9)", softGlow: "rgba(230, 57, 70, 0.45)", cordLength: 11, swayDeg: 5.5, swaySec: 2.9, twinkleSec: 2.0, delaySec: 0.95 },
  { color: "#FFB703", core: "#FFF8D6", glow: "rgba(255, 195, 40, 0.95)", softGlow: "rgba(255, 183, 3, 0.5)", cordLength: 13, swayDeg: 5, swaySec: 3.1, twinkleSec: 1.8, delaySec: 0.5, desktopOnly: true },
  { color: "#2A9D8F", core: "#D8F8F4", glow: "rgba(42, 157, 143, 0.9)", softGlow: "rgba(42, 157, 143, 0.45)", cordLength: 10, swayDeg: 6, swaySec: 2.7, twinkleSec: 2.4, delaySec: 1.15 },
  { color: "#FFD166", core: "#FFFBEB", glow: "rgba(255, 209, 102, 0.95)", softGlow: "rgba(255, 209, 102, 0.55)", cordLength: 14, swayDeg: 5.5, swaySec: 3.3, twinkleSec: 1.95, delaySec: 0.15, desktopOnly: true },
  { color: "#E63946", core: "#FFD6DA", glow: "rgba(230, 57, 70, 0.9)", softGlow: "rgba(230, 57, 70, 0.45)", cordLength: 12, swayDeg: 6, swaySec: 2.95, twinkleSec: 2.1, delaySec: 0.8 },
  { color: "#FFB703", core: "#FFF8D6", glow: "rgba(255, 195, 40, 0.95)", softGlow: "rgba(255, 183, 3, 0.5)", cordLength: 9, swayDeg: 4.5, swaySec: 2.65, twinkleSec: 1.75, delaySec: 0.42, desktopOnly: true },
  { color: "#FFD166", core: "#FFFBEB", glow: "rgba(255, 209, 102, 0.95)", softGlow: "rgba(255, 209, 102, 0.55)", cordLength: 14, swayDeg: 6.5, swaySec: 3.25, twinkleSec: 2.25, delaySec: 1.05 },
  { color: "#2A9D8F", core: "#D8F8F4", glow: "rgba(42, 157, 143, 0.9)", softGlow: "rgba(42, 157, 143, 0.45)", cordLength: 10, swayDeg: 5, swaySec: 2.85, twinkleSec: 2.05, delaySec: 0.3, desktopOnly: true },
  { color: "#E63946", core: "#FFD6DA", glow: "rgba(230, 57, 70, 0.9)", softGlow: "rgba(230, 57, 70, 0.45)", cordLength: 12, swayDeg: 5.5, swaySec: 3.05, twinkleSec: 1.85, delaySec: 0.65 },
  { color: "#FFB703", core: "#FFF8D6", glow: "rgba(255, 195, 40, 0.95)", softGlow: "rgba(255, 183, 3, 0.5)", cordLength: 11, swayDeg: 5, swaySec: 2.75, twinkleSec: 2.15, delaySec: 0.9 },
];

export default function ChristmasGarland() {
  const shouldReduceMotion = useReducedMotion() === true;
  const [burstIds, setBurstIds] = useState<Record<number, number>>({});

  const triggerBulbBurst = (index: number) => {
    setBurstIds((prev) => ({
      ...prev,
      [index]: (prev[index] || 0) + 1,
    }));
  };

  const renderSidePine = (side: "left" | "right") => (
    // Mantener el div exterior limpio para preservar transform: scaleX(-1) en .side-decor-right
    <div
      className={side === "left" ? "side-decor-left" : "side-decor-right"}
      aria-hidden="true"
    >
      <motion.div
        style={{ width: "100%", height: "100%", transformOrigin: "top left" }}
        initial={shouldReduceMotion ? false : { opacity: 0, x: -20 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, x: 0 }
            : {
                opacity: 1,
                x: 0,
                rotate: [0, 1.1, 0, -0.7, 0],
              }
        }
        transition={{
          opacity: { duration: 0.6, ease: "easeOut" },
          x: { duration: 0.6, ease: "easeOut" },
          rotate: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg viewBox="0 0 140 600" style={{ width: "100%", height: "100%", display: "block" }}>
          <path
            d="M0,40 Q70,80 25,130 Q85,175 20,230 Q80,280 25,340 Q85,390 20,450 Q75,500 15,560 L0,600 L0,0 Z"
            fill="#1B4332"
            opacity="0.92"
          />
          <path
            d="M0,70 Q55,105 18,155 Q68,200 14,255 Q65,305 18,365 Q70,415 15,475 Q60,525 10,580 L0,600 L0,0 Z"
            fill="#2D5A3F"
            opacity="0.85"
          />
          <path
            d="M14,60 Q52,120 18,190 T24,330 T18,470"
            fill="none"
            stroke="#C59B38"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="48" cy="120" r="14" fill="#A81822" stroke="#C59B38" strokeWidth="2" />
          <circle cx="43" cy="115" r="3.5" fill="#F8D7DA" opacity="0.65" />
          <circle cx="38" cy="245" r="12" fill="#C59B38" stroke="#9E7A22" strokeWidth="2" />
          <circle cx="34" cy="241" r="3" fill="#FFFDF8" opacity="0.7" />
          <circle cx="52" cy="365" r="14" fill="#A81822" stroke="#C59B38" strokeWidth="2" />
          <circle cx="47" cy="360" r="3.5" fill="#F8D7DA" opacity="0.65" />
          <circle cx="36" cy="485" r="12" fill="#C59B38" stroke="#9E7A22" strokeWidth="2" />
          <motion.polygon
            points="72,185 75,193 83,193 77,198 79,206 72,201 65,206 67,198 61,193 69,193"
            fill="none"
            stroke="#C59B38"
            strokeWidth="1.8"
            animate={shouldReduceMotion ? undefined : { opacity: [0.4, 1, 0.4], scale: [0.9, 1.12, 0.9] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "72px 195px" }}
          />
          <motion.polygon
            points="76,425 79,433 87,433 81,438 83,446 76,441 69,446 71,438 65,433 73,433"
            fill="none"
            stroke="#C59B38"
            strokeWidth="1.8"
            animate={shouldReduceMotion ? undefined : { opacity: [0.45, 1, 0.45], scale: [0.9, 1.12, 0.9] }}
            transition={{ duration: 3.1, delay: 1.0, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "76px 435px" }}
          />
        </svg>
      </motion.div>
    </div>
  );

  return (
    <>
      {/* Lucecitas navideñas colgando del cable superior */}
      <div className="top-fairy-lights" aria-hidden="true">
        <div className="fairy-bulbs-row">
          {BULBS.map((b, i) => {
            const burstCount = burstIds[i] || 0;
            return (
              <div
                key={i}
                className={`fairy-segment ${b.desktopOnly ? "fairy-bulb-desktop-only" : ""}`}
              >
                {/* Segmento curvo del cable */}
                <svg
                  viewBox="0 0 100 18"
                  preserveAspectRatio="none"
                  className="fairy-segment-wire"
                >
                  <path
                    d="M0,4 C28,16 72,16 100,4"
                    fill="none"
                    stroke="#3B312B"
                    strokeWidth="2"
                  />
                </svg>

                {/* Péndulo interactivo colgando del punto medio del cable */}
                <motion.div
                  className="fairy-pendulum"
                  style={{
                    pointerEvents: "auto",
                    cursor: "pointer",
                    transformOrigin: "top center",
                    position: "relative",
                  }}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
                  animate={
                    shouldReduceMotion
                      ? { opacity: 1, y: 0 }
                      : {
                          opacity: 1,
                          y: 0,
                          rotate: [-b.swayDeg, b.swayDeg, -b.swayDeg],
                        }
                  }
                  transition={{
                    opacity: { duration: 0.35, delay: i * 0.035 },
                    y: { type: "spring", stiffness: 280, damping: 16, delay: i * 0.035 },
                    rotate: {
                      duration: b.swaySec,
                      delay: b.delaySec,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          scale: 1.22,
                          transition: { type: "spring", stiffness: 400, damping: 15 },
                        }
                  }
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                  onClick={() => triggerBulbBurst(i)}
                  onMouseEnter={() => triggerBulbBurst(i)}
                >
                  <span
                    className="fairy-cord"
                    style={{ height: `${b.cordLength}px` }}
                  />
                  <span className="fairy-socket" />
                  <motion.span
                    className="fairy-bulb-real"
                    style={
                      {
                        "--bulb-color": b.color,
                        "--bulb-core": b.core,
                        "--bulb-glow": b.glow,
                        "--bulb-soft-glow": b.softGlow,
                      } as React.CSSProperties
                    }
                    animate={
                      shouldReduceMotion
                        ? undefined
                        : {
                            opacity: [0.65, 1, 0.85, 0.65],
                            scale: [0.92, 1.15, 1, 0.92],
                            filter: ["brightness(0.88)", "brightness(1.45)", "brightness(1.1)", "brightness(0.88)"],
                          }
                    }
                    transition={{
                      duration: b.twinkleSec,
                      delay: b.delaySec,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Onda de destello al pasar el mouse o hacer clic */}
                  {burstCount > 0 && !shouldReduceMotion && (
                    <motion.span
                      key={burstCount}
                      initial={{ opacity: 0.9, scale: 0.5 }}
                      animate={{ opacity: 0, scale: 2.8 }}
                      transition={{ duration: 0.55, ease: "easeOut" }}
                      style={{
                        position: "absolute",
                        bottom: "-3px",
                        left: "50%",
                        width: "16px",
                        height: "16px",
                        marginLeft: "-8px",
                        borderRadius: "50%",
                        border: `2px solid ${b.core}`,
                        boxShadow: `0 0 12px ${b.glow}`,
                        pointerEvents: "none",
                      }}
                    />
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Adornos laterales (pantallas medianas/grandes) */}
      {renderSidePine("left")}
      {renderSidePine("right")}
    </>
  );
}

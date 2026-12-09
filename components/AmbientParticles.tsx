"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

type ParticleKind = "sparkle" | "orb" | "diamond" | "star";

interface ParticleItem {
  id: number;
  kind: ParticleKind;
  left: number;
  size: number;
  duration: number;
  delay: number;
  opacity: number;
  driftX: number;
  color: string;
  blur: number;
  travelY: number;
}

const PARTICLE_COLORS = [
  "#C59B38", // Dorado principal
  "#D4AF37", // Oro cálido
  "#A81822", // Toque carmesí navideño
  "#E5B94C", // Oro brillante
  "#1B4332", // Toque pino sutil
];

export default function AmbientParticles() {
  const [particles, setParticles] = useState<ParticleItem[]>([]);
  const shouldReduceMotion = useReducedMotion() === true;

  useEffect(() => {
    const vh = typeof window !== "undefined" ? window.innerHeight : 900;
    const travelY = -(vh + 140);
    const kinds: ParticleKind[] = ["sparkle", "star", "orb", "diamond"];

    const items: ParticleItem[] = Array.from({ length: 24 }, (_, i) => {
      const kind = kinds[i % kinds.length];
      const isOrb = kind === "orb";
      return {
        id: i,
        kind,
        left: Math.random() * 94 + 3,
        size: isOrb ? Math.random() * 10 + 9 : Math.random() * 11 + 11,
        duration: Math.random() * 8 + 10,
        delay: Math.random() * 7,
        opacity: isOrb ? Math.random() * 0.28 + 0.2 : Math.random() * 0.45 + 0.4,
        driftX: (Math.random() - 0.5) * 65,
        color: PARTICLE_COLORS[i % PARTICLE_COLORS.length],
        blur: isOrb ? 1 : 0,
        travelY,
      };
    });
    setParticles(items);
  }, []);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div className="ambient-particles-container" aria-hidden="true">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.left}%`,
            bottom: "-40px",
            width: `${p.size}px`,
            height: `${p.size}px`,
            pointerEvents: "none",
            filter: p.blur ? `blur(${p.blur}px)` : undefined,
            willChange: "transform, opacity",
          }}
          initial={{ y: 0, x: 0, opacity: 0, scale: 0.65, rotate: 0 }}
          animate={{
            y: [0, p.travelY],
            x: [0, p.driftX, -p.driftX * 0.65, p.driftX * 0.35],
            opacity: [0, p.opacity, p.opacity, p.opacity * 0.85, 0],
            scale: [0.65, 1.15, 0.85, 1.15, 0.7],
            rotate: p.kind === "orb" ? 0 : [0, 120, 240, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {p.kind === "sparkle" && (
            <svg viewBox="0 0 24 24" width="100%" height="100%" fill={p.color}>
              <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
            </svg>
          )}
          {p.kind === "star" && (
            <svg viewBox="0 0 24 24" width="100%" height="100%" fill={p.color}>
              <path d="M12 2L14.9 8.6L22 9.3L16.6 14L18.2 21L12 17.3L5.8 21L7.4 14L2 9.3L9.1 8.6L12 2Z" />
            </svg>
          )}
          {p.kind === "diamond" && (
            <svg viewBox="0 0 20 20" width="100%" height="100%" fill="none">
              <path
                d="M10 1.5L13.5 10L10 18.5L6.5 10L10 1.5Z"
                fill={p.color}
                opacity="0.9"
              />
            </svg>
          )}
          {p.kind === "orb" && (
            <div
              style={{
                width: "100%",
                height: "100%",
                borderRadius: "50%",
                background: `radial-gradient(circle, #FFFDF8 0%, ${p.color} 60%, transparent 100%)`,
                boxShadow: `0 0 10px ${p.color}`,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
